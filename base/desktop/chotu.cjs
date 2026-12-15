const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
function devices(cpu, available) {
  if (!/intel/i.test(cpu)) return ["CPU"];
  // The runtime reports the available accelerators, including on new CPU families.
  const npu = available.find((d) => /^NPU(\.\d+)?$/.test(d.id));
  const gpu = available.find(
    (d) =>
      d.integrated &&
      /^GPU(\.\d+)?$/.test(d.id) &&
      /Intel|Iris.*Xe|Arc|Xe Graphics/i.test(d.name),
  );
  return [npu?.id, gpu?.id, "CPU"].filter(Boolean);
}
function start(root, profile, utilityProcess) {
  const requested = /^(CPU|GPU|NPU)(\.\d+)?$/.test(
    process.env.SCROLLS_PROOF_DEVICE || "",
  )
    ? process.env.SCROLLS_PROOF_DEVICE
    : "";
  const cpu = os.cpus()[0].model,
    worker = path.join(root, "rank.cjs");
  const revision = require(path.join(root, "model/manifest.json")).revision;
  let runtime = "";
  try {
    runtime = require(
      path.join(root, "node_modules/openvino-genai-node/package.json"),
    ).version;
  } catch {}
  const cache = path.join(
      profile,
      requested ? "chotu-proof-" + requested : "chotu-cache-v1",
    ),
    file = path.join(cache, "devices.json");
  const fingerprint = cpu + os.release() + revision + runtime;
  let saved = { fingerprint, failed: [], scores: {} };
  try {
    fs.mkdirSync(cache, { recursive: true });
    const prev = JSON.parse(fs.readFileSync(file, "utf8"));
    if (
      prev.fingerprint === fingerprint &&
      Array.isArray(prev.failed) &&
      prev.scores &&
      typeof prev.scores === "object" &&
      !Array.isArray(prev.scores)
    )
      saved = prev;
  } catch {}
  // Retry failures on a later launch (e.g. after a driver update).
  saved.failed = [];
  const persist = () => {
    try {
      fs.writeFileSync(file, JSON.stringify(saved));
    } catch {}
  };
  let live = null,
    stopped = false,
    seq = 0,
    pending = null,
    selecting = false,
    retry = false;
  const children = new Set();
  function settle(result) {
    if (!pending) return;
    clearTimeout(pending.timer);
    pending.resolve(result);
    pending.released();
    pending = null;
  }
  function stopChild(child) {
    children.delete(child);
    try {
      child.kill();
    } catch {}
  }
  function fail(device) {
    if (!saved.failed.includes(device)) saved.failed.push(device);
    delete saved.scores[device];
    persist();
  }
  function spawn(device) {
    return new Promise((resolve) => {
      let child;
      try {
        child = utilityProcess.fork(worker, [cache, device], {
          serviceName: "Chotu " + device,
        });
      } catch {
        return resolve(null);
      }
      children.add(child);
      let waiting = true;
      function finish(info) {
        if (!waiting) return;
        waiting = false;
        clearTimeout(timer);
        if (!info) stopChild(child);
        resolve(info);
      }
      const timer = setTimeout(() => finish(null), 30000);
      child.on("exit", () => {
        children.delete(child);
        finish(null);
        if (!stopped && live?.child === child) {
          live = null;
          settle(null);
          fail(device);
          void select();
        }
      });
      child.on("message", (msg) => {
        if (waiting) {
          if (device === "discover" && Array.isArray(msg.available))
            return finish({ child, ...msg });
          return finish(
            msg.ready && msg.device === device && Number.isFinite(msg.median)
              ? { child, ...msg }
              : null,
          );
        }
        if (child === live?.child && pending && msg.id === pending.id) {
          console.info("[Chotu]", device, msg.ms ?? "failed", "ms");
          settle(msg.result);
        }
      });
    });
  }
  let order = [],
    available = [];
  async function select() {
    if (stopped) return;
    if (selecting) {
      retry = true;
      return;
    }
    selecting = true;
    try {
      const pool = [];
      const usable = order.filter((d) => !saved.failed.includes(d));
      const cached = usable.every((d) => Number.isFinite(saved.scores[d]));
      if (cached) usable.sort((a, b) => saved.scores[a] - saved.scores[b]);
      else usable.sort((a, b) => Number(b === "CPU") - Number(a === "CPU"));
      for (const device of usable) {
        if (stopped) return;
        const p = await spawn(device);
        if (stopped) return;
        if (!p) {
          fail(device);
          continue;
        }
        pool.push(p);
        saved.scores[device] = p.median;
        // Offer the first successful worker while other targets compile.
        if (!live && children.has(p.child)) live = p;
        if (cached && live) break;
      }
      if (pending) await pending.done;
      if (stopped) return;
      live =
        pool
          .filter((p) => children.has(p.child))
          .sort((a, b) => a.median - b.median)[0] || null;
      for (const p of pool) if (p !== live) stopChild(p.child);
      persist();
      console.info("[Chotu] ready", live?.device ?? "offline", saved.scores);
    } finally {
      selecting = false;
      if (retry && !live && !stopped) {
        retry = false;
        void select();
      } else retry = false;
    }
  }
  const ready = (async () => {
    let list = [];
    if (/Intel/i.test(cpu) && requested !== "CPU") {
      const info = await spawn("discover");
      if (info) {
        list = info.available;
        stopChild(info.child);
      } else fail("discover");
    }
    available = [{ id: "CPU", name: cpu.trim() }, ...list];
    order = devices(cpu, list);
    if (requested)
      order = order.filter(
        (d) => d === requested || d.split(".")[0] === requested,
      );
    await select();
  })().catch(() => {});
  return {
    ready,
    stats: () => ({
      device: live?.device,
      order,
      available,
      runtime,
      revision,
      ...saved,
    }),
    choose(payload) {
      if (stopped || !live || pending) return Promise.resolve(null);
      return new Promise((resolve) => {
        const id = ++seq;
        let released;
        const done = new Promise((r) => {
          released = r;
        });
        pending = {
          id,
          done,
          released,
          resolve,
          timer: setTimeout(() => {
            settle(null);
            if (live) stopChild(live.child);
          }, 2500),
        };
        try {
          live.child.postMessage({ id, payload });
        } catch {
          settle(null);
          if (live) stopChild(live.child);
        }
      });
    },
    stop() {
      stopped = true;
      settle(null);
      for (const child of children) stopChild(child);
    },
  };
}
module.exports = { start, devices };

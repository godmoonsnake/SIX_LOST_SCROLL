// Mock only the process boundary. These tests do not measure Intel hardware.
const { EventEmitter } = require("node:events"),
  os = require("node:os"),
  fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const { devices, start } = require("../base/desktop/chotu.cjs");
const cpu = os.cpus;
const items = [
  { id: "GPU.0", name: "Intel(R) Arc(TM) Graphics", integrated: true },
  { id: "NPU.0", name: "Intel AI Boost" },
];
assert.deepEqual(devices("AMD Ryzen", items), ["CPU"]);
assert.deepEqual(devices("Intel(R) Core(TM) Ultra 7", items), [
  "NPU.0",
  "GPU.0",
  "CPU",
]);
assert.deepEqual(devices("Intel Core 7", items.slice(0, 1)), ["GPU.0", "CPU"]);
const root = path.resolve("Nalanda Edition/resources/chotu");
const dir = () => fs.mkdtempSync(path.join(os.tmpdir(), "scrolls-probe-"));
const wait = (n) => new Promise((r) => setTimeout(r, n));
const until = async (fn) => {
  for (let i = 0; i < 500; i++) {
    if (fn()) return;
    await wait(4);
  }
  throw Error("timed out waiting for device");
};
let mode = "normal",
  launches = [],
  active = new Map();
const utility = {
  fork(file, [cache, device]) {
    const child = new EventEmitter();
    active.set(device, child);
    launches.push(device);
    child.kill = () => {
      if (active.get(device) === child) {
        active.delete(device);
        child.emit("exit", 0);
      }
    };
    const response = (type, data) => {
      if (active.get(device) === child) child.emit(type, data);
    };
    child.postMessage = ({ id, payload }) => {
      if (payload === "exit") return child.kill();
      if (payload === "hang") return;
      if (payload === "throws") throw Error("worker closed");
      setTimeout(
        () => response("message", { id, result: { device }, ms: 3 }),
        payload === "slow" ? 105 : 1,
      );
    };
    setTimeout(
      () => {
        if (device === "discover")
          return response("message", { available: items });
        if (mode === "accelerators-fail" && device !== "CPU")
          return child.kill();
        response("message", {
          ready: true,
          device,
          median: { CPU: 4, "GPU.0": 2, "NPU.0": 1 }[device],
        });
      },
      device === "CPU" || device === "discover" ? 2 : 22,
    );
    return child;
  },
};
(async () => {
  os.cpus = () => [{ model: "Intel Core Ultra test fixture" }];
  const profile = dir();
  let broker = start(root, profile, utility);
  await until(() => broker.stats().device === "CPU");
  const pending = broker.choose("slow");
  assert.equal(await broker.choose("busy"), null);
  await broker.ready;
  assert.equal((await pending).device, "CPU");
  assert.equal(broker.stats().device, "NPU.0");
  assert.equal(active.size, 1);
  broker.stop();
  launches = [];
  broker = start(root, profile, utility);
  await broker.ready;
  assert.deepEqual(launches, ["discover", "NPU.0"]);
  assert.equal(await broker.choose("exit"), null);
  await until(() => broker.stats().device === "GPU.0");
  assert.equal(await broker.choose("throws"), null);
  await until(() => broker.stats().device === "CPU");
  assert.equal((await broker.choose("ok")).device, "CPU");
  broker.stop();
  mode = "accelerators-fail";
  broker = start(root, dir(), utility);
  await broker.ready;
  assert.equal(broker.stats().device, "CPU");
  assert.equal(await broker.choose("hang"), null);
  assert(!broker.stats().device);
  broker.stop();
  os.cpus = () => [{ model: "AMD Ryzen 7" }];
  launches = [];
  broker = start(root, dir(), utility);
  await broker.ready;
  assert.deepEqual(launches, ["CPU"]);
  assert.equal((await broker.choose("ok")).device, "CPU");
  broker.stop();
  assert.equal(active.size, 0);
  console.log(
    "PASS · simulated discovery, early CPU handoff, cached selection, busy worker, crash, send failure, timeout, AMD and CPU fallback",
  );
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => (os.cpus = cpu));

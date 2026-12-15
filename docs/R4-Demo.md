# The Six Lost Scrolls · R4 demo guide

**Opening line** — “Two people can play exactly the same wrong notes for different reasons. What would you ask a teacher to help you with?”

[Windows x64 R4 package](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R4.zip) · [Checksum](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R4.zip.sha256) · [Controls](<START HERE.txt>)

## Before the judges arrive

1. Extract the complete ZIP to a short local path such as `C:\Games`. Keep the Game directory beside Launchpad.exe. The portable build is unsigned. No Node installation is needed to play.
2. Select **Explore AI Experience**. The tour has a separate Windows profile and separate save key. **Play game** still uses the original campaign profile. Tour statistics are session-only. F6 opens the tour map, F7 the passport, F8 the inspector, F11 fullscreen.
3. On the actual Intel laptop, open F8 and wait for the local worker. The first launch may take longer while supported devices are checked. Select **Test local AI · 20 calls** in Intel AI mode. Check for 20 completed calls and record the worker and measured timings. The test repeats two prompts ten times each. Its calls are excluded from the gameplay totals.
4. For an offline claim, disconnect the machine before opening the game and run the interaction again. The launchpad blocks the renderer's HTTP and WebSocket requests. External source links can still open the default browser. Leave them closed during the offline demonstration.
5. Close the diagnostic panel and start with a fresh tour. If the worker is unavailable, show the fixed fallback accurately. Never label an available GPU or NPU as the inference target based on hardware alone.

![Launchpad with separate campaign and tour buttons](R4/launcher-preview.png)

## The three-minute route

| Time | Action | What to explain |
|---|---|---|
| 0–20 s | Hampi opens directly. Press R, wait for the flashes to finish, then deliberately enter **1, 2, 3**. | “I recognized the animals and swapped two beats.” |
| 20–50 s | Switch to Standard, then Intel AI. Expand **Ask Chotu**. Give the judge **Which animal?** and **What order?** or let them type a short English question. | “The attempted notes are identical. The question changes what the model ranks most relevant.” Use the actual selection on screen. |
| 50–75 s | F8 inside the practice page shows the exact query, both choices, model call time and target. Try a cue. The first missed note in this example is **3, Lion**. For rhythm, wait for “Your turn” and enter **1, 3, 2**. Return to the pillars and solve with **1, 3, 2**. | “We still have to solve it ourselves. The companion remembers which practice preceded a successful retry.” |
| 75–105 s | Select **Meghalaya**, press E, then D, W, S, S, W, D. Select **Bridge story** or press F7 and choose Meghalaya. Read the page and answer the recall question. | “The game compresses years into seconds. The journal distinguishes the real community practice from the fictional power.” |
| 105–165 s | Select **Nalanda**, start the run and use arrows to change lanes, jump and slide. The full run lasts 60 seconds. If time is tight, open Report early. | “This is the finale of a six-region campaign. The tour lets you visit it without changing your campaign progress.” |
| 165–180 s | Select **Report**. Point to only the answers actually recorded. | “We can measure the model calls and what you recalled just now. We need a follow-up study to measure lasting learning.” |

For a 60-second slot, stay in Hampi. Let the judge change the question and inspect the live result. F7 → Session report works at any stop.

## What changed since R3

- **Adaptive play.** In Hampi, game rules compare the attempted melody to the target and record repeat attempts. The OpenVINO GenAI TinyBERT reranker selects one of two authored exercises using the observation, optional question and last successful strategy. Repeated errors slow the pulse and retain visual cues or reveal the animal name. The campaign offers practice without automatically interrupting play. The tour opens it on a miss. Other regions retain their existing contextual coaching.
- **Comparison.** Standard uses fixed assistance. Intel AI uses local reranking. Both operate on the same recorded miss. The inspector also offers a round replay on eligible Hampi screens. The warmup and optional diagnostic are distinct from gameplay calls.
- **Live evidence.** F8 reports the host processor separately from the OpenVINO worker target. Rerank time brackets the pipeline call. Round trip includes the local request and reply. Neither is a frame rate or an end-to-end measure of learning.
- **Heritage Passport.** Six illustrated entries use the game's existing source references. Each scores the first answer once per session and allows review. The report excludes unanswered pages from the denominator.
- **Guided tour.** Three real checkpoints use a dedicated profile under `%LOCALAPPDATA%\Leathmind\ScrollsJudgeR4`. Custom questions are processed locally and excluded from stored tour statistics.

[Practice](R4/coach-practice.jpg) · [Inspector](R4/coach-inspector.jpg) · [Solved bridge](R4/coach-bridge-solved.jpg) · [Passport](R4/coach-passport.jpg) · [Scripted QA report](R4/coach-report.jpg)

## Verified on the AMD development PC

The packaged Windows tour ran on an AMD Ryzen 7 9700X using OpenVINO CPU. In one warm check the worker completed **20/20** calls, with **2.20 ms median** and **3.26 ms p95** for reranking. It returned the expected exercise for both preset questions across all repeats. This small consistency check uses two prompts on one melody. Intel device performance, general question-matching accuracy, learning gains and energy savings remain unmeasured.

![Local AI check on AMD](R4/coach-benchmark.jpg)

The automated tour uses a disposable profile. It checks preset and typed questions, stable Standard-mode call counts, repeat recognition, round replay, successful practice memory, all six passport questions, the root bridge solution, Nalanda controls, report persistence across stops and campaign isolation. A second launch disables the worker and verifies progression with fixed guidance. The answers in the QA report are scripted test inputs.

The ZIP contains 799 files. Every entry was read back and compared by SHA-256 against the staged distribution. The R3 ZIP remains separate.

| Automated check | Result on the development PC |
|---|---|
| [Tour and fallback](R4/coach-qa.txt) | Passed with the local CPU worker and with the worker disabled. |
| [Browser regression](R4/browser-qa.txt) | Passed runner simulation, recovery, packaging and wardrobe tests. |
| [Windows regression](R4/windows-qa.json) | Passed new game, Hampi coaching, chapter checkpoints, Collector transition, pause and retry, 60-second run, rewards, reunion and reload. The scripted run collected 12 pages with zero stumbles. |

These checks cover checkpoints and selected complete interactions. A fresh manual campaign from beginning to end and a physical Intel machine still need verification. The Windows log's frame statistics count animation callbacks.

## Rebuild and verify

Prepare the original runtime from the R3 ZIP using the [repository instructions](../README.md). Run **Build Windows.cmd** from the repository root. The model worker lives outside the ASAR, so use the Windows build command when changing it. After installing the repository test dependencies, run `npm test`, `npm run test:coach` and `npm run test:windows`. The tour test targets the staged Game directory. Windows regression tests use the matching Nalanda Edition runtime. Supply Chromium using the repository instructions. Keep game windows in focus during native playthrough checks.

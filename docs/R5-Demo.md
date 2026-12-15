# The Six Lost Scrolls · R5 demo

**“If you had to leave this bridge to someone else tomorrow, what would you do today?”**

[Portable Windows x64 release](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R5.zip) · [SHA-256](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R5.zip.sha256) · [Judge Desk](<Judge Desk.html>) · [One-page activity](R5/Two-Keepers.pdf)

## Before judging

1. Extract the full unsigned ZIP to a short path such as `C:\Games`. Open **Judge Desk.html** locally in Chrome or Edge. Open **Launchpad.exe → Explore AI Experience**. The tour uses **ScrollsJudgeR5**. **Play game** keeps the original **Part11Review** campaign profile. F11 toggles fullscreen.
2. On the actual Intel machine, allow extra time for first-run device discovery. Open **F8** and wait for initialization. Run **Test local AI** and record the worker, completed calls, median and p95. If proving offline operation, disconnect before launch and keep the machine offline through the demonstration.
3. The game probes eligible Intel devices reported by OpenVINO. CPU may be fastest. Quote the worker on a successful ranking. Only claim NPU or GPU use if it actually handled the call. If the worker fails, retry once or use **Standard** and identify it as fixed guidance.
4. Run **Compare 60 questions** before the live presentation if desired. A new tour clears session statistics. Save any evidence you want to keep before resetting. F6 selects stops, F7 opens the passport and F8 opens the inspector. In practice, F8 reveals how the hint was selected.

## Lead with the handoff if you have one minute

Use **F6 → Two keepers → Orchard**. Spend both turns letting time pass. Mark the gap on span 2 and leave a note. Hand the keyboard to the judge.

> “I left you a gap and a section that needs care. Ask Chotu about growth, then ask about care. Which problem would you fix first?”

Keep the board unchanged and compare both cues. The judge can guide span 2, tend span 1 and let time pass. **Try another without help** moves the care mark to span 3 and removes hints. Ask what the previous keeper could have done differently.

[Choice](R5/choice.jpg) · [Guidance](R5/root-guidance.jpg) · [Inherited crossing](R5/inherited.jpg) · [Care cue](R5/care.jpg)

## Three-minute version

| Time | Action | What the judge can verify |
| --- | --- | --- |
| 0–40 s | In Hampi press R. After the flashes play 1, 2, 3. Switch between Standard and Intel AI. Ask about the animal, then about the beat. | Same missed melody, different exercises. F8 shows the observation, cue and worker. The first correct melody is 1, 3, 2. |
| 40–90 s | F6 → Two keepers → Orchard. Guide span 2, let time pass, mark span 1 and leave “Tend here”. Give the judge the next turn. | The new keeper inherits a completed crossing that still needs care. A note can be followed or ignored. |
| 90–110 s | Select **Try another without help**. Invite the judge to solve a different crossing. | A fresh task has no coaching. The first result is recorded separately from recall and supported practice. |
| 110–170 s | F6 → Nalanda. Enter starts the run. Switch lanes with the arrow keys, jump with Up and slide with Down. Skip the run if the discussion takes longer. | The regular adventure and 60-second finale remain playable. |
| 170–180 s | F7 → Session report. Show the recorded actions. | Unanswered activities remain unscored. Export after the presentation if time is short. |

**Closing question** — “The screen can grow a root in one turn. Who does the work over the years that turn represents?”

## Why this fits Humanity XP

The audience is a pair of learners in a classroom or museum. A picture of a finished bridge can hide the work of maintaining it. Here a player's choices become a second person's starting conditions. The activity credits Khasi and Jaintia communities. The time steps, care marks and destinations are game abstractions. The passport links to the game's source material.

| Criterion | Evidence to show |
| --- | --- |
| Creativity and gameplay · 3 | Give away the keyboard. A second player inherits the actual bridge, message and remaining choices. |
| Intel integration · 3 | Change the question on a frozen board. The bundled TinyBERT cross-encoder runs through OpenVINO GenAI in a separate worker and ranks two authored cues. The board visually responds. The rules handle scoring and the player can override a suggestion. |
| Relevance and potential impact · 2 | Let a learner explain what requires continuing care. Use the [paper lesson](R5/Two-Keepers.pdf) with a partner. Distinguish instant recall from solving a new task. |
| Execution and demonstration · 2 | Show local worker timings, an unassisted attempt and the session export. Demonstrate the fixed guidance option. |

### All six workshops

[Hampi melody](R5/field-0.jpg) · [Dholavira reservoirs](R5/field-1.jpg) · [Alappuzha rowing](R5/field-2.jpg) · [Meghalaya roots](R5/care.jpg) · [Abhaneri steps](R5/field-4.jpg) · [Konark shadow](R5/field-5.jpg)

Each passport entry offers practice and a new layout. Campaign practice remains optional. Hampi's guided tour opens the exercise on a miss. No workshop is required to finish the campaign.

## Evidence and limits

Open **Session report → Evidence → Save evidence**. Select the saved JSON in **Judge Desk.html**. The file includes the host processor, gameplay outcomes, decisions and any diagnostics run in that session. Custom questions are excluded. The viewer reads locally. Source links can open an external browser.

[Scripted QA example](R5/scripted-session.json) · [Per-question results](R5/ranking.csv) · [Comparison](R5/comparison.jpg) · [20-call check](R5/coach-benchmark.jpg) · [Inspector](R5/coach-inspector.jpg) · [Fixed guidance](R5/manual-practice.jpg)

The following numbers come from separate automated sessions on Windows x64 with an **AMD Ryzen 7 9700X** running OpenVINO GenAI 2026.5.1 on CPU. The example JSON comes from the workshop route. It contains no recall answers. The separate tour test answered the six recall questions by script.

| Check | Observed result |
| --- | --- |
| Two preset Hampi questions repeated ten times each | 20/20 expected selections. Warm median 1.89 ms, p95 2.93 ms for the ranking call. |
| 60 authored questions, two candidate orders each | Model 54/60. Keyword rule 59/60. Move-only rule 30/60. Zero order changes and zero incomplete pairs. First-order median 1.81 ms, p95 2.94 ms. |
| Workshop route | 21 successful gameplay rankings. Six workshops and six new layouts solved by script. Both destinations, rewind, saving and exclusion of a typed test question checked. |
| Bridge rules | All 54 reachable handoff states have a solution in three turns or fewer. |

The keyword rule won this comparison. The authors prepared the keywords and test questions together, and the move-only signals were constructed. The model missed two Hampi, three Dholavira and one Meghalaya question. Keep the manual cue switch visible. A fairer follow-up would freeze the implementation, collect fresh questions independently and label them before running any method.

In the CSV, label is the expected cue index in [lessons.json](../chotu/lessons.json), signal is the move-only choice, model is the first order and reversed is mapped back to the original cue indices. Timings cover the ranking call. They exclude startup and rendering. No energy measurement, human learning study or physical Intel benchmark has been performed here.

### Rehearsal checks

- Keep a fresh session separate from [scripted evidence](R5/scripted-session.json). Avoid presenting automated results as player outcomes.
- Ask a new pair to try the handoff with no coaching from the presenter. Record only with their permission. Count first attempts, ask why care matters, and report the number of participants. Follow up later before claiming retention.
- If pressed on AI value, show how a typed question changes a cue without changing the board. Acknowledge the measured keyword result. The game uses bounded retrieval, with no generated historical claims.
- [R5 verification record](R5/Checks.md) lists the automated checks and the remaining physical hardware checks.

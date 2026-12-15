# The Six Lost Scrolls • Track 3 upgrade plan

**Humanity XP — Open Innovation | Game for Good 2026 | R3 → proposed R4**

**Pitch in one sentence** — In Meghalaya, Meera has to grow a crossing she will never finish, and the judge who inherits it will discover whether she passed on enough knowledge to keep it alive.

Build **The Bridge You Leave Behind** as a chapter in the existing campaign with a direct launch option. Give the judge the second turn. Make the handoff, the local AI decision and the test of understanding happen on the same screen. Keep the six-region adventure and Nalanda finale as evidence of depth.

This is a proposed implementation. No R4 benchmarks, review approvals or learning outcomes exist in this plan. All numerical targets below are internal release decisions. The [supplied guide](../../Game-for-Good-Judging-Guide.md) is the scoring authority used here. Copy the four weights into the submission brief so the repository can travel without that local file.

## 1. Decide what a judge should remember

| Published criterion | Points | Moment to build | Proof to leave behind |
|---|---:|---|---|
| Creativity & Gameplay Innovation | 3 | The judge inherits the **actual route** the presenter grew. The path that looks finished can still need care. Their choice changes the crossing and its future. | Replay two different handoffs from the same seed. Show who can cross, what survives and which optional path opens. |
| Meaningful Intel Technology Integration | 3 | The judge describes what confused them. Intel OpenVINO ranks two playable lessons. The winning lesson changes what they manipulate on their next turn. | One live trace linking the question, candidate IDs, selected lesson, successful device call and first visible frame. Same-state comparison with rules. |
| Real-World Relevance & Potential Impact | 2 | A new player explains why a living crossing needs continued care and applies that idea on an unfamiliar river bend without coaching. | Reviewed source card, anonymous first-attempt counts, examples of misunderstandings and a teacher-ready activity. |
| Technical Execution & Measurable Demonstration | 2 | Launch from an extracted Windows ZIP offline, finish the interaction, reset and try a different question. | Release hash, real machine and driver details, latency distribution, fallback test, uncut recording and regression results. |

**First decision before scope lock.** Check organizer materials for the deadline, eligibility of the pre-existing R3 project, required Intel hardware or software, permitted AI tools, disclosure and asset rules, submission size, video length and judging setup. Record the exact wording and link. The guide leaves these open. Preserve R3 commit `f912a90`, record pre-event work and show an R3/R4 change list. If eligibility is unclear, resolve it before representing the project as an entry.

## 2. Use what R3 really has

| Finding | Consequence for R4 |
|---|---|
| [R3 README](../README.md) describes a bundled campaign, editable Nalanda layer and portable release. [build.cjs](../NalandaSource/build.cjs) patches specific bundled strings. | Start with a clean R3 rebuild and compare its archive hash with the README. Keep new code in source modules. Use one checked integration point per entry path. Never overwrite the old project's TypeScript tree or assume it matches R3. |
| [rank.cjs](../chotu/rank.cjs) already runs OpenVINO GenAI TextRerankPipeline. Hampi rules classify order versus glyph errors. The model picks a line within a pair. Coaching also uses observation history. | Keep the existing pipeline. Give its selected candidate an observable gameplay consequence. Attribute all hand-authored rules and content accurately. |
| [Desktop broker](../base/desktop/chotu.cjs) probes eligible devices, caches timings, accepts one pending request and has a 2.5 s timeout. [Preload](../base/desktop/preload.cjs) already exposes choose. | Reserve a request at the paused reflection beat. Avoid contention with ordinary hints. Add a shorter UI deadline and ignore late replies. Device availability alone proves nothing about a completed request. |
| [QA notes](Nalanda-QA.md) include older R2 measurements and simulated checkpoint tests. R3 has narrower coverage. | Re-measure the shipping build. Keep the 60-second runner as an optional closer. Never present old callback timing as current FPS or a hint appearing as proof of inference. |

## 3. Build the encounter

**Audience and outcome.** Target secondary-school learners who may encounter a picture of a bridge without learning how people sustain it. Test whether they can explain the role of guided living roots and ongoing care in a different example. Start with adult novice testers for usability. Recruit the intended audience only with appropriate school and participant permissions. Treat the audience need as a hypothesis until educator interviews support it.

**Grounding.** Khasi and Jaintia communities in Meghalaya have guided living aerial roots of *Ficus elastica* to form crossings. Use [Ludwig and colleagues, Scientific Reports](https://www.nature.com/articles/s41598-019-48652-w) and the [Meghalaya State Biodiversity Board, Box 3.3](https://megbiodiversity.nic.in/sites/default/files/MBSAP.pdf#page=77) for the first fact review. Commission or request a credited local practitioner or educator review of the depiction, language, maintenance choices and attribution. Record scope and permission before using anyone's name, voice or quotation.

### A playable specification

Reuse the Meghalaya gorge, mist, keeper and root art. Start with a side view, two banks, three selectable guide points and a faint silhouette of the next generation on the far bank. Put the objective in one line, **“Leave them a crossing they can continue.”** Use a moving root tip, a woven outline for mature segments, a broken outline for missing guidance, and paired sound and caption cues. Keep the river visible during coaching.

| Beat | Player action | Game response and constraint |
|---|---|---|
| 1 · Inherit | The keeper shows one established segment. Choose the upper route to the orchard or the lower route to the school. | Both routes can succeed. The upper route has a gap in guidance. The lower route has an existing segment needing care. Show the trade-off before commitment. |
| 2 · Invest | Spend two turns on **Guide**, **Tend** or **Advance time**. Select a segment, preview the next season and commit. | Guide prepares a gap. Tend restores a flagged segment. Time advances growth only where guidance and care are present. The path visibly changes. An early advance leaves a recoverable unfinished section. |
| 3 · Pass it on | Place one journal marker on a segment and choose one illustrated instruction. Hand the keyboard over or switch generations solo. | Replay the first player's lines as a faded sketch. Retain their exact choices. Advance the illustrated calendar. The marker is advice and may be wrong. The inheritor can inspect it and disagree. |
| 4 · Investigate | The inheritor examines the bridge, tries a move and can ask Chotu for practice even after a correct move. | Freeze the season clock. Run the selection in §4. A short practice scene uses a copy of the board. Return to the untouched decision with no automatic correction. |
| 5 · Complete | Spend up to three turns finishing the route. | A successful crossing animates the chosen destination coming to life. If unfinished, rewind the last generation instantly. Preserve the marker. No restart of the chapter. |
| 6 · Carry forward | Solve a mirrored, unseen bend with a different missing step. Then explain the reason for the choice. | Record the first action before feedback. No Chotu, inherited marker or preview on this trial. Unlock a journal illustration for participation. In Nalanda, display the player's route on a restored page. |

**Prototype rules to implement first.** Represent the two routes as three segments each. Each segment is gap, guided or mature, plus a care flag. Upper starts [mature, gap, guided]. Lower starts [mature, guided needing care, guided]. After the handoff, flag one established segment for care, visibly. Advance promotes all guided, unflagged segments by one stage. A route succeeds when every segment is mature and cared for. Evaluate success after handoff. Show why an action has no effect and allow undo before handoff. An optional spare turn adds an illustrated destination detail. Keep it cosmetic.

**Golden test.** Upper → guide middle → advance → mark first segment → hand off → tend first → cross. Alternate test uses lower → advance → inspect the remaining guided segment → tend middle → hand off → tend first → advance → cross. Inspection, practice, marking and crossing cost no turns. Test poor advice and a wasted first generation too. Enumerate all reachable handoffs and verify a solution in three inheritor turns or provide a free rewind. Rotate the art and target position across seeds so “always click the middle” fails.

**Use a different seed for the live AI comparison.** Upper → advance while the gap remains → advance again → mark the gap → hand off. The board now has both a missing guide and a flagged first segment. Ask before spending an inheritor turn. The three-turn solution is guide middle → tend first → advance. Save this exact state for paired trials. Use this opening in the 90-second demo so both practice scenes are relevant.

These are fictional puzzle rules. Label the calendar as compressed story time. Separate the source-backed cultural account from the simplified game logic in the journal. Do not imply that the simulation predicts bridge safety, teaches construction or represents every community. The keeper owns the knowledge. Meera learns and helps.

**Polish that earns its time.** Animate the first player's drawn line becoming the second player's living root. Carry the same line into Dadu's end page. Offer keyboard, pointer, high contrast, reduced motion, captions, replay and solo mode. Use shape plus color. Keep the controls visible and the first meaningful choice within ten seconds of entering the scene.

## 4. Give Intel a decision the player can feel

**The strongest live test** is to keep the board, failed action and candidate pair identical and let the judge change only the question. Two people can make the same move for different reasons. The judge should be able to test that proposition with their own words.

1. Capture a small local record with scene ID, last action, visible outcome, previous attempt, question and request ID. Offer optional short English text or two accessible example questions. Ask for no personal details. Keep typed text in memory only and never save it to the evidence log. If no question is supplied, use the observed event and label it accordingly.
2. Rules reject invalid states and supply **both** valid exercises on the same ambiguous board. Put the question first in the query, followed by a concise neutral description of the failed action. Keep candidate descriptions short and verify tokenization under the existing 64-token configuration. No hidden lesson IDs, keyword dispatch or answer flags in the model input.
3. Run the existing OpenVINO reranker in the utility process. Map its top result back to a stable ID, independent of list order. The engine loads that exercise. Show only supported scores and timings. A ranking score is not a probability of understanding.
4. After practice, restore the original scene. Allow **Try the other lesson**. Count overrides and subsequent independent decisions. The model selects practice, while the engine handles simulation, correctness, rendering and rewards.

| Same board, same premature advance | Candidate description scored by the model | Observable action if selected |
|---|---|---|
| “Why did the new tip stop before the bank?” | Guide a young root across a missing section and compare its growth over time. | **Trace the tip** — draw or key through guide points, then scrub the calendar and see where growth stops. |
| “It already reached across. Why come back?” | Revisit an existing crossing and compare what happens with continued care and without it. | **Return next season** — switch between two overlays of the same span, locate the neglected section and tend it. |

These are intended mappings to test. Do not promise either output until measured. If both questions produce the same choice, show that result, let the player switch and investigate on development examples. Do not script the showcased outcome.

### Prove the model adds value before polishing it

- Prepare 20 development questions and a locked set of 40 new, independently written, balanced questions from different writers. Include paraphrases, short phrases and vocabulary shared by both lessons. Have two reviewers label intent independently before inference. Record disagreements and report ambiguous requests separately. Keep demo prompts out of the test set.
- Compare the same cases against (a) the existing state-only recommendation adapted to this board and (b) a simple frozen keyword selector. Give the keyword selector the same text. Run each pair in both orders, restoring stable IDs. Report raw counts, per-lesson accuracy, order flips, ties and failures. Count one primary result per question.
- **Internal target** — at least 32/40 correct, four additional correct choices over the stronger baseline and at most two order flips. This is a product decision for a small test. Report all numbers even if it misses. Repeat on a fresh set after substantive tuning.
- If it misses, shorten the descriptions, check truncation and test on development cases. If still weak, offer explicit lesson selection and keep R3's real OpenVINO coaching visible with its actual limits. Drop claims of better matching. Never call the manual branch AI. A model that matches questions well still needs a separate player study.

### Make the evidence readable

Add **How Chotu chose** as an optional side drawer. Keep the primary view to **Your action → OpenVINO selection → Practice now playing**. Expand for request ID, candidate order, model revision, runtime version, successful worker device, inference duration, end-to-end time and fallback reason. Label example chips, live inputs and stored replays distinctly. Reset clears the text. Never expose profile paths or raw text in exported logs.

**Timing contract.** Measure the rerank call inside the worker, separately from the existing worker duration and renderer request-to-visible-frame time. Use a monotonic timer within each process. Record device from the successful worker, distinguishing requested and reported execution device where available. Identify the CPU, GPU or NPU separately from graphics rendering. Do not infer a device from a launch option. If actual execution cannot be queried, label the worker's configured device precisely.

Use a 500 ms UI deadline for the paused choice. On unavailable, busy, invalid, late or failed output, show the manual choice immediately at failure or deadline. Mark it **Manual practice**. Discard stale replies after retry, navigation or reset. Keep the underlying broker timeout separate. No network dependency. Do not claim a speedup, privacy guarantee or power saving without the corresponding test.

## 5. Implementation order and ownership

The following is a suggested seven-day sprint for a small team. Work in dependency order if time differs. Start recruiting reviewers and testers on day one. All proposed paths are relative to the R3 checkout.

| Day | Lead | Build and exit test |
|---|---|---|
| 1 | Release + AI | Reproduce stock R3 from the verified ZIP using [build instructions](../README.md). Record hashes, model manifest and runtime. Run the two-exercise ranking spike on real hardware. Trace the exact Meghalaya chapter entry, return and save hooks. Confirm eligibility and demonstration limits. |
| 2 | Gameplay | Add `NalandaSource/bridge/rules.js`, `scene.js` and `bridge-test.cjs`. Implement turn rules, marker, solo handoff, rewind and unseen bend. Test all handoffs and both exercise routes with simple art. Obtain educator feedback on the two misconceptions. |
| 3 | AI + desktop | Add `chotu/bridge.json` and a validated `bridge` branch in `chotu/rank.cjs`. Update the file copy list in [Build Windows.cmd](<../Build Windows.cmd>). Pass explicit status and timing through the broker. Confirm the packaged application loads the same catalogue hash. Run the frozen evaluation. |
| 4 | Integration | Wire the same scene into Meghalaya and a **Play the bridge** launch option via `NalandaSource/Launchpad.cs`, `base/desktop/main.cjs` and `NalandaSource/build.cjs`. Use an isolated demo profile. Make each patch assert exactly one match. Add the optional page to `NalandaSource/runner.js`. Verify old saves, exit and resume. |
| 5 | Design + research | Finish art, audio, caption and input passes. Add the source card, review log and evidence drawer. Pilot with two unfamiliar players. Fix unclear controls before freezing the measured build. |
| 6 | QA + research | Run the player study and hardware matrix below. Complete a fresh campaign, test another Windows PC, review rights and rerun regressions. Freeze the ZIP and its SHA-256. Repeat affected measurements if code changes. |
| 7 | Presenter | Record one continuous offline run, capture the comparison and failure recovery, assemble the evidence folder, rehearse with an unfamiliar operator and time the handoff. Verify the final upload against event rules. |

**Save contract.** Store a versioned optional bridge record containing seed, route, segment states, generation, remaining turns, marker and completion. Never persist the question. Existing saves default to a fresh encounter with prior campaign progress preserved. Write the journal reward once. A demo reset must leave the main save byte-for-byte unchanged. If the chapter patch is unsafe, ship the clearly labelled standalone chapter from the launchpad and disclose that integration is pending.

**If only 48 hours remain** — hours 0–6 prove the build and model, 6–18 implement the two routes and handoff, 18–28 connect both exercises and real trace, 28–36 run independent tests, 36–42 package and test offline, 42–48 record and rehearse. Cut the finale illustration, alternate language work, power benchmarks and extra regions first. If evidence is incomplete, reduce claims and publish the actual sample size.

## 6. Measure three different things

### A. Does selection work?

Publish the frozen comparison from §4 as `evidence/ranking.csv`. Include anonymized case ID, reference label, both baselines, candidate order, selected ID, device and result. Only publish question text specifically written and cleared for release. Keep a separate record of development data.

### B. Does the shipped build respond reliably?

| Test | Protocol | Internal acceptance target |
|---|---|---|
| Offline | Disconnect before first launch on a clean profile. Open the ZIP's launchpad, enter a new question, complete practice and retry. Record network state and the successful call. Repeat with the app's offline request blocker separately. | 3/3 disconnected launches complete with local inference on the named test machine. A blocker alone is insufficient evidence. |
| Device and timing | Record OS, processor, memory, drivers, power mode, resolution, model hash and runtime. For Auto and each available forced device, time five fresh-profile launches and 50 warm interactions using the same balanced input order. Separate setup, worker call and visible response. | List all five startup times, warm p50/p95, maximum, timeouts and fallback counts. Aim for warm p95 visible response ≤250 ms and zero late replies applied. Include failures in the denominator. |
| Rendering | Compare the same 60-second input replay with manual and model-selected practice at 1080p, three runs each. Use matching lessons. Record animation intervals, frames over 50 ms and visible freezes. | Target p95 interval ≤20 ms on the named judging laptop. State the measurement method. Keep display FPS and callback timing separate. |
| Faults | Simulate missing model, busy worker, invalid result, timeout, repeated clicks and returning to menu mid-call. Retry 20 times. | No hard lock, duplicate reward, false AI badge, stale result or changed campaign save. |
| Regression | Run `npm test`, then `npm run test:windows` after preparing the runtime. Add the new scene test to the test command. Verify keyboard-only, focus loss, audio muted, windowed and fullscreen, old saves, all six regions, Collector, Nalanda and reunion. | Record automated, checkpoint and full human playthrough results separately. Zero unresolved progression blockers. |

Do not force a GPU or NPU claim when the machine cannot run that path. A successful Intel CPU demonstration with complete evidence is preferable to an unsupported device claim. If another machine is available, repeat the same protocol and label it separately.

### C. Does anyone take the idea away?

1. Interview two educators about what learners miss when shown a bridge photograph. Revise the activity if the assumed gap is wrong. Record the change and review status.
2. Recruit 12–20 consenting novices as a small exploratory sample. Record audience category and prior familiarity without names. Test solo to prevent a partner supplying answers. Alternate equivalent pre/post forms A and B across participants.
3. Ask before play, **“A root has reached the opposite bank. What would you look for before calling the work finished, and why?”** Give no corrective feedback. After play, use an unseen illustration with new wording and no game cues. Record first choice and explanation independently.
4. Predefine the explanation score. Award one point for describing guidance or continued growth and one for explaining ongoing human care over time. Accept equivalent language. Have a second reviewer score anonymized answers blind to test order. Resolve disagreements and log them. A correct click alone earns no explanation points.
5. Report paired counts improving, unchanged and declining, plus first-try transfer successes, hints, completion, overrides and dropouts. Show the denominator. Optional 24–48 hour follow-up uses a fresh prompt and reports only returning participants. Never describe immediate performance as lasting retention.
6. To test the additional effect of AI, run a separate randomized comparison with the same content, time and interface, changing only the selector. Record assignment before play. Report descriptive group counts and uncertainty. Without this comparison, limit the claim to the observed player changes and separate ranking results.

**Decision rule.** If fewer than two thirds of completers can independently explain both ideas, revise the feedback and retest with new players. If they explain the principle but cannot play, fix affordances. If they play perfectly but repeat a misleading idea, stop and correct the cultural explanation before release.

## 7. Present it as a live handoff

Prepare this **90-second rehearsal cut** and adapt it to the confirmed time limit. Keep the game open on a clean demo profile. Show the offline cold start in the uncut evidence recording. Never pass a warm launch off as a cold start.

| Time | On screen | Presenter cue |
|---|---|---|
| 0–8 s | A young root stops over the gorge. | “I can show you a beautiful bridge in a second. Can I pass on what it takes to keep one alive?” |
| 8–23 s | Advance twice, leaving a gap. Point out the mistake and mark it. | “I thought waiting would be enough. Look where the root stopped. You inherit every decision I made.” |
| 23–38 s | Hand over the keyboard. Let the judge inspect the unfinished span. | “What do you think still needs attention? Ask Chotu in your own words, or pick a question.” |
| 38–55 s | Show the selected exercise, then open the small trace. | “The game recorded the move. OpenVINO ranked two reviewed exercises on this device. This is the one it chose. Try it.” Point to the live result. |
| 55–68 s | Return to the real board. The judge completes or rewinds the crossing. | “Your practice left the real bridge untouched. What will you do now?” |
| 68–80 s | Unseen bend, then reveal the source card. | “Here’s a different crossing. What needs to happen next, and why?” Allow silence. |
| 80–90 s | Show one measured result with denominator and the restored page if implemented. | State the actual result and its limitation. Close with “The scroll is what you collect. The knowledge is what you leave for someone else.” |

**When the judge asks why AI is needed**, restore the identical snapshot, replace only the question and run again. Show both actual outcomes beside the frozen rules comparison. Explain that a move alone cannot reveal a player's question. If the selector did not outperform rules, say so. If time is short, show a clearly labelled recorded comparison after the live interaction.

**30-second cut** — begin at the labelled handoff checkpoint, invite one question, show the changed exercise with live device evidence, then let the judge make the final move. **Three-minute cut** — add the same-board comparison, one unseen transfer question and the evidence table. **No hands-on access** — use an uncut two-person recording with visible controls, captions and real timing. Preserve the original capture alongside any edited trailer.

## 8. Leave an evidence pack a judge can inspect in one minute

Put these items beside the final release, subject to submission rules.

- **START HERE** — launch instructions, controls, estimated time, reset, tested machine, offline instructions, known limitations and link to the exact revision.
- **One-page scorecard** — four rubric rows, one verified claim each, video timestamp, build hash and clickable evidence file. Keep the six-region map as a footer.
- **Evidence** — `ranking.csv`, `runtime.csv`, `playtest-summary.md`, `qa.md`, `sources-and-rights.md`, `R3-to-R4.md` and the uncut demo. Include negative results and missing tests. Remove personal data.
- **Classroom handout** — one illustrated river bend, one two-person handoff activity, two reflection questions, source links and a five-minute offline lesson. Let an educator try it without the team explaining it.

### Final claim check

| Say only when verified | Evidence required |
|---|---|
| “The question changed the playable exercise.” | Same-state paired trace with different selected IDs and visible exercises. |
| “It ran offline on this Intel device.” | Disconnected session, identified hardware and successful worker result. |
| “It matched more questions than our rules.” | Frozen head-to-head results against the stronger baseline. |
| “Participants explained the idea after playing.” | Scored responses, participant description, time point and denominator. |
| “A community reviewer approved this depiction.” | Permission and exact scope of review. Otherwise list review as pending. |

**Ship priority** — a memorable handoff, a verifiable model decision, a credible learning observation and a reliable launch. Spend remaining time on the weakest of those four. A seventh region can wait.

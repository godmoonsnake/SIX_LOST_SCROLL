# The Six Lost Scrolls | Live demo and judge Q&A

**Game for Good 2026 · Humanity XP · Open Innovation · R8 Windows**  
Presenter notes. Keep this open on a second screen. Read only the quoted lines aloud. Use Ctrl+F for **keyword**, **latency**, **NPU**, **bridge**, **boss**, **offline**, **report**, or **recovery**.

## 1. The first minute

> What if the bridge you leave behind becomes another player’s starting point? In The Six Lost Scrolls, Meera travels across India to rescue her grandfather and protect the Last Library. Players learn through rhythm, water management, navigation and care for living roots. Chotu uses Intel OpenVINO to choose between two ways of helping. The player still decides what to do.

**If you get only one demonstration, use the bridge.** Open **Launchpad.exe → Explore AI Experience → F6 → Two keepers · Pass the bridge → Orchard**. Ask the two suggested questions before making a move. Point to the changed guidance. Give the next choice to the judge.

> I haven’t changed the bridge. I’ve changed the question. Would you guide new growth, or care for the crossing you already have?

**If the judge is an Intel engineer, start with Hampi.** Press **R**, wait for all flashes, then press **1, 2, 3**. The correct first melody is **1, 3, 2**. Compare **Standard** and **Intel AI**, then press **F8 inside practice**. Show the input, chosen exercise, device and time.

> The game detects the mistake. OpenVINO ranks two teaching responses. You can see which one won, try the other one, and then replay the actual puzzle.

### Fast lookup

| If they ask to see… | Go here | Point to this |
|---|---|---|
| The actual AI working | Explore AI Experience → Hampi → R → wait → 1, 2, 3 → Intel AI → F8 | Model input, selection, current exercise and worker |
| The same play without AI | Same practice window → Standard → Intel AI | Same missed attempt, different selection process |
| A live question | Practice → Ask Chotu → Which animal? / What order? | The two teaching approaches. Let the result settle each time. |
| A real hardware check | Close practice → F8 → Intel AI → Test local AI · 20 calls | Completed calls, actual worker, median and p95 |
| The 60-question comparison | F8 outside practice → Compare 60 questions | Three methods, reversals, failures and timings |
| Two players | F6 → Two keepers · Pass the bridge | Same keyboard, inherited board and note |
| A playable bridge in the adventure | F6 → Meghalaya → E | Guide roots through numbered buds. This differs from the handoff workshop. |
| All six workshops | F7 → choose place → Play workshop | Meghalaya uses **Pass the bridge** |
| An unassisted challenge | Finish guided board → Try another without help | New layout with coaching removed |
| A recall question | F7 → place → Test my recall | First answer is recorded separately |
| The educator report | F7 → Session report → Evidence → Save evidence · JSON | Open Judge Desk.html and select the file |
| The chase immediately | F6 → Nalanda → Enter | Clock, lead, jump, slide and collision cost |
| The boss immediately | Play game → title screen → Collector duel → E | V for moves, Q for the wheel, E for a matching scroll |
| Maps, abilities and rewards | Play game → Journal Lane → M → P | Seven routes, landmark notes, earned powers and progression |
| Opening cinematic | Play game → start a new adventure on a disposable profile | 19 seconds. Skip with Esc, Space, Enter or Skip. |
| The short film | [1080p presentation](../Hackathon-Demo-Film/Presentation/The-Six-Lost-Scrolls-Intel-Demo.mp4) · [720p backup](../Hackathon-Demo-Film/Presentation/Presentation-720p.mp4) | Exactly 4:02. Captions are already embedded visually. |

## 2. Set up before the judges arrive

1. Plug in the laptop. Extract the complete R8 ZIP to a short local path such as **C:\Games**. Keep **Launchpad.exe**, **Game** and **Judge Desk.html** together. Run from the extracted folder.
2. Test the projector, game sound, video sound and fullscreen **F11**. On laptops with media keys, try **Fn + F6/F7/F8**. Keep a mouse available.
3. Open **Explore AI Experience**. Let the worker initialise. Press **F8 outside practice**, select **Intel AI**, run **Test local AI · 20 calls** and check completed calls. Read the device from a successful result.
4. On the actual presentation laptop, also run **Compare 60 questions**. Export the session before resetting or closing. Name it with the machine and date. Open it in Judge Desk once to verify it. Keep the file handy.
5. For an offline demonstration, disconnect the network before launching the game and repeat a successful call. Keep the talk and video local. Source links may open a browser.
6. Return to Hampi ready for a live mistake. **New tour clears the current tour statistics. Export first.** Avoid starting a new campaign over a save you want to keep.
7. If asked for proof, use today's exported JSON first. The reference logs in the development folder come from separate runs. Keep the device, test type and measured values together.

**Write these down after the laptop check.**

| Host processor | Worker that handled a call | Test and completed count | Median / p95 | Export filename |
|---|---|---|---|---|
| __________ | __________ | __________ | __________ | __________ |

**Two entry points matter.** Play game uses the campaign profile. Explore AI Experience uses a separate judge profile and quick stops. The tour is the quickest way to reproduce the learning demonstrations. It does not require clearing the adventure. A tour result is not evidence that someone completed the story.

## 3. Three-minute live route

| Time | Do | Say |
|---|---|---|
| 0:00–0:15 | Start in Hampi. R, then listen. | “Remember the order of the pillars. I’m going to swap the last two.” |
| 0:15–0:40 | Enter 1, 2, 3. Switch Standard and Intel AI. Open F8 in practice. | “The puzzle rules detect the error. A local model chooses a teaching exercise. Here’s the input it received.” |
| 0:40–1:00 | Close the trace, open Ask Chotu, compare the animal and order questions. | “A player can struggle with identifying a sound or remembering its position. The help can change without changing their score.” |
| 1:00–1:25 | Close the panel. F6 → Two keepers → Orchard. Ask about growth and care on the unchanged board. | “Watch which part of the bridge Chotu asks us to think about.” |
| 1:25–1:55 | Guide span 2, let time pass, mark span 1, leave Tend here, then pass. | “The next keeper inherits what I did and what I left undone.” |
| 1:55–2:15 | Let the judge tend span 1. Choose another without help. | “Would your decision change on a new crossing?” |
| 2:15–2:35 | F7 → Session report → Evidence. | “We separate guided play, the first attempt on a new board and immediate recall.” |
| 2:35–3:00 | F6 → Nalanda. Enter, dodge, demonstrate a jump and a slide. | “The six gifts got Meera through the duel. Here she has to rely on timing. A stumble costs both time and distance.” |

This shows the start of the chase. Allow another minute to finish it. If you have already shown the film, spend the live time on a judge-selected question, the handoff and F8.

## 4. Exact demonstrations and rescue moves

### Hampi | Show the AI decision

1. Use **F6 → Hampi**. If the exercise is already open, return to the pillars. Use **Replay this round** when available.
2. Press **R**. Wait for the last flash. Play **1, 2, 3** to deliberately swap the last two sounds.
3. Read the observation. Switch to **Standard** for fixed guidance, then **Intel AI** for ranked guidance. Wait for the result.
4. In **Ask Chotu**, try **Which animal?** and **What order?** on that same attempt. You can also type “I know the animals but forget the order.” Keep it short.
5. Press **F8** in practice. Read the model input, **Model selected**, **Playing**, worker and rerank time. The selection and current exercise may differ after a manual switch.
6. Use **Switch exercise** to demonstrate player control. **Try the real pillars** returns to the puzzle. Enter **1, 3, 2** on the first melody. Listen again for later rounds.

**If both modes give the same answer**, say “Both approaches can agree. Let’s change only the question and inspect the ranking.” Show the trace. A matching result is legitimate.

**If the judge asks for free conversation**, explain that Chotu accepts a short question in supported activities and chooses from authored guidance. It cannot answer arbitrary historical questions. Show the source link in the Passport for further reading.

### Meghalaya | Give the judge the keyboard

- **Story puzzle:** F6 → Meghalaya → E. On the starting layout try **D, W, S, S, W, D** through the numbered buds. Follow the displayed buds if the state has changed.
- **Two Keepers workshop:** F6 → Two keepers · Pass the bridge → **Orchard · guide a gap**. Use Restart if necessary to get a fresh guided board.
- **Before moving**, ask “Why did the new root stop growing?” and “Why care for a bridge that already reaches across?” The two cues are **Trace the tip** and **Return next season**. Let the judge compare the highlighted problem.
- **Keeper one:** Span 2 → Guide → Let time pass. When prompted to leave a message, choose Span 1 → Tend here → Pass the bridge.
- **Keeper two:** Read the inherited note. Span 1 → Tend. The note is advice. The next player chooses whether to follow it.
- **Independent board:** Choose **Try another without help**. On the fresh test layout, tend the marked section and let time pass. Let the judge try before giving the solution.
- **If asked about replayability**, pick the School route or show how care, waiting and the handoff change the outcome. This is local turn-taking on one device.

> The real bridges reflect generations of knowledge and maintenance by Khasi and Jaintia communities. Our turns compress years into decisions. The care symbols and turn counts are fictional teaching devices.

### All six workshops | Presenter’s answer key

Open **F7 → place → Play workshop**. These are starting-board routes from the automated R8 tests. They are separate from campaign solutions. If the board has already advanced, restart or follow the live state.

| Place | Guided solution | Fresh challenge | What Chotu can distinguish |
|---|---|---|---|
| Hampi | Listen, then Lion → Elephant → Peacock | Listen, then Peacock → Bull → Elephant → Lion | Sound identity vs order |
| Dholavira | Cross gates → release rain → straighten gates → release rain | Release rain → toggle gates → release rain | Flow path vs remaining capacity |
| Alappuzha | Rest, Pull, Rest, Pull, Rest, Pull → Launch boat | Rest, Rest, Pull, Rest, Rest, Pull → Launch boat | Caller’s cue vs rowing rhythm |
| Meghalaya | Orchard handoff above | Tend → Let time pass on the test layout | New growth vs existing bridge care |
| Abhaneri | Centre → Right → Centre → Stop here | Centre → Left → Stop here | Stair connections vs water level |
| Konark | Right → Right → Right → Check alignment | Left → Left → Check alignment | Sun direction vs shadow position |

**Do not mix up the two Hampi melodies.** The AI tour’s opening challenge is 1, 3, 2. The Passport workshop is a different board. Listen before answering.

### Campaign, combat and rewards

**Navigation.** In Journal Lane, M opens Dadu’s Atlas. Select a region, inspect a landmark, choose Travel, then interact at the door with E and select the entry option. Travel takes you to the door. Locked chapters still require progress. Within a chapter M shows its route. P inside the atlas opens powers and rewards. Left/Right browses and Esc returns.

| Region | Gift and local action | Collector counter |
|---|---|---|
| Hampi | Echo Strike · Q breaks seals, including one in midair | Shatter violet wards |
| Dholavira | Water Walker · WASD to dive and collect air pockets | Recover stamina and block low waves |
| Alappuzha | Kalari Arts · Q spins, F slams the lock | Break armour up close |
| Meghalaya | Root Call · Q grows a ladder and bridge | Bind the Collector |
| Abhaneri | Puppet Strings · Q pulls rings, Space swings | Pull him closer |
| Konark | Sunbeam · E at a charged wheel reflects light | Reflect an orb |

**Collector duel.** Choose the title-screen shortcut. E starts a phase. V opens and closes the move guide. Q opens the scroll wheel. Both menus pause combat. A/D moves, W jumps, S ducks, Space rolls. J strikes, repeated J chains a cross, K kicks, S+K sweeps, W then J/K gives a flying strike. L parries at contact. E casts a matching scroll. Read the ward and respond to the animation.

**Showing the combo.** Point at the six dots. Each distinct scroll lights one in that phase. Repeating one does not fill a new dot. All six in one phase restore stamina and clear cooldowns once. Phase three is the best demonstration. If time is tight, show the wheel and use **03:13–03:20** of the film for the completed combination.

**Last Run.** F6 → Nalanda → Enter. Left/Right or A/D changes lanes. Up, W or Space jumps. Down or S slides. Down in midair drops into a slide. Dodge boulders, jump rubble and slide under vines. The normal route is 60 seconds with a 64-second deadline. Each normal collision costs 1.5 seconds and some lead. The Collector can catch you before the clock expires. Slower pace adds time and lowers the penalty. Retry restarts the chase. If the gate asks for a missing move, do it before time expires. Choose **Reunite with Dadu** in the campaign to finish.

**Rewards.** Bronze, Jade and Golden trails unlock at 18, 36 and 54 campaign stamps. Winning the chase equips Keeper of Dawn. Six keys with no stumbles earn Eclipse. A perfect S run also needs 12 pages. Completing the 12-page collection unlocks Golden Chotu and all six door entries unlock Dadu’s diary. The six combat powers do not boost the chase.

**Cinematics.** The 19-second opener starts with a new game. Six seven-second travel scenes follow first regional completions. The 14-second closing film follows the reunion. Esc, Enter, Space or Skip dismisses films. Continue resumes progress. The films are local files bundled with the game.

## 5. Likely questions from Intel engineers

### 1. Where exactly is AI used?

Chotu selects help in supported learning situations. At Hampi, the game recognises a missed melody. The model can pick between practising the animal sounds and practising the rhythm. On the bridge, it can prioritise growth or maintenance. Ordinary game code handles movement, collisions, puzzle correctness, scoring and rewards.

**Show:** Hampi → miss → Intel AI → F8. Then change the question without changing the board.

### 2. What did Intel technology contribute?

Intel OpenVINO GenAI runs the ranking model on the local machine. That lets the game use a player’s question and puzzle context to choose a teaching response even without a network connection. The inspector exposes the actual device and timing, so the decision can be checked during play.

### 3. Explain the architecture in plain English.

**Player action → puzzle rules identify the situation → Chotu prepares context → OpenVINO ranks two cues → game displays the selected exercise → player tries again.**

The game is a Windows desktop application packaged with Electron. JavaScript runs the game logic. Canvas and WebGL draw the adventure, with Three.js used for the final run. A separate worker handles inference. The desktop application passes structured requests and results between the game and that worker.

### 4. What model is it? Did you train it?

The bundled model is **cross-encoder/ms-marco-TinyBERT-L-2-v2**, a pretrained passage ranker. We did not train it from scratch or fine-tune it. Our contribution is connecting it to gameplay, designing the teaching alternatives, implementing local execution, and testing what it chooses.

### 5. What is a cross-encoder?

It reads a question and a possible answer together and gives that pair a relevance score. We compare two candidates and use the better-ranked one. A score is not a probability that the learner understands the material.

### 6. Why TinyBERT instead of a chatbot?

The decision is narrow. We want one of two reviewed exercises that the game can actually present. A small ranking model makes the choices inspectable and keeps the response within the educational content we authored. The trade-off is that it cannot explain arbitrary subjects.

### 7. Are you actually using GenAI? Is the dialogue generated?

We use the **OpenVINO GenAI TextRerankPipeline** for inference. TinyBERT ranks text. It does not write new dialogue. The model selects between prepared choices. The game uses those choices to change the exercise or visual cue.

### 8. What does INT8 mean?

The bundled model uses quantized 8-bit weights. This reduces the storage needed for those weights. The model is configured for two candidate pairs with a 64-token sequence length. Tokens are pieces of text, not necessarily whole words. We have not demonstrated a specific speedup against a full-precision version.

### 9. What information goes into the model?

Depending on the activity, Chotu uses a description of the mistake or situation, the question or selected focus, and relevant recent practice context. It compares that text with two candidate cues. It does not need a camera, microphone or continuous screen recording. For the exact input, open the practice trace.

### 10. Is the game learning about me over time?

It can use recent attempts, choices and practice results as context. The model weights stay fixed during play. Describe this as contextual guidance. There is no continuous retraining or validated long-term learner profile.

### 11. Why use AI if you already have rules?

Rules are ideal for checking whether a note or move is correct. They alone do not tell us whether the player is asking about sound identity, timing, growth or care. The model gives us a way to rank questions against authored explanations. A keyword system is also a serious alternative, and we tested it.

### 12. Which processor is actually running it? Are you using the NPU?

> Let me show you the worker that handled this request.

Open F8 and make a successful request. The processor name identifies the host. The worker field identifies where inference ran. A CPU result means CPU inference. Only claim GPU or NPU execution when that target is shown on a successful call. The game rendering on a GPU does not establish GPU inference.

### 13. How is the execution device chosen?

The worker manager checks eligible devices, including the CPU and supported Intel integrated graphics or NPU where available. It can serve an early successful worker while other eligible devices initialise. It compares warm-up medians and retains the fastest available successful worker. Device information can be cached. A small workload can favour the CPU.

### 14. What if the model fails, or the laptop has no accelerator?

A compatible CPU can handle inference. If the model worker is unavailable, fixed help remains playable. Display the actual status and describe the fallback honestly. Standard mode is useful for comparison even on a fully working machine.

### 15. How do you know it is running offline?

Start with the network disconnected. Demonstrate a fresh question and a successful local ranking. The model and tokenizer ship with the game. The tour blocks renderer web requests. A user who deliberately opens an external source link may need connectivity.

### 16. What is stored? Can I see the data?

Campaign progress stays in a local profile. Tour observations use session storage. An optional JSON export includes gameplay results, diagnostic information and the processor name. Custom questions are excluded from the evidence export. Show the actual file to confirm what it contains. Avoid claiming formal privacy certification.

### 17. How do you prevent bad suggestions?

The output is constrained to reviewed options. A model can still rank the less useful choice first. The player can switch exercises or ignore the suggestion. Game rules independently evaluate the action. A future improvement would be to ask a clarifying question on ambiguous input.

### 18. Does inference affect frame rate or battery life?

The separate worker keeps inference work away from the renderer’s main loop. The timing panel measures ranking calls. It does not prove a frame-rate improvement, energy savings, or zero effect on gameplay. Those need separate controlled measurements.

## 6. Numbers the judges may challenge

**Keep these three measurements separate.**

| Screen or test | What was measured | How to explain it |
|---|---|---|
| Practice trace | One ranking call | “This is the decision we just saw.” |
| F8 → Test local AI · 20 calls | Twenty practice requests alternating two focuses | “This is a quick check on this laptop.” |
| F8 → Compare 60 questions | Sixty labelled questions, each ranked twice in opposite candidate orders | “This compares answer selection with two simple alternatives.” |
| Session report at 03:01 | One session’s 21 successful rankings, mean 2.33 ms, 0 unavailable calls, 6 manual changes | “These are session results. They have a different sample and statistic from the comparison.” |

**Hardware attribution.** The revised film labels the **Intel Core i7-14650HX** figures as team-reported. The original local R8 benchmark log identifies an **AMD Ryzen 7 9700X** CPU. These are distinct sources. If asked for Intel proof, open the corresponding Intel session export or repeat the test on the Intel laptop. Never present the archived development log as the Intel run. If the values differ, show both and identify the machine and workload for each.

### 19. What were the results?

| Archived R8 test | Result |
|---|---:|
| Move-only rule | 30 / 60 · 50% |
| TinyBERT | 54 / 60 · 90% |
| Keyword rules | 59 / 60 · 98.3% |
| Changed selection after reversing the candidates | 0 / 60 |
| Incomplete pairs | 0 / 60 |
| Median first-order rerank time | 1.26 ms |
| 95th percentile first-order rerank time | 2.35 ms |

**The 90% refers to matching the expected cue on an authored set.** It is neither a student score nor an improvement in learning. The expected answer is used for evaluation outside the model worker.

### 20. Why did keywords beat your AI?

> They did better on this set. The keyword rules and questions were developed together, so the vocabulary overlaps. That is a limitation of our test. We would next freeze both systems and evaluate unseen questions written by learners. If a simpler method wins reliably for an activity, we should use it there.

The game shows that semantic ranking works locally and changes playable guidance. The benchmark does not establish general superiority. Avoid claiming that TinyBERT wins on paraphrases until that has been tested independently.

### 21. How can 60 questions require 120 calls?

Each question is evaluated with candidates A/B and B/A. We map the second result back to the original labels and check for a changed decision. The second order is a stability check, not another vote or a second independent question. Zero flips on these examples does not guarantee zero bias.

### 22. What do median and p95 mean?

Median is the midpoint after sorting the timings. P95 is the time at or below which about 95% of measured calls finished. For 60 completed calls, the test takes the 57th sorted value for p95. This excludes startup, initial model loading, rendering and total user-perceived delay.

### 23. Why is today’s latency different?

The model may still be warming up, or the device, power mode, background work, capture load and request set may differ. Repeat the same check and identify its worker. A mean over 21 gameplay calls, a median over 60 cases, and a single call can all differ legitimately.

### 24. What was automated and what was tested by people?

The replay checks exercised gameplay, saves, guidance and exports through automated actions. The archived campaign reached the final library, achieved 12/12 pages with zero stumbles and reloaded the ending. The rule checks found solutions for all 54 reachable handoff states within three turns. These are software checks, not 54 human playtests. The film uses edited footage from multiple sessions, including deliberate mistakes.

### 25. Are the 54 stamps the same as 54 bridge states?

No. The stamps are campaign collectibles. The 54 handoff states are possible starting conditions checked by the bridge rule tests. Similarly, twelve learning activities means six guided boards plus six fresh challenges. The six recall questions are separate.

## 7. Gameplay, social impact and originality

### 26. What problem are you addressing, and for whom?

Learners may recognise a monument without understanding the decisions and ongoing work behind it. The game gives classroom and museum audiences a chance to practise those decisions and discuss the consequences. Offline inference is useful where connectivity is unreliable.

### 27. What is original about the gameplay?

The most distinctive example is the bridge. Player one leaves a physical puzzle state and a message. Player two must decide whether to follow it. The first player’s choices become the second player’s constraints. Show the same board before and after the handoff.

### 28. Why is this a game rather than a quiz?

The core campaign includes traversal, timing, puzzles, combat and a chase. Knowledge becomes an action, such as routing water or reading a shadow. A gifted ability is practised locally and later becomes a combat option. Recall questions are a separate way to check what the player remembers.

### 29. Why remove the powers during the chase?

The duel rewards combining what the player has learned. The chase changes the challenge to movement, timing and risk. The player can see both the deadline and the pursuer closing in. A mistake has a consequence even if time remains.

### 30. How do you know someone actually learned?

> We can show what they did with help, whether they completed a different board on the first attempt without coaching, and how they answered an immediate recall question. We have not established long-term learning gains.

Unanswered recall items remain unscored. A dash is not a failure. A teacher can use the different measures to decide what to revisit.

### 31. How would you validate impact after the hackathon?

Run a small supervised pilot with educators. Give comparable groups the same time and content with fixed or ranked help. Record baseline familiarity, first-attempt success on an unseen task, hint usage and delayed recall. Ask learners to explain the cultural idea in their own words. Report sample sizes and limitations. Seek appropriate consent before collecting participant data.

### 32. How does this help cultural preservation?

It can help people understand and discuss living practices. It does not physically preserve monuments or replace community knowledge. The Passport provides context and source links. The next step is review with educators, cultural practitioners and community representatives before wider use.

### 33. Which parts are historically accurate?

The locations and traditions inspire the game. Meera, the Collector, magical powers, puzzle rules and compressed time are storytelling devices. Open a Passport card and identify its cited source. Do not imply a museum partnership, community endorsement or independent historical review without documentation.

### 34. How could a teacher use it tomorrow?

Pair learners at one computer. Give the first two decisions to one learner and the next choices to the other. Ask why they trusted or ignored the note. Repeat on the unassisted board. Open **Judge Desk.html → Classroom activity → Print view** for a five-minute paper version. Show the report only after the learners explain their decisions.

### 35. What about accessibility and language?

Show slower pace, the visual note flashes, readable guidance, captions where available, pause, replay and the printable activity. The demo is English-led. Additional languages, broader accessibility testing and community-reviewed translations are proposed work. Do not promise universal accessibility.

### 36. Can two people play remotely?

The bridge supports local turn-taking on one shared machine. No online matchmaking is needed. One person can also play successive roles. Remote multiplayer would be a separate feature.

### 37. How would you add a seventh region?

Choose one cultural practice with a knowledgeable reviewer. Define two common misunderstandings, write two reviewed cues, build a guided puzzle and a changed layout, then add a recall question and evaluation examples. A whole campaign region would also need art, traversal, rewards, save handling and testing.

### 38. How were the visuals and video made?

The game uses illustrated environments, animated sprites, interactive game scenes and pre-rendered story clips. The presentation combines actual recorded R8 gameplay with edited sequences, explanatory diagrams and voiceover. The classroom, museum and community triptych illustrates potential uses. It is not footage of deployments. Be transparent about AI-assisted production when asked.

### 39. What is the biggest limitation today?

The question set is authored, learning outcomes have not been validated with a learner study, and the guide is limited to curated choices. These boundaries make it clear what to test next. For hardware questions, show the actual device result instead of guessing.

### 40. Why should Intel care?

> You can change the question, keep the puzzle state fixed, inspect the result of local inference, then hand the keyboard to another player. That makes the technology visible in a real decision, and it still works in a room without internet.

## 8. Recovery at the podium

| What happened | Fastest response |
|---|---|
| F6 does nothing | Confirm you chose Explore AI Experience. Click inside the game, close any open dialog, then try Fn+F6 or the tour stop button. |
| F8 shows a different page | Inside practice it toggles the decision trace. Close practice for the main inspector and diagnostics. |
| Benchmarks are missing | Use the tour, enable Intel AI, wait for device selection and check for a successful worker. Standard mode intentionally uses fixed guidance. |
| No model worker | Confirm the full Game folder was extracted, relaunch through Launchpad and wait. If still unavailable, show Standard and an identified earlier result. |
| A custom question gives a weak hint | Show both authored options, use Switch exercise, then try the supported preset questions. Explain the limited scope. |
| Wrong melody did nothing | Wait until input opens after the last flash. Check the current round and replay it. A later round has a different sequence. |
| Bridge opens mid-puzzle | Use Restart on a guided board when available. For a clean session, export first, then New tour. |
| Passport score is blank | Answer a recall question via Test my recall. Solving a workshop alone does not answer it. |
| Chapter door is locked | The atlas takes you to the exterior. Use the tour shortcuts or title-screen duel for a demonstration. |
| Boss or chase is taking too long | V pauses the duel. Show the counters. For a chase retry use Retry. For the ending jump to 03:32 in the film. |
| Sound is missing | Check the in-game sound setting and the projector’s audio output. Use pillar flashes and the captioned video while resolving audio. |
| Report did not load | Choose the JSON exported from Evidence. Open Judge Desk.html in a local browser. The MP4 and game save are not session reports. |
| No internet | Core play and local ranking can continue. External source links may require internet. |
| Launcher fails | Re-extract the entire ZIP locally. Check Windows x64, .NET Framework 4.x and WebGL 2. Game\SixLostScrolls.exe is a fallback for gameplay, but the launcher configures profiles and tour mode. Follow venue policy for unsigned applications. |
| Video stutters | Play the 720p version from local disk. Disable external subtitles to avoid duplicating the burned-in captions. |

## 9. Where to find the proof

### Film jump points

| Time | What to show |
|---|---|
| 00:44 | Six regional mechanics |
| 01:15 | Architecture and actual ranking call |
| 01:29 | Standard vs Intel AI |
| 01:47 | Inspector and worker |
| 01:54 | Timing and baseline comparison |
| 02:13 | Bridge handoff |
| 02:33 | Growth and maintenance on the same board |
| 02:45 | Unassisted board |
| 02:54 | Passport and session summary |
| 03:05 | Collector duel and powers |
| 03:20 | Chase and collision |
| 03:32 | Reunion |
| 03:37 | Potential uses |

### Development machine links

These links are relative to this guide inside the project. For another machine copy the extracted game folder, presentation files and the correct session export. The development source is not required for play.

| Ask | Open | Find |
|---|---|---|
| Run it | [Launchpad](<../Six Lost Scrolls/Launchpad.exe>) · [Windows ZIP](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R8.zip) | Play game / Explore AI Experience |
| Show a report | [Judge Desk](<../Six Lost Scrolls/Judge Desk.html>) | Session evidence / How Chotu works / Classroom activity |
| Show the real model | [Model manifest](<../Six Lost Scrolls/Game/resources/chotu/model/manifest.json>) | Model name, quantization, revision, licence and training notes |
| Show the inference call | [rank.cjs](../chotu/rank.cjs) | TextRerankPipeline and p.rerank |
| Show worker selection | [chotu.cjs](../base/desktop/chotu.cjs) | devices, saved.scores and median |
| Show cue text | [lessons.json](../chotu/lessons.json) | Region, prompts, labels and reviewed lines |
| Show AI controls and reports | [coach.js](../NalandaSource/coach.js) | benchmark, exportEvidence and practice |
| Explain the bridge | [Rules](../NalandaSource/field-rules.js) · [Workshop UI](../NalandaSource/field.js) | Handoff, actions, note and transfer |
| Prove the benchmark method | [Cases](../QA/questions.json) · [Scoring](../QA/evaluate.js) | label, signal, reverse, flips, failures, median and p95 |
| Show archived QA | [Development CPU log](../Hackathon-Demo-Film/Final/Proof/R8-benchmark.txt) · [Campaign replay](../Hackathon-Demo-Film/Final/Proof/R8-completed-campaign.txt) | Distinguish mock discovery checks from real CPU results |
| Show the power logic | [Atlas](../NalandaSource/atlas.js) · [Chase](../NalandaSource/runner.js) | learn, combine, deadline and lead |
| Show verification routes | [Workshop tests](../QA/field-desktop.cjs) · [Power tests](../QA/powers.cjs) · [Movie tests](../QA/films.cjs) | What automated tests actually checked |
| Show the short opener | [19-second film](../Cinematics/Review/00-Demo-opener.mp4) | Standalone preview without resetting a campaign |

**Profile locations for support only.** Campaign uses %LOCALAPPDATA%\Leathmind\Part11Review and tour uses %LOCALAPPDATA%\Leathmind\ScrollsJudgeR5. The folder names are retained for compatibility. Do not delete either profile during judging.

## 10. If they give you ten seconds to close

> We want a learner to leave knowing why a living bridge needs care. The next player inherits their decision, and Intel OpenVINO helps them work through it on the device in front of them.

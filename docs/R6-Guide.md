# The Six Lost Scrolls · The Collector’s pursuit

[Windows x64 R6](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R6.zip) · [Checksum](../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R6.zip.sha256) · [Cinematic prompt book](R6-Cinematic-Prompts.md) · [Controls](<START HERE.txt>)

## Where to see each change

Open the [searchable film journal](R6-Prompt-Book.html) to copy an individual video prompt or view its reference. Keep the HTML file beside the Markdown prompt book in the development checkout so its links to the game artwork work.

1. Choose **Play game**. In Journal Lane press **M** to open Dadu’s Atlas. Use **← / →** to browse and **E** to travel to the selected door. Click a point on the route to read its journal entry. Inside a chapter, M pauses for a route check. **Esc** returns to play. Check marks come from challenge stamps. The ring starts on the next unmarked challenge and follows your selection. These are illustrated routes through the game.
2. Press **P** inside the atlas to see the powers and rewards. Each restored region adds a passive ability for the final run. Existing campaign saves use their restoration flags. Scroll skills remain available when the original story teaches them.
3. Choose **Collector duel** on the title screen for a quick look at the fight. **V** pauses the fight for a moves list, including all six scroll effects. Press V again to return. **Q** opens the original scroll wheel. The fight displays status, health and timing cues. The sequence of moves is for the player to discover.
4. Choose **Explore AI Experience** from the launcher and select **Nalanda** from the tour to try the chase without changing your campaign. The Collector had been taken away in the earlier ending. In this version he escapes the binding and catches up on the road. The Keepers stop him at the library if Meera succeeds.
5. On a chapter transition watch the destination screen reach **100%**. The chapter bar animates over a short interval and waits for preparation to finish. It indicates readiness. The library counts decoded art files separately. Returning from a newly restored region also reveals the earned chase ability.

## Regional abilities

| Region | Scroll skill | Benefit on the road |
| --- | --- | --- |
| Hampi | Echo Strike | Obstacle prompts appear up to 2.15 seconds ahead, up from 1.7. |
| Dholavira | Water Walker | The first impact costs half the usual lead. |
| Alappuzha | Kalari Arts | A lower jump can clear rubble. |
| Meghalaya | Root Call | Every three consecutive clean obstacle clears restore 15 points of lead, capped at 100. |
| Abhaneri | Puppet Strings | Pages can be gathered from farther away. Keys still require alignment. |
| Konark | Sunbeam | The deadline gains two seconds. |

## The road to Nalanda

Meera covers the route in 60 seconds. The base deadline is 64 seconds, or 66 with Sunbeam. You start with 100 points of lead. An impact normally costs 26 points and 1.5 seconds. Slower pace adds four seconds and reduces each penalty to 16 points and one second. With reduced motion enabled, the meter and portrait keep the threat visible while the foreground chase animation is hidden.

If either the lead or the time runs out, choose **Retry chase**. The duel stays complete. Use **← / →** to dodge boulders, **↑** to jump and **↓** to slide. Open the final gate with a key, jump and slide. A missing action must be completed before the deadline. **Esc** pauses the clock.

## Rewards

Campaign stamps count once each. At 18 stamps, Story keeper earns a bronze trail. At 36, Curator earns jade. All 54 earn Master archivist and a golden trail. The separate library stamp is a bonus. The highest unlocked trail appears automatically on the run.

| Run grade | Condition |
| --- | --- |
| S · Perfect archive | No stumbles, six keys and twelve pages in one run |
| A · Untouched | No stumbles |
| B · Quick feet | One or two stumbles |
| C · Escaped | Finish with three or more stumbles |

The grade describes the current attempt. Best page count and permanent rewards carry forward. Keeper of Dawn and Starweave come with victory. Collect all six keys without stumbling to earn Eclipse. Find all twelve unique pages for Golden Chotu and all six distinct keys for Dadu’s diary.

## Demo continuity

The campaign still uses Part11Review. The tour reuses the separate ScrollsJudgeR5 profile for compatibility. R6 evidence files are marked R6. The included Judge Desk can read R5 and R6 files. For the Intel demonstration, use **F8** to check the actual local worker on that laptop. See the [three-minute presentation](R5-Demo.md) for the bridge handoff and existing AMD evidence. Its benchmarks were recorded on R5.
## Screenshots

[Hampi](R6/route0.jpg) · [Dholavira](R6/route1.jpg) · [Alappuzha](R6/route2.jpg) · [Meghalaya](R6/route3.jpg) · [Abhaneri](R6/route4.jpg) · [Konark](R6/route5.jpg) · [Nalanda](R6/route6.jpg)

[Moves menu](R6/moves.jpg) · [Duel](R6/fight19.jpg) · [Chase](R6/pursuit.jpg) · [Powers](R6/powers.jpg) · [Unlock](R6/unlock.jpg) · [Loading](R6/loading.jpg)

## Verification on the AMD development PC

- [Campaign replay](R6/campaign.txt) used a temporary profile. The automated route started a new game, restored every chapter, won each Collector phase, earned S with 12 pages and zero stumbles, reunited with Dadu and checked the save after reloading. This replay ran during R6 development, before the final landmark notes, animated pursuer and unlock presentation were finished. The final build received targeted checks for those changes.
- The packaged atlas test clicked all 55 stops across seven maps, checked their journal labels, visited a chapter map, switched destinations with the arrow keys, compared fresh and completed rewards, checked the Hampi unlock, verified 0% and 100% and exercised the moves and scroll menus across the three duel phases. It used a completed campaign test save and controlled checkpoints. The campaign and atlas scripts emulate focus to prevent desktop interruptions.
- The runner simulation exercised both loss conditions and a successful retry. The clean input script passed at 30, 60 and 120 simulated frames per second. [Windows checkpoint test](R6/windows.json) covers a real-time run, pause, retry, finish and reunion. The [pursuit screenshot](R6/pursuit.jpg) shows the injured Collector when the remaining lead is low.
- The separate CPU and fixed-guidance tests, 12 workshop activities, offline Judge Desk, A4 print and prompt book tests passed. The latter decoded the reference for every prompt and exercised filter and copy with a test clipboard. The [scripted workshop session](R6/scripted-session.json) contains automated outcomes. The model matched 54 of 60 authored cues, the keyword rule matched 59 and the move-only rule matched 30. These examples do not establish a learning outcome.
- The unsigned ZIP is 369,223,082 bytes. Each of its 801 files matched the staged build by SHA-256. The Intel demo laptop still needs its own live check for worker selection, frame pacing, audio and controls.

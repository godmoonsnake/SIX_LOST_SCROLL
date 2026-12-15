# The Six Lost Scrolls | Nalanda Edition
## Windows release check · 15 December 2026

**Decision** — Candidate for a human playthrough. This is a partial automated regression check. A complete campaign playthrough, external distribution approval and testing on a second PC remain open.

**Package** — The-Six-Lost-Scrolls-Nalanda-Windows-x64-R2.zip  
**SHA-256** — `D29884895DD13E51B7D51A6689B755575922CE78B196EB21B2F17BCA6C34DB87`

### Changes since the first ZIP

- The runner menus now accept Tab, Shift+Tab, arrow keys and Enter. Escape resumes from pause, and starting a new run clears movement state.
- HUD text updates only when values change. The Eclipse reward description now refers to the flawless run.

### What was checked

| Area | Result | Evidence and limits |
|---|---|---|
| R2 archive | Pass | Compared SHA-256 for all 799 extracted files against the staged files. |
| Launchpad | Partial | Rendered the Windows form offscreen. Checked both display modes, game path, offline settings and save path. No shortcut was created on the user's desktop. The game was opened directly with a disposable profile. |
| Chapter smoke tests | Pass | The first ZIP loaded Hampi, Dholavira, Kerala, Meghalaya, Abhaneri, Konark, the six seals and Collector phase one from checkpoints. Checked screenshots. These checks did not complete each challenge. |
| Chotu | Pass | A deliberately wrong Hampi sequence produced an order-specific hint. The model backend and response latency were not assessed. |
| Rewards | Pass | Checked the wardrobe at 0–6 restored regions using simulated saves. Confirmed scarf and outfit availability at each level, the six-scroll scarf, and selection of the Gujarat outfit. |
| Movement | Pass | Scripted 30, 60 and 120 Hz updates yielded six keys, all 12 pages, all six jumps, four slides and no stumbles. These are simulation rates. |
| Recovery | Pass | Tested the missed-task gate, retry and the successful ending in a browser harness. Tested keyboard pause and retry in the desktop game. |
| R2 desktop run | Pass | All six keys, 12 pages, all three seals and zero stumbles. The result screen showed Keeper of Dawn, Starweave, Eclipse, Golden Chotu and Dadu’s diary. |
| Persistence | Pass | The ending reached Dadu at chapter state 16. Reload preserved the reunion and equipped Keeper outfit. |

### Observed timing

The R2 windowed test used a temporary profile, a post-fight checkpoint and timed keyboard events. The game clock ran in real time. The final test resumed 0 focus-loss pauses. An earlier attempt was interrupted by focus loss at 24 seconds and excluded. The renderer delivered 13843 animation callbacks in 60.00 seconds. The 99th percentile interval was 10.0 ms, the longest interval was 33.3 ms and 0 exceeded 50 ms. These callback intervals do not measure the display refresh rate or input latency. Recorded 0 uncaught page errors, 0 console errors and 0 failed requests in the R2 test.

### Before submission

1. On another Windows 10 or 11 x64 PC, extract to a short path, start Launchpad.exe and use Play. Verify desktop shortcut creation and relaunch. This build is unsigned.
2. Play a fresh campaign without injected checkpoints. Complete the boat race, root bridge, puppet stages, mirrors, chase, seal puzzle and all three Collector phases. Verify completion leads to the 60-second run.
3. With audio on, judge music, effects, animation transitions, jump and slide timing, obstacle clearance, Chotu and any clipping. Check fullscreen, windowed mode, focus loss, re-entry, keyboard and real touch input where supported.
4. Have another player assess difficulty and responsiveness. Check that any required cultural review of enabled textile designs and wording has been completed. Enabling rewards did not mark them approved.

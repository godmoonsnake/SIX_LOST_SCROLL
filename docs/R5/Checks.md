# R5 verification record

Windows x64 · AMD Ryzen 7 9700X · Node 24.14.1 for the QA harness · bundled OpenVINO GenAI 2026.5.1 · TinyBERT INT8 · 16 December 2026 local time

## Packaged build

The portable [release](../../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R5.zip) is 369,202,495 bytes. All 801 entries were read back and SHA-256 compared to their counterparts in the tested folder. The [release checksum](../../releases/The-Six-Lost-Scrolls-Nalanda-Windows-x64-R5.zip.sha256) covers the archive itself.

| File | SHA-256 |
| --- | --- |
| Game/resources/app.asar | `72dd1172012c4329b45ee9040212b7ae9e2e64271e7184c4cf7d1cf7f186ea97` |
| Game/resources/chotu/model/openvino_model.bin | `604a0d01197d56df1ddbeaf2087b47dc9fe72ae10159f3a56a6f34fb1904fea5` |
| Game/resources/chotu/model/openvino_model.xml | `0b25a16f7ac0c4f031baceb8e683d206e30380aec756e084d09503ed571662b7` |
| QA/questions.json in the development checkout | `cb3e7c631a57b30c8798aac26d086425dfd74214e8965e84c1fd2c3ad55b5462` |

## What ran

- **Launchpad** — compiled CheckLaunch.cs against the Windows framework and checked the packaged launcher's process arguments, offline configuration, campaign and tour paths and windowed/fullscreen branches.
- **npm test** — browser checks covering animation timing, the runner, package integration and wardrobe.
- **Campaign replay** — [six chapters and ending](campaign.txt) passed across two runs. The first started a new game. After a desktop focus pause in Kerala, the second used `node QA/campaign/play.cjs 2` to resume from the earned Dholavira save with the native suspend signal suppressed in QA. It cleared all three Collector phases, reached the Last Library with 12/12 pages and zero stumbles, reunited with Dadu, then reloaded into the lane. Assertions checked every region restored, the Nalanda win and Keeper of Dawn equipped.
- **npm run test:windows** — packaged checkpoints, transition, jump, slide, pause, retry, the timed finale, saved rewards and a reload at the reunion. [Windows report](windows.json).
- **npm run test:coach** — local CPU and disabled-worker runs. Covered three stops, questions on the same missed melody, repeated misses, mode switches, six scripted quiz answers, report, history, campaign isolation and fixed guidance.
- **npm run test:field** — six workshops plus six transfer boards, both bridge routes, rewind, all reachable handoffs, switching cues without moving the board, a typed question, real CPU rankings and local JSON export. The harness chooses the destination in place of the native save dialog. Device selection and fault injection used simulated workers. [Workshop evidence](scripted-session.json) and [per-case CSV](ranking.csv).
- **npm run test:desk** — local Chrome offline with a real export, four tabs at 1366 and 390 pixels wide, an invalid file, no web requests and one printed A4 [lesson](Two-Keepers.pdf).

The desktop runs use disposable profiles. The field and campaign scripts emulate continuous browser focus because switching windows pauses the game. The Windows checkpoint test separately exercises pause and retry. The tour was configured to block renderer web requests. The development machine stayed connected.

## Still to prove on site

1. Launch from the fully extracted folder on the intended Intel Windows laptop. Check WebGL, audio output, keyboard controls, fullscreen, screen scaling and the projector.
2. Verify a successful local ranking, record the selected worker and save a live diagnostic export. Check cold start and visible response on that machine. Repeat physically disconnected for a live offline claim.
3. Observe a new player completing the handoff and explaining the difference between guiding and caring for a root. Keep human observations separate from automated traces. No classroom impact, energy saving or hardware speedup is established by this build.

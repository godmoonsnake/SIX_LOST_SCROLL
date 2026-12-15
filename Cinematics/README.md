# The Six Lost Scrolls · Preview screening

Open **Review/Watch.html** in Chrome or Edge. Keep the Review folder together when copying it to the demo laptop. Use the player’s caption control for English dialogue. The MP4 files can also play individually.

The R8 Windows game includes **00** and **02–08** as local 1600 × 900 VP9/Opus files in the application archive. The longer opening and combined review reel remain separate. Press Esc, Space or Enter, or click Skip. On the first completion of a chapter the reward is saved before the film starts.

To rebuild the game encodes after changing the preview sources, run `node Cinematics/encode-game.cjs "path-to-ffmpeg.exe"` before running `Build Windows.cmd`. The existing encodes are ready to package without FFmpeg.

For a live pitch, play **00** first. The 19-second version starts at Dadu’s recorder and gets to Meera’s promise quickly. The 92-second reel uses **01** instead, giving the six couriers and their journey more time.

| Reel start | Clip | Scene |
| --- | --- | --- |
| 0:00 | 01 | The six couriers and Hampi |
| 0:36 | 02 | Hampi → Dholavira |
| 0:43 | 03 | Dholavira → Alappuzha |
| 0:50 | 04 | Alappuzha → Meghalaya |
| 0:57 | 05 | Meghalaya → Abhaneri |
| 1:04 | 06 | Abhaneri → Konark |
| 1:11 | 07 | Konark → Nalanda |
| 1:18 | 08 | The library opens |

These 1080p, 24 fps motion-storybook previews use the game’s artwork, sprite frames and recordings. Animated portraits and environmental effects alternate with illustrated panels. Dadu’s recorder uses the existing temporary voice take.

To regenerate the clips from the project root with Chrome, Playwright Core and FFmpeg installed, run `node Cinematics/render.cjs "path-to-ffmpeg.exe" all`. Run `node Cinematics/check.cjs` to test the local player.

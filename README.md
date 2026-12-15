# The Six Lost Scrolls

**Nalanda Edition · R8 · Game for Good 2026 · Humanity XP**

Meera has six scrolls to find and a grandfather to rescue. Follow the music of Hampi, route water in Dholavira and grow a living bridge in Meghalaya. The decisions you leave behind become the next keeper’s starting point.

![Meera in the Last Run](docs/R6/pursuit.jpg)

## Play on a Windows laptop

**Windows 10 or 11, x64 · WebGL 2 · .NET Framework 4.x · Allow 5 GB of free space for setup.**

1. Choose **Code → Download ZIP** on GitHub. Wait for the entire download. It includes the offline runtime, game art, music and local AI model.
2. Choose **Extract All** into a short writable directory such as **C:\Games**. Open the extracted folder containing this README.
3. Double-click **START GAME.cmd**. The first launch assembles nine package parts, verifies the SHA-256 checksum and extracts the game. Leave the window open until the launcher appears.
4. Select **Play game** for the story or **Explore AI Experience** for the short demo. Later launches can use **Six Lost Scrolls\Launchpad.exe** directly.

No developer tools, Git LFS, API key or model download are required to play. The build is unsigned. Follow the laptop’s application policy. Do not run from inside the ZIP. Keep the Game folder beside Launchpad.exe.

**Moving between laptops?** Once prepared, the complete **Six Lost Scrolls** folder is portable. Copy that entire folder to the other laptop and run Launchpad.exe. Personal saves stay on the original machine.

## Three things to try in the AI tour

| Place | Try this | Watch for |
|---|---|---|
| Hampi | Press R, wait for the flashes, then play 1, 2, 3. Compare Standard and Intel AI. | Press F8 in practice to inspect the chosen exercise. The first correct melody is 1, 3, 2. |
| Meghalaya | F6 → Two keepers → Orchard. Guide span 2, let time pass, mark span 1, choose Tend here and pass the bridge. | A second player inherits your bridge and can choose whether to follow your note. |
| Nalanda | F6 → Nalanda → Enter. Move with Left/Right, jump with Up and slide with Down. | A 60-second pursuit with four seconds of margin at standard pace. |

Press **F7** for the Heritage Passport. Each of six regions has a guided workshop and a fresh unassisted challenge. Use **Session report → Evidence → Save evidence** to export a local JSON file. Open **Judge Desk.html** beside the launcher and select that file to explore results or print an activity.

## Campaign controls

| Key | Action |
|---|---|
| M, then P | Dadu’s Atlas, then powers and rewards |
| E | Interact or cast a matching scroll in combat |
| V / Q | Duel move guide / scroll wheel |
| Esc | Pause or close a menu |
| F11 | Toggle fullscreen |
| Esc, Space or Enter | Skip a cinematic |

![Illustrated regional atlas](docs/R6/route0.jpg)

Choose **Collector duel** on the title screen for quick access. Use all six distinct scrolls in one phase to refill stamina and reset cooldowns once. The chase uses movement and timing alone.

## How Chotu works

The game detects a mistake and prepares the relevant puzzle context. A separate worker runs a bundled INT8 TinyBERT cross-encoder through **Intel OpenVINO GenAI**. It ranks two authored teaching cues. Players can choose the other exercise, and game rules score their actions independently.

Press **F8 outside practice** in the tour and wait for device selection. Use **Test local AI** for a 20-call check or **Compare 60 questions** for an authored comparison against two baselines. Read the worker on a successful call to identify the actual target. Timings measure reranking only. Fixed help remains available if inference fails. Inference works offline. External reference links can require a connection.

## Troubleshooting

- **Incomplete download:** Check releases for R8.part01 through R8.part09. Download and extract a fresh copy if checksum verification fails.
- **No launch:** Use a short path. Confirm you extracted the whole archive. If the game was prepared already, open Six Lost Scrolls\Launchpad.exe. Game\SixLostScrolls.exe is a direct gameplay fallback.
- **No tour controls:** Choose Explore AI Experience and try Fn with the function keys. Campaign and tour use separate local profiles.
- **Blank rendering:** Check WebGL 2 support and graphics drivers. Test the laptop before presenting.

## Developer guide

A normal clone also contains every game package part. From the repository root in Windows PowerShell, prepare the files without opening the launcher and rebuild the current R8 edition as follows.

```powershell
& '.\START GAME.cmd' --prepare
Copy-Item -Recurse -LiteralPath '.\Six Lost Scrolls\Game' -Destination '.\Nalanda Edition'
node NalandaSource/build.cjs
& '.\Build Windows.cmd'
```

Use a clean checkout for the copy step. Building requires Node.js, Windows PowerShell and the .NET Framework compiler. For developer tests, install the root dev dependencies with npm install. Start with npm run test:powers and npm run test:campaign. Some checks require Chrome, Electron desktop access or saves produced by the campaign replay.

| Directory | Contents |
|---|---|
| original | Editable TypeScript adventure, art sources, Vite project and original tests. This earlier project is the foundation for R8. |
| base | Packaged baseline and vendored dependencies used by the R8 builder |
| NalandaSource | R8 game integration, launcher, learning activities, atlas, chase and player |
| chotu | Model worker, authored hints, lessons and dependency lockfile |
| Cinematics/Game | Eight required in-game WebM assets |
| QA | Campaign replay, device checks, model evaluation and regression tests |
| releases | Verified portable R8 package in nine parts and the original archive checksum |
| docs | [Live demo guide](docs/R8-Demo-Playbook.md), [power guide](docs/R7-Guide.md) and historical QA notes |

The separate hackathon presentation, review movies and PDFs are excluded. Historical documents may reference local evidence files and older releases. Use the setup above for this version. Bundled dependencies and model assets retain their own licence terms. See [project licence](LICENSE).

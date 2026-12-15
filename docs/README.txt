THE SIX LOST SCROLLS  |  Windows laptop discharge test

This kit is separate from the game. Extract it next to the game so Battery test.cmd
and The Six Lost Scrolls-win32-x64 are in the same writable folder. Use the
Chotu-Review portable Windows x64 build. Requires Node.js 22 or 24, PowerShell 7,
and permission to run the supplied local PowerShell script. Includes Playwright
Core from the review project's existing installation. No package downloads needed.

1. Start with ample battery charge. Pick a fixed brightness, refresh rate and
   power plan. Close heavy background apps. Record your settings. Disconnect AC.
2. Run Battery test.cmd. It checks for one discharging battery with a readable
   capacity counter. Start with Auto. For a separate supported device comparison
   repeat the complete test using CPU, GPU or NPU at the same starting charge.
3. Leave the game in front. Six measured 15-minute blocks, plus launch and
   warm-up time, run with disposable saves. Each repeats the same incorrect
   Hampi melody and requests Chotu feedback every 30 seconds. The control uses
   the reviewed fallback with the inference worker off. The other mode requires
   successful OpenVINO responses. The order is control, AI, AI, control,
   control, AI. This isolates a hint-heavy puzzle workload, not a full campaign.
4. The test checks discharge roughly every five seconds. An AC connection,
   missing readings, low charge below 25%, unusable capacity data, interrupted
   automation or unsupported inference device can stop the run. If a test
   stops, discard that incomplete set. Close the test game to cancel.
5. Read report.md and summary.json in the new battery-... folder. Results use
   change in remaining capacity relative to current full capacity. Wh and W
   appear only if the battery identifies absolute units. A change smaller than
   the variability between repetitions is inconclusive. If battery saver toggled
   mid-test, do not treat that comparison as controlled.

Windows reference
https://learn.microsoft.com/en-us/windows/win32/power/battery-information-str

The no-battery guard was exercised on a desktop. Physical laptop discharge
and Intel devices have not been verified. No laptop results are bundled.

# Murphy VJ v1.4 Final Performance Build

Edge browser VJ extension for YouTube / Bilibili public video performance.

## Core fixes

- Jog Wheel is mapped to **Position / video playhead** through exact MIDI capture.
- Fader 1 is **Speed**.
- Mic Auto VJ has improved adaptive noise floor and a **Calib** button.
- All 26 keyboard letters are mapped as backup shortcuts.
- FX buttons are toggle-aware: press again to cut or turn off.
- nanoKONTROL Studio mapping should be captured once with **Capture Korg Map** if your current Scene differs from the fallback CC preset.

## Install from Microsoft Edge Add-ons

[Get Murphy VJ for Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/hejhdfafbooejogenmafgjehhmbfeoen). Open the listing in Edge, select **Get** and follow the installation prompt. Then open a video page and press **V**.

## Install this source build manually

1. Open `edge://extensions/`.
2. Enable Developer mode.
3. Load unpacked → choose this folder.
4. Open a YouTube playlist / video page.
5. Press `V` to show Murphy VJ.
6. Click `MIDI`, then use `Capture Korg Map` for exact nanoKONTROL binding.

## Important keyboard shortcuts

- `V` Panel show / hide
- `C` Clear FX
- `M` Mic Auto
- `A` Accel
- `T` Turbo
- `S` Strobe
- `F` Flash
- `Q` Quake
- `R` Delay
- `N` Next
- `J` Previous

See `murphy_vj_v1_4_keyboard_map.png` for the full A-Z map.

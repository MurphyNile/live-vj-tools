# Murphy VJ Browser Extension

A live VJ control panel for browser video. Perform with keyboard shortcuts, a MIDI controller, microphone-driven effects and a second video deck.

## Install from Microsoft Edge Add-ons

Murphy VJ is available on [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/hejhdfafbooejogenmafgjehhmbfeoen).

1. Open the listing in Microsoft Edge.
2. Select **Get** and follow the browser's installation prompt.
3. Open a supported video page and press **V** to show or hide the panel.

For nanoKONTROL Studio, click **MIDI**, then **Capture Korg Map** and follow the [mapping guide](murphy_vj_v1_5/nanoKONTROL_mapping.md).

### Store listing

- Developer: Murphy Nile
- Listed version: 1.4.0
- Updated: 23 May 2026
- Extension ID: `hejhdfafbooejogenmafgjehhmbfeoen`

Listing details checked on 3 December 2026.

## Install manually from source

1. Download this repository and extract the ZIP.
2. Open `chrome://extensions` or `edge://extensions` and enable **Developer mode**.
3. Select **Load unpacked** and choose [murphy_vj_v1_5](murphy_vj_v1_5/), the folder containing `manifest.json`.
4. Open a video page, then press **V** to show or hide the panel.
5. For nanoKONTROL Studio, click **MIDI**, then **Capture Korg Map**. Follow the [mapping guide](murphy_vj_v1_5/nanoKONTROL_mapping.md).

## Controls

- Playback speed, seeking, cues and loops.
- Colour, blur, glitch, strobe, delay and blackout effects.
- Dual-deck loading, blending and crossfading.
- Microphone analysis with calibration and automatic effects.
- Video queue collection and navigation, with YouTube and Bilibili handling.

See the [keyboard reference](KEYBOARD.md) and [supplied keyboard diagram](murphy_vj_v1_5/murphy_vj_v1_4_keyboard_map.png).

## Build information

The supplied folder is named `murphy_vj_v1_5`, but both the manifest and runtime declare **1.4.0**. This upload preserves that declared version and the supplied runtime code. Documentation fixes the missing keyboard-image link.

## Access and compatibility

The manifest requests storage, geolocation, clipboard reading and access to eligible web pages. Settings use browser storage; **LOC** requests location, **Paste + Load** reads the clipboard, **MIDI** requests MIDI access and microphone controls request audio input. The content script runs on matching pages and handles A–Z shortcuts outside text fields.

Browser permission prompts, site controls, embedding policies and cross-origin video restrictions can affect playback and effects. Browser-internal pages do not accept this content script.

## Practice

The project treats a browser video page as a performance instrument: found video, timing and image processing are controlled live from one interface.

[Murphy Nile](https://www.murphynile.com) · [Back to Live VJ Tools](../README.md)

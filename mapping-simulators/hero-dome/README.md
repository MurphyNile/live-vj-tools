# Hero Dome Shanghai — Mapping Simulator

A browser-based previsualisation tool by Murphy Nile for testing visual content across the main screen and overhead screen array at Hero Dome Shanghai.

## Purpose

Check composition, scale, continuity and viewing angles before an on-site media test. The simulator brings a wide main-screen canvas and a packed overhead canvas into one spatial preview.

## Channels

| Channel | Source canvas | Preview layout |
| --- | --- | --- |
| Main | 10692 × 2160 px | Profiled main screen with adjustable curvature |
| Top | 4320 × 5400 px | 80 panels arranged as 8 columns × 10 rows |

The model uses a 99 m unwrapped main-screen width and 20 m height, with 4 × 4 m ceiling panels. These are the working values in the supplied simulator. Curvature, ceiling height, panel spacing and the centre aisle are adjustable estimates, to be checked against venue measurements.

## Use

1. Download [Hero_Dome_Mapping_Simulator.html](Hero_Dome_Mapping_Simulator.html) and open it in a desktop browser.
2. Start with the built-in demos or calibration grids.
3. Load a local image or video separately for Main and Top.
4. Choose contain, cover or stretch; adjust brightness and ceiling orientation.
5. Compare the 3D audience views with the flat pixel-map view.
6. Use linked seeking, playback speed, looping and frame steps to inspect timing.
7. Export a PNG screenshot for discussion or content review.

Drag the 3D view to rotate; scroll to change distance. Space toggles playback and the arrow keys step at a nominal 30 fps. The interface also provides fullscreen, a clean view and embedded venue references.

## Media and rendering

Media is read locally in the browser. Use browser-decodable images or video; reduced-resolution MP4/H.264 proxies are practical for rehearsal. DXV MOV requires conversion. The displayed source resolutions describe the mapping canvases; preview textures are scaled for browser rendering.

The HTML includes Three.js and reference images, with no external script dependency. It uses WebGL with a Canvas fallback. Preserve the bundled [Three.js MIT license](../THREE-LICENSE.txt).

## Scope and references

This is an approximate spatial preview, not a surveyed venue model or a projector-calibration tool. Side strip structures are visual guides and do not receive video.

The supplied file credits “2026 HeroDome Video Pixel Map + SystemDiagram 0819”, pages 2, 3 and 6, for its embedded venue references. These guide the simulator's working layout; confirm final dimensions and output requirements with the venue.

## Practice

The tool supports a workflow from source canvas to screen arrangement to audience view. It helps identify where content is cropped, split or weakened by panel gaps before production decisions are finalised.

[Back to Mapping Simulators](../README.md)

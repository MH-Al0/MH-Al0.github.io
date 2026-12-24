# Apogée

Portfolio de Mohamed H. · [Français](https://mh-al0.github.io/) · [English](https://mh-al0.github.io/en/)

The opening graphic traces one flight from [Rocket Trajectory Simulator](https://github.com/MH-Al0/rocket-trajectory-sim/tree/f2b013547d42fece746e3069abc5239f1975f62f). The rest of the site connects projects to the techniques used to make them.

## Edit and preview

The two HTML pages are ready for GitHub Pages. They work without JavaScript. No package installation or server-side code is needed.

1. Edit the bilingual text and structure in `tools/render.mjs`, the controls in `script.js` or the layout in `style.css`.
2. Run the following from the repository root with Node.js 22 or later. Serve the root over HTTP to resolve absolute asset paths.

```sh
node tools/render.mjs
node tools/render.mjs --check
node tools/check.mjs
python -m http.server 8000 --bind 127.0.0.1
```

Open [French](http://127.0.0.1:8000/) and [English](http://127.0.0.1:8000/en/). The generator puts the same small script in both heads and calculates its SHA-256 CSP hash from the emitted text. It versions the stylesheet and favicon URLs by content so returning visitors get the matching assets. Regenerate and commit both pages after CSS changes too. The checks cover asset versions, matching IDs, fragment targets, script integrity, social card dimensions and chart geometry.

## Layout and controls

- Fraunces sets the name and project titles. Source Sans 3 sets running text and tabular chart labels. Both are served locally. Technical identifiers use the system monospace stack.
- The CSS layers separate base values, controls, layout, compact screens and accessibility preferences. Kebab-case names are used for HTML IDs, classes and files. Custom JavaScript identifiers end in `123`.
- The palette starts at `#191a1c` with `#eeefed` text. Light mode uses `#f4f3ef` and `#212122`. Orange marks the apogee alone. The native theme selector stores `dark`, `light` or `system` under `theme`. A first visit defaults to dark.
- Project summaries expand with Enter, Space or a pointer. The archive is visible by default without scripting. The menu supports Escape and the up and down arrow keys.
- The social cards in `assets/` are separate 1200 × 630 PNGs. Refresh both when the opening composition changes.

## Reading the chart

`tools/flight.json` contains 120 samples in seconds, horizontal metres and altitude metres. They were selected from the default 85° example at the linked revision, using SciPy 1.17.1 and NumPy 1.26.4. The integration returned 3,444 points. The labelled seconds come from the solver’s continuous output. The peak is the point where vertical speed crosses zero.

Ground distance is exaggerated relative to altitude by 11× on wide screens and 7× up to 47rem. The flat fill carries no additional data. The simulator uses constant air density. If the run changes, update the label offsets, aspect ratios, scale captions and social cards, then rerun the checks.

## Publishing and attribution

The site targets the root of `mh-al0.github.io`. After review, merge the approved branch into the configured Pages source and verify both language routes, the favicon and both share images. No deployment workflow is required for branch-based Pages hosting.

The original [MIT license](LICENSE) is preserved. [Fraunces](assets/fraunces-license.txt) and [Source Sans 3](assets/source-sans-3-license.txt) retain their SIL Open Font Licenses. The trajectory data comes from Mohamed H.’s [simulator](https://github.com/MH-Al0/rocket-trajectory-sim). [NuclearSimPy](https://github.com/MH-Al0/NuclearSimPy) credits public numerical methods. [TizenTube Lite](https://github.com/MH-Al0/tizentube-lite/blob/main/BUILD.md) documents the changes to TizenTube by Reis Can and contributors. No third-party project source is bundled here.

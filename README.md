# Reveal Sheet

[![App tests](https://github.com/ttomohisa/htmlapps-reveal-sheet/actions/workflows/test-app.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-reveal-sheet/actions/workflows/test-app.yml)
[![Standalone build](https://github.com/ttomohisa/htmlapps-reveal-sheet/actions/workflows/build-standalone.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-reveal-sheet/actions/workflows/build-standalone.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-16624F)](https://github.com/ttomohisa/htmlapps-reveal-sheet/releases/latest)

[日本語版 README](README.ja.md)

Reveal Sheet is a browser-only study-sheet maker for diagrams, photos, screenshots, and notes that already contain answers. Add opaque covers over the parts you want to recall, then reveal them freely or study one question at a time.

Selected images and saved-sheet data are processed on your device. The app does not upload them to a server and does not require an account or installation.

![Reveal Sheet screenshot](assets/screenshot-en.png)

![Reveal Sheet mobile editing screenshot](assets/screenshot-mobile-edit.png)

![Reveal Sheet mobile screenshot](assets/screenshot-mobile.png)

![Exported lesson mobile study screen](assets/screenshot-lesson-mobile.png)

## Features

- **Create covers directly on an image** — Drag over an answer to place a cover, then move, resize, duplicate, delete, Undo, or Redo it.
- **Edit on a phone** — Switch between Place covers and Move image, pinch to zoom, and adjust a selected cover by 1, 5, or 10 image pixels using an inline toolbar that leaves the image visible. At 100%, Move image shows a zoom-in tip.
- **Capture a page** — Phones use their native camera-capable picker; on desktop, Take photo opens a live camera preview and captures a local JPEG after permission is granted. If the camera is unavailable or permission is denied, an explanation is shown. The same on-device processing and image limits apply.
- **Reduce exported file size** — **Compress images** is on by default for newly imported pictures. WebP at quality 0.86 is used when it saves at least 10% versus PNG; otherwise PNG is retained. Disable it to preserve lossless PNG rendering of small text and graphics. Dimensions and cover coordinates remain unchanged. PNG-only exports stay format 1; exports containing WebP use format 2 and need an updated Reveal Sheet to reopen.
- **Choose the question order** — Select an answer cover and use Move earlier / Move later in Question content. Grouped covers move as one question; Undo/Redo and both saved formats preserve the order. The current study session keeps its existing order until you start a new session.
- **Choose the cover color** — Choose a cover color even before importing an image. The selected color is stored with the sheet and used while editing and studying.
- **Turn several covers into one question** — Group related answers so they reveal together, or keep hint areas covered while studying.
- **Study freely or one question at a time** — Reveal any answer manually, or use the guided flow with Recalled / Review again self-assessment.
- **Use the exported lesson on a phone** — The standalone `.reveal.html` provides an image-first screen, page and question selectors, large Reveal / assessment controls, zoom and pan/pinch, and a settings sheet for optional study-progress saving and editable export. No account or external runtime network is required.
- **Export larger image sheets** — Selecting Save does not build both output types in advance. Only the chosen editable JSON or lesson HTML is prepared, and the output size is calculated on demand. A preparation failure does not discard the editable sheet.
- **Keep your place while navigating** — Moving between Create, Study and Save in the same tab retains the current in-memory study session even with optional study-progress saving turned off. Reloading still requires opted-in persistence and a matching document.
- **Edit without losing your place** — Fix the current question during guided study and return to the same question and view position.
- **Manage multi-page material** — Rename pages, add optional descriptions, reorder with a drag handle, delete, and Undo. On phones, tap the page title to open the horizontal page-card carousel.
- **Save an editable sheet** — Export a `.reveal.json` file that contains normalized images, covers, questions, and page structure.
- **Share a self-contained lesson** — Export a `.reveal.html` file that contains the images and study player in one HTML file.
- **Reopen Reveal Sheet lessons safely** — Imported lesson HTML is read as text; only the fixed non-executing JSON data block is validated and used.
- **Optional local persistence** — Work recovery and study-progress storage are separate, OFF by default, and stored in the browser only when enabled.
- **Japanese / English and keyboard support** — Major controls are keyboard-operable, with dedicated shortcuts for guided study.

## Quick start

### Use the standalone HTML

1. Open the [latest GitHub Release](https://github.com/ttomohisa/htmlapps-reveal-sheet/releases/latest) and download the readable single-HTML `.html` asset (not the `.self-extract.html` file).
2. Open it in a current Chrome or Edge browser.
3. Choose **Add images** and select JPEG, static PNG, or static WebP files.
4. Drag over an answer in the image to create a cover.
5. Open **Study** when the sheet is ready.

No account, installation, local server, or backend is required.

### Build from the repository

On Windows:

```powershell
./build-standalone.bat
```

The generated app is written to `dist/index.html`. A self-extracting single-HTML build is also generated at `dist/index.self-extract.html`.

## Usage

Add your image, drag over an answer, and choose **Start studying**. You can also select **Place a cover** (under **More** on phones), then use the arrows to move it or Alt + arrows to resize it. In free study, choosing a question on another page brings its image into view. Open **Import options** to change image compression or cover color.

1. **Add images** — Use the file picker, desktop drag-and-drop, or paste an image file. Imported images retain their orientation-fixed dimensions. Compression is on by default: WebP (quality 0.86) is used only if at least 10% smaller than a normalized PNG; otherwise PNG is used.
2. **Create covers** — Drag over each answer. Drag a selected cover to move it and use the corner handles to resize it.
3. **Organize pages** — Edit page names and optional descriptions directly in the cards. On mobile, tap the page title to open the horizontal carousel; swipe normally and start reordering only from the drag handle.
4. **Build questions** — Select several answer covers and choose **Reveal together** when they should behave as one question. Use **Keep covered while studying** for auxiliary hint covers.
5. **Study** — Choose **Reveal freely** or **One at a time**. Guided study requires the answer to be revealed before it can be rated.
6. **Correct while studying** — Use **Edit this question**, make the change, then return to study.
7. **Save** — Export editable data as `.reveal.json`, or export a self-contained study lesson as `.reveal.html`.
8. **Open a sheet** — Reopen either Reveal Sheet JSON or Reveal Sheet lesson HTML without reselecting the source images.

### Save formats

| Format | Purpose | Contains study results? |
| --- | --- | --- |
| `.reveal.json` | Re-edit the sheet later | No |
| `.reveal.html` | Study/share as one self-contained HTML file | No |

Original filenames, Undo history, current view position, and the author's study results are not included in exported sheet data.

## Mobile behavior

On smartphones, **Create / Study / Save** stays in bottom navigation. After importing an image, the editor fills the available screen with the image and a bottom tool dock. Previous / Next and Undo / Redo remain available above the image. Tap the page title to open a bottom sheet with the horizontal page-card carousel; reorder only from each card's drag handle.

Use **Place covers** to draw covers, or **Move image** to pan. Within the pan limits, the image follows your finger by the same distance regardless of zoom. A two-finger pinch zooms in either mode, and a remaining finger can continue panning. Selecting a cover shows **Adjust**, duplicate, and delete near the image without changing the image area. On short screens these actions overlay the image's lower edge; on very short landscape screens they share the bottom dock with the four editing tools, clear of the zoom controls. **Adjust** opens Move / Size controls with 1 / 5 / 10 image-pixel steps. **Covers** opens grouping and question settings. **More** contains image import, camera, color, and local-saving settings. **Take photo** uses a camera-capable chooser where supported; regular image selection remains available.

On phones, **One at a time** zooms in on the current question and marks its covers with the question number. Tap the percentage to see the whole page. In **Reveal freely**, tap the same spot to show or hide an answer. The phone header stays hidden while studying. Tap **Study tools** at the bottom to choose a page or question, switch languages, or open help. In an exported lesson, this menu also contains **Settings & save**.

## Keyboard shortcuts

### Guided study

| Shortcut | Action |
| --- | --- |
| `Space` | Reveal the current answer |
| `1` | Recalled |
| `2` | Review again |
| `S` | Skip |
| `←` | Previous question |

### Selected cover

| Shortcut | Action |
| --- | --- |
| Arrow key | Move by 1 image pixel |
| `Shift` + Arrow | Move by 10 image pixels |
| `Alt` + Arrow | Resize |

The page reorder handle also supports arrow-key movement.

## Privacy and runtime network protection

Reveal Sheet is designed for local processing.

- Selected images and sheet data are processed in the browser.
- There are no runtime CDNs, remote fonts, analytics, ads, or external APIs.
- The app CSP uses `connect-src 'none'`.
- Exported lesson HTML embeds its images, CSS, SVG, and required JavaScript and does not need additional network requests after opening.
- Optional work recovery uses IndexedDB only after explicit opt-in.
- Optional study-progress persistence is separate and also OFF by default.

**The covers are for studying, not redaction.** The original image pixels and answers remain inside editable or lesson files. Do not use Reveal Sheet to remove confidential information from an image.

## Supported input and safety limits

Supported image input:

- JPEG
- Static PNG
- Static WebP

Unsupported input includes GIF, APNG, animated WebP, SVG, HEIC / HEIF, AVIF, PDF, and URL-based images.

| Item | Limit |
| --- | ---: |
| Input image | 20 MiB |
| Dimensions | 8192 px per side |
| Total pixels per image | 16,000,000 |
| Normalized image (PNG or WebP) | 32 MiB per image |
| Images in one sheet | 64 MiB total |
| Pages | 30 |
| Covers | 1,000 total / 200 per page |
| Questions | 1,000 total / 50 covers per question |
| Editable JSON | 96 MiB |
| Lesson HTML | 100 MiB |

These are rejection limits, not a guarantee that every device can comfortably handle material near the maximum.

## Browser support and limitations

Chrome and Edge are the primary targets. Automated Windows Chromium tests cover mobile-width layouts, short landscape layouts, keyboard/accessibility contracts, offline/network restrictions, save/reopen flows, and configured resource ceilings.

Current limitations:

- Physical iPhone / Android device testing is not represented by the automated suite.
- macOS Safari and Firefox are not yet treated as verified release targets.
- Reveal Sheet does not perform OCR.
- PDF input is not supported.
- There is no cloud sync or account-based storage.
- Browser storage can be cleared or become unavailable, so important work should also be kept as exported `.reveal.json`.

See [docs/QA_RESULTS.md](docs/QA_RESULTS.md), [docs/QA_MATRIX.md](docs/QA_MATRIX.md), and [docs/MOBILE_ACCESSIBILITY_QA.md](docs/MOBILE_ACCESSIBILITY_QA.md) for verification details.

## Development and build

Requirements:

- Node.js 22 or later
- PowerShell 7 for the repository checks/build scripts

Repository checks:

```powershell
pwsh -NoProfile -File ./scripts/check-powershell-syntax.ps1
pwsh -NoProfile -File ./scripts/check-repository.ps1
pwsh -NoProfile -File ./scripts/test-reveal-build.ps1
```

Unit and browser tests:

```text
npm ci
npm run test:unit
npx playwright install chromium
npm run test:e2e -- --project=chromium
```

Set `APP_VARIANT=self-extract` to run the same E2E suite against the self-extracting build.

Important source locations:

```text
src/index.template.html       Main app template
src/player.template.html      Exported lesson template
src/reveal/                   Reveal Sheet application code
scripts/assemble-reveal.ps1   Standalone assembler
scripts/verify-reveal.ps1     Standalone verification
dist/index.html               Generated readable standalone app
dist/index.self-extract.html  Generated self-extracting standalone app
```

## Release status

**The current source targets v1.2.2.** The app and exported lessons now include their license offline. The earlier fixes for empty drafts and lesson progress are retained. PNG-only sheets continue to use schema v1, and WebP-containing sheets use schema v2. Download published builds from the latest GitHub Release; an open PR's changes are not included there until that version is released. Physical Android/iPhone, real screen-reader, real 200% zoom and OS file-handoff checks remain unverified until performed on real hardware. See [the release checklist](docs/RELEASE_CHECKLIST.md) for the exact verification boundary.

## Contributing

Bug reports and feature proposals are welcome through GitHub Issues. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance.

## License

Copyright © 2026 ttomohisa

Licensed under the [MIT License](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for third-party notices.

## Version and licensing

In Help, open **About this app** for the version, UTC build time, full app license and source address. This works even in a saved HTML file with no connection. **Copy version info** copies only public build details. Input and filenames stay out of the clipboard. The exported HTML includes the license for the viewer code. The original rights holders retain their rights in the supplied content.

## v1.2.3

The page list now has a name for assistive technology.

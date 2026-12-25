# Reveal Sheet v1.2.2 release checklist

This candidate targets `main`. Use CI on the final revision to verify this
version. Earlier runs in `docs/QA_MATRIX.md` describe the previous release.

## Candidate identity

- App/package/lock version: `1.2.2` (must match in all three files)
- Editable JSON and exported lesson HTML: PNG-only data uses schema v1;
  any saved WebP image requires schema v2. Both are accepted by v1.2.2.
- Distribution: readable single HTML, self-extracting single HTML, versioned ZIP,
  and `SHA256SUMS.txt`.

## Automated checks

- [ ] Verify Windows PowerShell and PowerShell 7 assembly and standalone constraints
- [ ] Run unit tests, then both Chromium suites on the readable and self-extracting HTML
- [ ] Check Help and the viewer license in exported lessons without a network
- [ ] Verify source screenshots and the PR preview
- [ ] Prepare the versioned ZIP and verify it without publishing
- [ ] Repeat all applicable checks on the **final PR head** (including these document changes)
- [ ] Verify the final release artifacts' names, SHA-256 checksums and contents
  after publication
- [ ] Confirm the merged `main` release workflow created tag `v1.2.2` and GitHub Release;
  neither is created on the PR branch

## User-facing content and documentation

- [x] Current functionality, file limits, WebP and schema-v1/v2 behavior
  are described in `README.md`, `README.ja.md`, `SECURITY.md` and
  `docs/SAVE_FORMAT.md`
- [x] Current release notes in `docs/releases/v1.2.2.md` are bilingual
- [x] Historical v1.0.0/v0.9.0 records are distinguished from v1.2.2 results
- [ ] Visually review the final PC/mobile screenshots in both languages
  at the production and PR URLs
- [ ] Review downloaded HTML/ZIP documents and notices after release publication

## Manual and physical-device checks — not performed

These remain **unverified**. Chromium mobile viewport tests are not equivalent.

- [ ] Windows Chrome and Edge: create, edit, study, both downloads, reopen
- [ ] Android Chrome real device: file/photo picker, touch, pinch/rotate,
  create/edit/study, both downloads, reopen
- [ ] iPhone Safari real device: same workflow, keyboard and safe-area handling
- [ ] Safari (macOS) and Firefox compatibility
- [ ] Open downloaded `.reveal.html` on physical Android/iPhone using actual OS file-handling flows
- [ ] Screen reader, 200% browser zoom, forced-colors visual quality
- [ ] Download cancellation, device storage/quota limits, app background/screen lock
- [ ] Reproduce or classify the historical repeated Android save failure
  with `RS-SAVE-3` diagnostics (root cause **not established**)

## Release decision

PR automation verifies the supported Chromium/Windows paths but cannot guarantee
physical-device downloads or large-photo success on every device. Keep that limitation
visible. After the owner merges the PR, `.github/workflows/release.yml` runs on
`main`: it checks version consistency and pre-existing tags, builds the app,
runs both browser suites, prepares the bundle/checksums, and creates the
tag plus GitHub Release **only if those gates succeed**. Never claim publication
or complete manual acceptance before the corresponding evidence exists.

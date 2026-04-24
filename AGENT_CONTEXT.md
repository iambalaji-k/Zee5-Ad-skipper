# Agent Context (Token-Saving Reference)

Purpose: quick repo memory so future tasks avoid re-reading everything.

## Repo Type
- Chrome extension, Manifest V3.
- Root path: `D:\adskip\0.0.1`

## Read-First Files (usually sufficient)
- `manifest.json`: extension wiring, permissions, matches, scripts.
- `engine.js`: Zee5 ad detection + fast-forward/mute logic.
- `popup.html`, `popup.js`: user toggle for `skipAds`.
- `options.js`: storage defaults for `options`.

## Usually Skip Unless Needed
- `amazon.min.js` (large/minified bundle)
- `typ.min.js` (large/minified bundle)
- `_metadata/*` (packaging metadata)
- image assets (`*.png`, `times-solid.svg`)
- locale files other than `_locales/en/messages.json` unless localization task

## Current Functional Map
- Content scripts on Zee5:
  - `options.js` -> loads/initializes settings
  - `engine.js` -> ad-state detection + aggressive ad acceleration/muting
- Popup:
  - `skipAds` toggle only (active)

## Storage Keys
- `options`: `{ skipAds: boolean }`

## Git State
- Git repo initialized locally.
- Branch: `master`
- Has initial commit plus local changes.

## Re-read Triggers
Only reopen minified bundles or non-core files when:
1. Bug/fix request explicitly mentions telemetry, network calls, or bundled logic.
2. Task touches localization, assets, or metadata packaging.

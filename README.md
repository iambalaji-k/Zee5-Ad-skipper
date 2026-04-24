# Ad Skipper for Zee5

Chrome extension (Manifest V3) for `zee5.com` that speeds up ad playback and mutes ad audio.

## What It Does
- Detects Zee5 ad mode using player signals such as:
  - `#video-tag.vjs-ad-playing`
  - visible `#zee-ad-container`
  - visible `#video-tag_ima-ad-container`
  - visible `#video-tag_ima-controls-div`
- Targets IMA ad videos and forces:
  - `muted = true`
  - maximum supported `playbackRate` (tries `16, 12, 10, 8, 6, 4, 2`)
- Reapplies settings during ad playback in case Zee5 resets them.
- Restores the main content video state (mute + playback rate) after ad ends.

## Installation
No build step is required.

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder: `D:\adskip\0.0.1`.
5. Open Zee5 content and use the extension popup toggle.

## Project Structure
- Manifest: `manifest.json`
- Runtime scripts:
  - `options.js`: loads/saves extension options in `chrome.storage.sync`
  - `engine.js`: ad detection + fast-forward/mute loop
- Popup:
  - `popup.html`
  - `popup.js`
  - `popup.css`

## Configuration
Stored in `chrome.storage.sync`:
- `options.skipAds` (`boolean`)
  - `true`: accelerate/mute ads
  - `false`: do nothing

## Scope
- Runs only on `*://*.zee5.com/*`.
- No Amazon/PrimeVideo targeting remains in this working version.

## Troubleshooting
- Extension fails to load:
  - Ensure `manifest.json` contains `default_locale`.
- Ads do not speed up:
  - Reload extension in `chrome://extensions`.
  - Refresh Zee5 page after enabling the toggle.
  - Confirm ad container is visible in DevTools (`#video-tag_ima-ad-container`).
- Playback rate looks capped:
  - Zee5 may clamp high rates for some creatives; the engine falls back automatically.

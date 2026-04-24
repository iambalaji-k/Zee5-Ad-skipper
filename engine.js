const FAST_RATES = [64, 48, 32, 24, 20, 16, 12, 10, 8, 6, 4, 2]
const TICK_MS = 150

let options = { skipAds: true }
let adSessionActive = false
let mainVideoState = null

function isVisible(el) {
    return !!el && getComputedStyle(el).display !== 'none'
}

function getMainVideo() {
    return document.querySelector('#video-tag_html5_api') || document.querySelector('#video-tag video')
}

function getAdVideos() {
    return Array.from(
        document.querySelectorAll('#video-tag_ima-ad-container video[title="Advertisement"]')
    ).filter((video) => {
        return Boolean(video.currentSrc || video.src)
    })
}

function isAdPlaying() {
    const player = document.querySelector('#video-tag')
    const hasAdClass = Boolean(player && player.classList.contains('vjs-ad-playing'))
    const zeeAdVisible = isVisible(document.querySelector('#zee-ad-container'))
    const imaAdVisible = isVisible(document.querySelector('#video-tag_ima-ad-container'))
    const imaControlsVisible = isVisible(document.querySelector('#video-tag_ima-controls-div'))
    return hasAdClass || zeeAdVisible || imaAdVisible || imaControlsVisible
}

function setHighestPlaybackRate(video) {
    for (const rate of FAST_RATES) {
        try {
            video.defaultPlaybackRate = rate
            video.playbackRate = rate
            if (video.playbackRate >= rate) return
        } catch (e) {
            // Continue trying lower rates.
        }
    }
}

function applyFastModeToAdVideos() {
    const adVideos = getAdVideos()
    for (const adVideo of adVideos) {
        adVideo.muted = true
        setHighestPlaybackRate(adVideo)
        if (adVideo.paused) {
            adVideo.play().catch(() => {})
        }
    }
}

function restoreMainVideoState() {
    const mainVideo = getMainVideo()
    if (!mainVideo || !mainVideoState) return
    mainVideo.muted = mainVideoState.muted
    try {
        mainVideo.playbackRate = mainVideoState.playbackRate
    } catch (e) {
        mainVideo.playbackRate = 1
    }
}

function tick() {
    if (!options.skipAds) {
        if (adSessionActive) {
            adSessionActive = false
            restoreMainVideoState()
        }
        return
    }

    if (isAdPlaying()) {
        if (!adSessionActive) {
            const mainVideo = getMainVideo()
            if (mainVideo) {
                mainVideoState = {
                    muted: mainVideo.muted,
                    playbackRate: mainVideo.playbackRate || 1
                }
            }
            adSessionActive = true
        }
        applyFastModeToAdVideos()
        return
    }

    if (adSessionActive) {
        adSessionActive = false
        restoreMainVideoState()
    }
}

async function init() {
    options = await loadOptionsOrSetDefaults()
    setInterval(tick, TICK_MS)
    tick()

    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName === 'sync' && changes.options?.newValue) {
            options = changes.options.newValue
        }
    })
}

init()

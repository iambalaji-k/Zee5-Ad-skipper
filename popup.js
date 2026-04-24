const adsTrigger = document.querySelector('#skipAdsToggle')

let options

window.addEventListener('DOMContentLoaded', async() => {
    options = await loadOptionsOrSetDefaults()
    setCheckbox(options)
})

adsTrigger.addEventListener('change', () => {
    setOptions()
})

function setOptions() {
    options.skipAds = adsTrigger.checked
    saveOptions(options)
}

function setCheckbox(options) {
    adsTrigger.checked = options.skipAds
}

function saveOptions(options) {
    chrome.storage.sync.set({
        'options': options
    })
}

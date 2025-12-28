const {contextBridge, ipcRenderer, shell} = require('electron');
const path = require('path');

contextBridge.exposeInMainWorld('electronAPI', {
windowAction: (action) => ipcRenderer.send('window-action', action),
openExternal: (url) => shell.openExternal(url),
webviewPreloadPath: path.resolve(__dirname, 'inject.js'),
onDeeplink: (cb) => ipcRenderer.on('deeplink', (_e, url) => cb(url)),
onHotkeyRefresh: (cb) => ipcRenderer.on('hotkey-refresh', cb),
saveNote: (content) => ipcRenderer.invoke('save-note', content),
loadNote: () => ipcRenderer.invoke('load-note'),
fetchRSS: (url) => ipcRenderer.invoke('fetch-rss', url),
onScreenshotCaptured: (cb) => ipcRenderer.on('screenshot-captured', (_e, dataUrl) => cb(dataUrl)),
getVersion: () => ipcRenderer.send('get_version'),
onVersionReceived: (callback) => ipcRenderer.on('app_version', (event, args) => callback(args)),
onUpdateAvailable: (cb) => ipcRenderer.on('update_available', cb),
onUpdateDownloaded: (cb) => ipcRenderer.on('update_downloaded', cb),
onDownloadProgress: (cb) => ipcRenderer.on('download_progress', (_e, percent) => cb(percent)),
restartApp: () => ipcRenderer.send('restart_app'),
checkForUpdate: () => ipcRenderer.send('check_for_update')
});

window.addEventListener('DOMContentLoaded', () => {
const targetId = 'data-testid="userName_login"';
const handleAutofill = (emailField) => {
const savedEmail = localStorage.getItem('ultimahub_user_email');
if (savedEmail && !emailField.value) {
emailField.value = savedEmail;
emailField.dispatchEvent(new Event('input', { bubbles: true }));
}
emailField.addEventListener('blur', (e) => {
if (e.target.value) {
localStorage.setItem('ultimahub_user_email', e.target.value);
}
});
};
const observer = new MutationObserver((mutations, obs) => {
const emailField = document.querySelector('[data-testid="userName_login"]');
if (emailField) {
handleAutofill(emailField);
obs.disconnect();
}
});
observer.observe(document.body, { childList: true, subtree: true });
});
const {app,BrowserWindow,ipcMain,Menu,net,session,dialog,clipboard}=require('electron');
const {autoUpdater}=require('electron-updater');
const path=require('path');
const fs=require('fs');
const notesPath=path.join(app.getPath('userData'),'notes.txt');

app.setName('UltimaHUB');

let win;

function log(...args){console.log('[MAIN]',...args);}

const fetchRSS=(url)=>{
return new Promise((resolve,reject)=>{
const request=net.request(url);
request.on('response',(response)=>{
let data='';
response.on('data',(chunk)=>data+=chunk);
response.on('end',()=>resolve(data));
response.on('error',(error)=>reject(error));
});
request.on('error',(error)=>reject(error));
request.end();
});
};

ipcMain.handle('save-note',async(event,content)=>{
try{
fs.writeFileSync(notesPath,content,'utf-8');
return {success:true};
}catch(err){
console.error('Failed to save note:',err);
return {success:false,error:err.message};
}
});

ipcMain.handle('load-note',async()=>{
try{
if(fs.existsSync(notesPath)){
return fs.readFileSync(notesPath,'utf-8');
}
return "";
}catch(err){
return "";
}
});

function createWindow(){
if(win&&!win.isDestroyed())return;
win=new BrowserWindow({
width:1920,
height:1080,
backgroundColor:'transparent',
frame:false,
resizable:false,
titleBarStyle:process.platform==='darwin'?'hiddenInset':'default',
icon:path.join(__dirname,'build/icon.ico'),
webPreferences:{
preload:path.join(__dirname,'preload.js'),
contextIsolation:true,
nodeIntegration:false,
webviewTag:true,
sandbox:false,
domStorageEnabled:true,
partition:'persist:ultimahub-session'
}
});
win.webContents.session.webRequest.onHeadersReceived((details,callback)=>{
for(let i=0;i<details.responseHeaders['content-security-policy']?.length;i++){
details.responseHeaders['content-security-policy'][i]=details.responseHeaders['content-security-policy'][i]
.replace(/connect-src [^;]+/,'connect-src *')
.replace(/script-src [^;]+/,'script-src \'self\' \'unsafe-inline\' \'unsafe-eval\' *')
.replace(/style-src [^;]+/,'style-src \'self\' \'unsafe-inline\' *')
.replace(/img-src [^;]+/,'img-src \'self\' data: *')
.replace(/frame-src [^;]+/,'frame-src *');
}
callback({responseHeaders:details.responseHeaders});
});
win.loadFile('index.html');
win.once('ready-to-show',()=>{
autoUpdater.checkForUpdatesAndNotify();
});
win.webContents.on('context-menu',(event,params)=>{
const template=[];
if(params.isEditable){
template.push(
{role:'cut',enabled:params.editFlags.canCut},
{role:'copy',enabled:params.editFlags.canCopy},
{role:'paste',enabled:params.editFlags.canPaste}
);
}else{
template.push(
{role:'copy',enabled:params.editFlags.canCopy}
);
}
template.push(
{type:'separator'},
{role:'selectAll'}
);
const menu=Menu.buildFromTemplate(template);
menu.popup({window:win});
});
win.on('closed',()=>{win=null;});
log('createWindow -> done');
}

function setupMenu(){
const tpl=[
...(process.platform==='darwin'?[{
label:app.name,
submenu:[
{role:'about'},
{type:'separator'},
{role:'hide'},
{role:'hideOthers'},
{role:'unhide'},
{type:'separator'},
{role:'quit'}
]
}]:[]),
{
label:'Edit',
submenu:[
{role:'undo'},
{role:'redo'},
{type:'separator'},
{role:'cut'},
{role:'copy'},
{role:'paste'},
{role:'delete'},
{type:'separator'},
{role:'selectAll'}
]
},
{
label:'View',
submenu:[
{label:'Refresh',accelerator:'CmdOrCtrl+R',click:()=>{if(win)win.webContents.send('hotkey-refresh');}},
{role:'togglefullscreen'}
]
}
];
Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

app.on('web-contents-created',(event,contents)=>{
if(contents.getType()==='webview'){
contents.on('context-menu',(event,params)=>{
const template=[];
if(params.isEditable){
template.push(
{role:'cut',enabled:params.editFlags.canCut},
{role:'copy',enabled:params.editFlags.canCopy},
{role:'paste',enabled:params.editFlags.canPaste}
);
}else{
template.push(
{role:'copy',enabled:params.editFlags.canCopy}
);
}
template.push(
{type:'separator'},
{role:'selectAll'}
);
const menu=Menu.buildFromTemplate(template);
const winForWV=BrowserWindow.fromWebContents(contents);
menu.popup({window:winForWV||win});
});
}
});

const SCHEME='ultimahub';

app.on('open-url',(event,url)=>{
event.preventDefault();
log('open-url ->',url);
if(win){
if(win.isMinimized())win.restore();
win.focus();
win.webContents.send('deeplink',url);
}else{
app.once('browser-window-created',()=>{
if(win)win.webContents.send('deeplink',url);
});
}
});

async function checkCookies(){
const mySession=session.fromPartition('persist:ultimahub-session')
const cookies=await mySession.cookies.get({})
console.log("Saved Cookies:",cookies.length)
await mySession.cookies.flushStore()
console.log("Cookies flushed to disk.")
}

checkCookies()

const gotLock=app.requestSingleInstanceLock();

if(!gotLock){
app.quit();
}else{
app.on('second-instance',(_event,argv)=>{
log('second-instance argv:',argv);
const dl=argv.find(a=>a&&a.startsWith(`${SCHEME}://`));
if(dl){
if(win){
if(win.isMinimized())win.restore();
win.focus();
win.webContents.send('deeplink',dl);
}
}else if(win){
if(win.isMinimized())win.restore();
win.focus();
}
});
let firstRunDeepLink=null;
if(process.platform==='win32'){
const dl=process.argv.find(a=>a&&a.startsWith(`${SCHEME}://`));
if(dl)firstRunDeepLink=dl;
}
app.whenReady().then(()=>{
try{
if(process.defaultApp){
if(process.platform==='win32'){
app.setAsDefaultProtocolClient(SCHEME,process.execPath,[path.resolve(process.argv[1])]);
}else{
app.setAsDefaultProtocolClient(SCHEME);
}
}else{
app.setAsDefaultProtocolClient(SCHEME);
}
log('setAsDefaultProtocolClient attempted');
}catch(err){
log('setAsDefaultProtocolClient error:',err);
}
createWindow();
setupMenu();
if(firstRunDeepLink){
log('first-run deep link ->',firstRunDeepLink);
win.webContents.once('did-finish-load',()=>win.webContents.send('deeplink',firstRunDeepLink));
}
});
}

ipcMain.handle('fetch-rss',async(event,url)=>{
try{
const data=await fetchRSS(url);
return {success:true,data};
}catch(error){
return {success:false,error:error.message};
}
});

ipcMain.on('window-action',(_e,action)=>{
if(!win)return;
if(action==='minimize')win.minimize();
else if(action==='maximize'){
if(process.platform==='darwin')win.setFullScreen(!win.isFullScreen());
else if(win.isMaximized())win.unmaximize();else win.maximize();
}else if(action==='close')win.close();
else if(action==='screenshot'){
win.webContents.capturePage().then(image=>{
clipboard.writeImage(image);
const dataURL=image.toDataURL();
win.webContents.send('screenshot-captured',dataURL);
}).catch(err=>console.error('Capture error:',err));
}
});

console.log("Data is here:",app.getPath('userData'))

app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});

app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});

ipcMain.on('get_version',(event)=>{
const version=app.getVersion();
event.sender.send('app_version',{version:version});
});

autoUpdater.on('update-available',()=>{
if(win)win.webContents.send('update_available');
});

autoUpdater.on('update-downloaded',()=>{
if(win)win.webContents.send('update_downloaded');
});

autoUpdater.on('download-progress',(progressObj)=>{
if(win)win.webContents.send('download_progress',Math.round(progressObj.percent));
});

ipcMain.on('restart_app',()=>{
autoUpdater.quitAndInstall();
});

ipcMain.on('check_for_update',()=>{
autoUpdater.checkForUpdatesAndNotify();
});
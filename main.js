// Modules to control application life and create native browser window
const { app, BrowserWindow, screen, powerMonitor } = require('electron')
const path = require('path')
// const chokidar = require('chokidar');

const maxSecs = 5;
// let interval = null;
// let lastKeyboardUsage;
// const watcher = chokidar.watch("/home/silviub/logkeys.log");

const fn = () => {
  // lastKeyboardUsage = new Date();
  // console.log("last keyboard usage:", lastKeyboardUsage.toISOString());
  // clearInterval(interval);
  interval = setInterval(() => {
    if (powerMonitor.getSystemIdleTime() > maxSecs &&
        BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  }, 1000);
};

fn();
// watcher.on('change', () => {
//   fn();
// });

// let skipped = false;

// ipcMain.on("asynchronous-message", (event, arg) => {
//   console.log(arg);
//   event.reply("asynchronous-reply", "pong");
// });

// ipcMain.on("synchronous-message", (event, arg) => {
//   if (arg === "ping") {
//     skipped = true;
//   }
//   event.returnValue = 'pong';
// });


function createWindow() {
  // if (typeof lastKeyboardUsage === 'undefined') {
  //   return;
  // }

  // const d = new Date(lastKeyboardUsage);
  // d.setSeconds(d.getSeconds() + maxSecs);
  // // console.log("should not show popup???:", d < new Date());
  // // d.setSeconds(d.getSeconds() + 15);
  // if (d < new Date()) {
    // if 15 secs have not passed yet since the last keyboard usage
    // } else {
    // if (lastKeyboardUsage) {
    //   skipped = false;
    //   return;
    // }

    // console.log('29.2.');
    const mainWindow = new BrowserWindow({
      webPreferences: {
        preload: path.join(__dirname, 'preload.js')
      },
      fullscreen: true,
      backgroundColor: 'black', skipTaskbar: true, alwaysOnTop: true,
      frame: false
    })

    const pt = screen.getCursorScreenPoint();

    // and load the index.html of the app.
    mainWindow.loadFile('index.html', {
      hash: JSON.stringify(pt),
    });

    // Open the DevTools.
    // mainWindow.webContents.openDevTools({
    //   mode: "right"
    // })
  // }
}

// // wait until ready event is fired
// app.on('ready', function () {

//   // get the mouse position
//   let mousePos = electron.screen.getCursorScreenPoint();
//   console.log(mousePos);
// });

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // createWindow()

  // interval = setInterval(() => {
  //   if (BrowserWindow.getAllWindows().length === 0) createWindow()
  // }, 15000);

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    // if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', function () {
  // if (process.platform !== 'darwin') app.quit()
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.

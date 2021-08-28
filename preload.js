// const { electron } = require("process");
// const { ipcRenderer } = require("electron");

// console.log(ipcRenderer.sendSync("synchronous-message", "ping"));

// ipcRenderer.on("asynchronous-reply", (event, arg) => {
//   console.log(arg);
// });

// ipcRenderer.send("asynchronous-message", "ping");

let w, r, br;

// All of the Node.js APIs are available in the preload process.
// It has the same sandbox as a Chrome extension.
window.addEventListener('DOMContentLoaded', () => {
  w = document.getElementById("wrapper");
  r = w.getBoundingClientRect();
  w.style.left = Math.min(window.outerWidth - r.width, Math.max(0, window.outerWidth / 2 - r.width / 2)) + "px";
  w.style.top = Math.min(window.outerHeight - r.height, Math.max(0, window.outerHeight / 2 - r.height / 2)) + "px";
});

const changePosition = (pt) => {
  w.style.left = Math.min(br.width - r.width, Math.max(0, pt.x - r.width / 2)) + "px";
  w.style.top = Math.min(br.height - r.height, Math.max(0, pt.y - r.height / 2)) + "px";
};

window.addEventListener("load", () => {
  r = w.getBoundingClientRect();
  br = document.body.getBoundingClientRect();

  const x = window.location.hash.replace("#", "");
  const pt = JSON.parse(decodeURIComponent(x));
  changePosition(pt);
});

window.addEventListener("close", (ev) => {
  ev.preventDefault();

  window.hide();
});

window.addEventListener("mousemove", (e) => {
  const pt = {
    x: e.pageX,
    y: e.pageY
  };
  changePosition(pt);
});

window.addEventListener("mousedown", (e) => {
  window.close();
});

window.addEventListener("keydown", () => {
  // contextBridge.exposeInMainWorld('myAPI', {
  //   someKeyDown: true
  // });
  // ipcRenderer.sendSync("synchronous-message", "ping")
  window.close();
});

window.addEventListener("contextmenu", () => {
  window.close();
});

window.addEventListener("mousewheel", () => {
  window.close();
});
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  close:        ()        => ipcRenderer.send('win-close'),
  minimize:     ()        => ipcRenderer.send('win-minimize'),
  resize:       (w, h)    => ipcRenderer.send('win-resize', w, h),
  getStream:    (videoId) => ipcRenderer.invoke('get-stream', videoId),
  openExternal: (url)     => ipcRenderer.invoke('open-external', url),
})

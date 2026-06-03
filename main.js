const electron = require('electron')
const { app, BrowserWindow, ipcMain, session, shell } = electron
const { execFile } = require('child_process')
const path = require('path')

const CHROME_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'

let win

function createWindow() {
  const { screen } = electron
  const { width, height } = screen.getPrimaryDisplay().workAreaSize

  win = new BrowserWindow({
    width: 320,
    height: 260,
    x: width - 330,
    y: height - 270,
    frame: false,
    resizable: true,
    alwaysOnTop: true,
    skipTaskbar: false,
    title: 'YouTube Mini',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  })

  win.loadFile('app.html')
}

// Candidate paths for yt-dlp — checked in order at first use
const YTDLP_CANDIDATES = [
  'yt-dlp',
  path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Links', 'yt-dlp.exe'),
  'C:\\Users\\apatel\\AppData\\Local\\Microsoft\\WinGet\\Packages\\yt-dlp.yt-dlp_Microsoft.Winget.Source_8wekyb3d8bbwe\\yt-dlp.exe',
]

function findAndRunYtDlp(args, opts) {
  return new Promise((resolve, reject) => {
    let idx = 0
    function tryNext() {
      if (idx >= YTDLP_CANDIDATES.length) {
        reject('yt-dlp not found. Install with: winget install yt-dlp')
        return
      }
      const bin = YTDLP_CANDIDATES[idx++]
      execFile(bin, args, opts, (err, stdout, stderr) => {
        if (err && (err.code === 'ENOENT' || err.code === 'EACCES')) {
          tryNext()
        } else if (err) {
          reject(stderr || err.message)
        } else {
          resolve(stdout)
        }
      })
    }
    tryNext()
  })
}

// Returns { videoUrl, audioUrl } — audioUrl is null for combined streams
ipcMain.handle('get-stream', async (_, videoId) => {
  const ytUrl = `https://www.youtube.com/watch?v=${videoId}`

  // Try a combined (single-file) stream first so we only get one URL
  const stdout = await findAndRunYtDlp([
    '--format', '18/best[protocol=https][acodec!=none][vcodec!=none][ext=mp4]/best[protocol=https][acodec!=none][vcodec!=none]',
    '--get-url',
    '--no-playlist',
    '--no-warnings',
    ytUrl
  ], { timeout: 30000 })

  const urls = stdout.trim().split('\n').filter(Boolean)
  return { videoUrl: urls[0], audioUrl: urls[1] || null }
})

app.whenReady().then(() => {
  // YouTube's CDN requires a Referer + Chrome UA or it returns a 403
  session.defaultSession.webRequest.onBeforeSendHeaders(
    { urls: ['*://*.googlevideo.com/*', '*://*.youtube.com/*'] },
    (details, cb) => {
      details.requestHeaders['User-Agent'] = CHROME_UA
      details.requestHeaders['Referer']    = 'https://www.youtube.com/'
      details.requestHeaders['Origin']     = 'https://www.youtube.com'
      cb({ requestHeaders: details.requestHeaders })
    }
  )
  createWindow()
})

app.on('window-all-closed', () => app.quit())

ipcMain.on('win-close',        () => win.close())
ipcMain.on('win-minimize',     () => win.minimize())
ipcMain.on('win-resize',       (_, w, h) => win.setSize(w, h))
ipcMain.handle('open-external', (_, url) => shell.openExternal(url))

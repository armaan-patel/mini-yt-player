# mini-yt-player

A tiny lightweight YouTube player UI built with plain HTML, CSS, and JavaScript — intended as a minimal, embeddable desktop/web player demo.

## Features

- Search and play YouTube videos in a focused mini-player UI
- Separate player and control pages (player.html, app.html)
- Lightweight, no build step required (static files)
- MIT licensed (see LICENSE)

## Demo

- Live demo (if enabled): https://armaan-patel.github.io/mini-yt-player/
- Or open `index.html` / `player.html` locally in a browser.

## Quick start (local)

1. Clone the repo:
   ```bash
   git clone https://github.com/armaan-patel/mini-yt-player.git
   ```
2. Serve the files from a local static server (recommended):
   - Node: `npx http-server ./mini-yt-player -p 8080`
   - Python 3: `python -m http.server 8080`
3. Open `http://localhost:8080/index.html` (or `player.html` / `app.html`) and use the player.

If you prefer a one-command start (add this to package.json):

```json
"scripts": {
  "start": "npx http-server -p 8080"
}
```

Then run:

```bash
npm install --no-save http-server
npm start
```

## Usage

- `index.html`: launcher UI / documentation stub
- `app.html`: app/controls UI (search, playlist)
- `player.html`: the embedded player surface
- `main.js` / `preload.js`: core player logic and any Electron preload code (if used as desktop app)

## Notes about YouTube playback

- If this uses the YouTube IFrame API, normal API key and quota rules apply; make sure to include any necessary API key in a secure way before publishing.
- If running in local files (file://), some browser restrictions may prevent the player from working — use a local server.

## Suggestions / next steps

- Add a GitHub Pages workflow to publish the demo automatically.
- Add a short screenshot or GIF in this README (place under `docs/` or `assets/`).
- Add an npm `start` script and a minimal CI check (HTML/JS linter).
- Optionally package as an Electron app (if desktop distribution is desired).

## Contributing

- PRs welcome — open an issue to discuss larger changes first.
- Please follow the existing code style and add a short description for UI changes.

## License

MIT — see the included LICENSE file.

## Creator

Armaan Patel  
B.S. in Computer Science  
MBA Candidate  
GitHub: https://github.com/armaan-patel  
LinkedIn: https://www.linkedin.com/in/armaan-p/

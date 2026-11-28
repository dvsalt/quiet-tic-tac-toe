# Quiet Tic Tac Toe

A calm, minimalist tic tac toe that installs to your phone's home screen and works offline.

- Two players on one phone, or against the computer (Easy, Medium, Unbeatable)
- 3 × 3, 4 × 4 and 5 × 5 boards (four in a row wins on the larger ones)
- Endless play, Best of 3 or Best of 5
- Optional turn timer and soft sounds
- Player names and a list of past rounds
- Light and dark themes

## Put it online

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then save.
3. After a minute or two the game is live at `https://<your-username>.github.io/<repository-name>/`.

## Install it on a phone

Open the address above, then use the browser menu:

- **iPhone (Safari):** Share → Add to Home Screen
- **Android (Chrome):** menu → Add to Home screen / Install app

Everything is in `index.html`; `sw.js` handles offline use and `manifest.webmanifest` describes the app and its icons.

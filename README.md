# Quiet Tic Tac Toe

A calm, minimalist tic tac toe, with the Malagasy game Fanoron-telo, that installs to your phone's home screen and works offline.

**Play it:** https://dvsalt.github.io/quiet-tic-tac-toe/

- Two games: tic tac toe and Fanoron-telo (place three pieces each, then move them along the lines
  to make three in a row)
- Two players on one phone, or against the computer (Easy, Medium, Unbeatable)
- Rounds end early as a draw once nobody can win
- A Hint button that shows a good move when you play the computer
- 3 × 3, 4 × 4 and 5 × 5 boards (four in a row wins on the larger ones)
- Endless play, Best of 3 or Best of 5
- Optional turn timer and soft sounds
- Player names and a list of past rounds
- Light and dark themes

## Install it on a phone

Open the link above in your browser, then use the browser menu:

- **iPhone (Safari):** Share → Add to Home Screen
- **Android (Chrome):** menu → Install app / Add to Home screen

After the first visit the game works without an internet connection.

## Privacy

The game has no accounts and no server, and it makes no requests to other sites. Your settings and
the names you type are kept only in your own browser's storage.

## How it is published

GitHub Pages serves the `gh-pages` branch, so that branch is the live app. `main` holds the same
files. To change the app, update both branches (or change `gh-pages` and merge it into `main`).
When you change any file, also raise the cache name at the top of `sw.js` (for example `qttt-v5`
to `qttt-v6`) so installed copies drop their old files.

## Files

- `index.html`: the whole game (markup, styles and script)
- `sw.js`: offline support
- `manifest.webmanifest` and the `icon-*.png` files: the app's name and icons
- `fonts/`: Figtree and Jost, bundled with the app

## Credits

The fonts are Figtree and Jost, both under the SIL Open Font License 1.1. Their licenses are in
`fonts/LICENSE-figtree.txt` and `fonts/LICENSE-jost.txt`.

# Quiet Tic Tac Toe

A calm, minimalist set of board games (tic tac toe, the three sizes of Malagasy fanorona, katro, a one-line reaction game and a small town builder) that installs to your phone's home screen and works offline.

**Play it:** https://dvsalt.github.io/quiet-tic-tac-toe/

- Seven games, chosen from the menu at the top left:
  - Tic tac toe
  - Fanoron-telo: place three pieces each, then move them along the lines to make three in a row
  - Fanoron-dimy: fanorona on the 5 × 5 board, 12 pieces each
  - Fanoron-tsivy: the full 9 × 5 board, 22 pieces each
  - Katro: the Malagasy sowing game, with two or three rows of pits per player
  - 1D: a reaction game on a single line of lights, for one player or two sharing the colours
  - Hearth: a quiet winter town to tend, with harpoon fishing
- A full screen landscape mode for the wide Fanoron-tsivy board
- Two players on one phone, or against the computer (Easy, Medium, Unbeatable)
- Rounds end early as a draw once nobody can win
- A Hint button that shows a good move when you play the computer
- 3 × 3, 4 × 4 and 5 × 5 boards (four in a row wins on the larger ones)
- Endless play, Best of 3 or Best of 5
- Optional turn timer and soft sounds
- Player names and a list of past rounds
- Light and dark themes

## Fanorona rules used here

- A piece moves one step along a line to an empty point. Diagonals exist only where they are drawn.
- Capture by approach: move towards an enemy piece and take it, plus the unbroken enemy line behind it.
- Capture by withdrawal: move straight away from an enemy piece and take that line the same way.
- If one move could do both, you choose which line to take.
- Capturing is compulsory. A capturing piece may go on capturing in the same turn, but not twice
  running in the same direction and never back onto a point it has already stood on that turn.
  You may end the turn at any time after the first capture.
- You win by capturing every enemy piece. The same position three times, or 50 turns without a
  capture, is a draw.

## Katro rules used here

- Each side owns two or three rows of pits (chosen in Settings), with two seeds in every pit to start.
- On your turn, lift all the seeds from a pit in your outermost row that still has seeds, and sow
  them one by one around your own rows (along the outer row, then back along the next), in either
  direction.
- If the last seed lands in an empty pit, the move ends.
- If it lands in a pit that already had seeds, lift them all and sow on.
- The exception is a capture: if that pit is in your innermost row that has seeds, and the pit
  facing it in the other side's innermost row with seeds is not empty, you take those seeds and
  sow them on together with your own.
- A side with no seeds left has lost. The same position three times is a draw.

These follow the rules recorded by Alex de Voogt for the Betsileo game on 6 × 6 pits, as given on
Mancala World; other write-ups differ on when a capture happens. The two-row boards use the same
rules on a smaller board.

## 1D

Blocks of colour travel down a line of 110 lights towards you. Press the button of the same colour
to shoot the nearest block away. Mixed colours need buttons pressed together: orange is red and
yellow, green is yellow and blue, purple is red and blue, white is all three. A shot of the wrong
colour adds a block. The round ends when a block reaches you, and your score is the number of
blocks that appeared. New colours arrive as the round goes on, and everything speeds up over the
first two minutes.

Settings has a Calm speed (the default, a little over half speed) and the Original speed, and the
buttons can sit along the bottom or be stacked on the left or right. On a keyboard, use the left,
down and right arrows (or A, S, D).

**Two together.** Settings can switch 1D to two players on one phone. One player takes red on the
left, the other takes yellow and blue on the right. Each press fires at once, and a press within a
fifth of a second of your partner's joins the same shot, so orange, purple and white need you both.
Two-player rounds keep their own best scores.

The game design and its timings come from DDlab's
[1D LED game](https://github.com/DDlabAU/1D_LED_GAME), a physical build with an LED strip and
arcade buttons. The code here is written from scratch for the browser.

## Hearth

A one-player town that keeps going while the app is closed (for up to eight hours at a time).

- Settlers cut wood and fish by themselves. The fire burns wood and everyone eats.
- If the wood runs out the fire goes out and work slows; if the food runs out, hungry settlers
  work slowly too. Nobody is lost.
- **Go fishing** to bring in far more food than the settlers manage alone: tap the water to throw
  the harpoon at a passing fish. Heavier fish feed more people, but each dock level only lands
  fish up to a certain weight.
- Wood and food pay for five buildings: the hearth, the woodcutters' camp, the fishing dock, the
  cabins and the storehouse. Other buildings can be at most two levels above the hearth.
- A list of goals gives rewards and something to aim for.

The town saves in the browser's storage. This is an original game; it has no ads or purchases.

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
When you change any file, also raise the cache name at the top of `sw.js` (for example `qttt-v16`
to `qttt-v17`) so installed copies drop their old files.

## Files

- `index.html`: the whole game (markup, styles and script)
- `sw.js`: offline support
- `manifest.webmanifest` and the `icon-*.png` files: the app's name and icons
- `fonts/`: Figtree and Jost, bundled with the app

## Credits

The fonts are Figtree and Jost, both under the SIL Open Font License 1.1. Their licenses are in
`fonts/LICENSE-figtree.txt` and `fonts/LICENSE-jost.txt`.

# The Lighthouse Keeper's Last Light

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/lolsjjj/makefun-point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/lolsjjj/makefun-point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point and click game for the make.fun bounty
[best-point-and-click-game-20261206-2000](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
("Make the best point and click game").

Storm night at Greyhook Point. Keeper Elias's lamp is dark, and a ship
is running blind toward the rocks. The player explores the keeper's
cottage — a painted scene with Elias himself, five clickable hotspots,
a dialogue line, and a satchel with two objects — and solves the night
in three steps from the story: unlock the desk drawer with the brass
key to find the spare lens, fit the lens to the oil lamp, then pour in
the oil and light the lamp. Elias remembers what the player has done:
his lines change after each step, and a wrong use gets a gentle refusal
instead of a dead end. Lighting the lamp wins the game.

## How it is built

- `game/` — the playable game as static files, no network requests:
  `index.html`, `styles.css`, and `src/` split by job — `art.js` draws
  the whole cottage as inline SVG, `dialogue.js` holds the keeper's
  lines and memory, `inventory.js` runs the satchel strip, `puzzle.js`
  is the three-step puzzle, `shots.js` opens later story moments for
  screenshots, and `main.js` wires clicks to story.
- `screenshots/` — four real renders of the game in Chromium, one per
  story moment: the opening, the drawer open, the lens fitted, the
  light won.
- `main.ts` (Node 22, standard library only) copies `game/` and
  `screenshots/` to `$MAKEFUN_OUTPUT_DIR` and writes `dossier.json`
  with `buildDossier` from `vendor/makefun-game.ts`.

Run it locally:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

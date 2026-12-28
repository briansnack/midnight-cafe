# Midnight Café (Cafeteria da Meia-Noite)

A cozy, slightly spooky 2D pixel art game. You are the only attendant of a café that opens after midnight. Strange customers sit down, order in icons, and you put each drink together before their patience runs out.

> **GIF goes here:** save a short capture as `docs/gameplay.gif` and replace this line with `![Gameplay](docs/gameplay.gif)`.

**Play it:** _itch.io link goes here_

The game is in Brazilian Portuguese and runs in any modern browser, with a mouse or on a phone held sideways.

## How to play

1. Read the order in the customer's speech bubble.
2. Click the ingredients to put them on the tray. Each order has one base and up to two extras, in any order.
3. Coffee takes 2 seconds: click the machine to start it, then click again to take the cup. You can brew ahead.
4. Click the customer to deliver. The faster you are, the bigger the tip.

A wrong order costs 25% of the customer's patience and empties the tray. A customer who runs out of patience costs one of your three lives. Reach the money goal before the 90 seconds end to unlock the next night.

| Customer | Quirk |
| --- | --- |
| Ghost | Regular patience and tips |
| Vampire | Little patience, double tips |
| Cat in a suit | Very patient, low tips |
| Alien | Its order disappears after 4 seconds |

## Running it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # development server
npm test         # game logic tests
npm run build    # type check and production build in dist/
npm run preview  # serve the production build
```

To publish on itch.io, zip the **contents** of `dist/` (with `index.html` at the root), upload it as an HTML game, and set the viewport to 960 x 540 with the fullscreen button and mobile landscape enabled.

## Technical decisions

**Game logic does not know about rendering.** Everything in `src/logic` is plain TypeScript with no Phaser import. A scene passes elapsed time and clicks to a `Night` object, then draws its state. That is why the rules can be tested in milliseconds, without a browser.

**Time is an input.** The logic has no `setTimeout` and never reads the clock: it only advances in `update(deltaMs)`. Pausing means not calling `update`, so no timer can keep running in the background. Losing focus, hiding the tab or turning the phone upright opens the pause menu.

**Customers are an explicit state machine.** The states are `entering`, `waiting`, `served`, `angry` and `leaving`. A table lists the allowed transitions, and any other one throws an error. Position and animation are derived from the state and the time spent in it.

**Balancing is data, checked by a simulated player.** Customers, recipes and nights live in `src/data`. `balance.test.ts` plays 100 seeded runs of a night with a bot that clicks at a fixed pace, and fails if a night becomes impossible at a comfortable pace or if the last one becomes trivial.

**Pixels stay square on phones.** The game renders at 320 x 180 and is scaled by a whole number of *physical* pixels. A phone whose browser leaves 340 CSS pixels of height could only fit 1x in whole CSS pixels; at 3 physical pixels per CSS pixel, 5 physical pixels per game pixel fit, which is 1.67x.

**Placeholders are code, and replaceable.** Sprites, font and sounds are generated at startup from a single 16-color palette, so the repository has no binary assets.

## Replacing the art

Drop a PNG in `src/assets/sprites` named after the sprite, and it replaces the placeholder. No code changes are needed.

| Sprites | Size |
| --- | --- |
| `ghost`, `vampire`, `cat`, `alien` | 32 x 32 |
| `coffee`, `tea`, `cocoa`, `milk`, `cinnamon`, `whipped`, `stardust` | 16 x 16 |
| `cafe` (background) | 320 x 180 |
| `counter` | 320 x 80 |

The interface sprites work the same way; their names and sizes are in `src/art/sprites.ts`.

## Project structure

```
src/
  data/     customers, recipes and nights: the numbers to balance
  logic/    game rules and their tests, no Phaser
  art/      palette, placeholder sprites and pixel font
  scenes/   Boot, Menu, Game, NightSummary, GameOver
  assets.ts sprite loading, with placeholders as fallback
  sounds.ts synthesized sounds
```

Built with [Phaser 4](https://phaser.io), TypeScript, Vite and Vitest.

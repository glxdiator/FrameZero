# Frame Zero

A 2D browser platformer where **time only moves when you do**. Stop, and every bullet and enemy freezes until your next step. Built with vanilla JavaScript and HTML5 Canvas, no libraries.

### [▶ Play it in your browser](https://glxdiator.github.io/FrameZero/)

You need a keyboard, so play it on a computer.

![Frame Zero gameplay: the world turns grey and freezes whenever the player stops](docs/gameplay.gif)

---

## Overview

**Frame Zero** is a single-page action game built around a central mechanic: **time only advances while you move**. Stand still to pause the action and plan your route - enemies, bullets, and hazards freeze until you act. Reach the green extraction zone to finish each level while dodging turrets and a chaser that hunts you down. Coins collected on the way buy new skins in the shop.

---

## Features

- **Time freeze** — Time stops when you don’t move. Plan each step, then move to let the world run again. The core twist that defines the gameplay.
- **Three tile-based levels** — Defined as text maps in `config.js`, so new ones are easy to add
- **Two enemy types** — Turrets that fire in a fixed direction and chasers that follow the player
- **Skin shop** — Spend in-game coins to unlock additional player skins
- **Audio** — Sound effects with a mute toggle
- **Two modes** — Normal, and Hardcore with faster enemies and bullets
- **Particle effects** — Visual feedback for impacts and actions
- **Responsive HUD** — Coin counter, mission brief, and post-game stats (time, coins collected)

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A local web server (recommended) or open `index.html` directly

### Running the Game

**Option 1 — Local server (recommended)**

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (npx)
npx serve
```

Then open `http://localhost:8000` (or the port shown) in your browser.

**Option 2 — Direct file**

Open `index.html` in your browser. Some features may be limited when not served over HTTP.

---

## Controls

| Action    | Keys                    |
|----------|-------------------------|
| Move     | **WASD** or **Arrow keys** |
| Jump     | **Space** or **Up arrow**  |
| Next level | **Enter** (after finishing a level) |
| Restart  | **R**    |
| Menu     | **M**    |

---

## Project Structure

```
FrameZero/
├── index.html          # Entry point and game UI
├── style.css           # Layout and styling
├── js/
│   ├── main.js         # Initialization and game loop
│   ├── game.js         # Core game logic
│   ├── config.js       # Physics, levels, shop items
│   ├── levels.js       # Level loading and parsing
│   ├── renderer.js     # Canvas drawing
│   ├── collision.js    # Collision detection
│   ├── input.js        # Keyboard input
│   ├── game-state.js   # Game state management
│   ├── particles.js    # Particle effects
│   ├── shop.js         # Shop and skin logic
│   ├── sound-system.js # Audio playback
│   ├── assets.js       # Asset loading
│   └── fz-namespace.js # Global namespace (FZ)
├── images/             # Sprites, backgrounds, logos
│   ├── bg/             # Level backgrounds
│   ├── logo/           # Title and branding
│   └── coin.png
└── sounds/             # Sound effects
```

---

## Technical Notes

- **Rendering:** HTML5 Canvas (800×440 game viewport)
- **Stack:** Vanilla JavaScript classes, wrapped in IIFEs under one `FZ` namespace; no build step
- **State:** Held in one shared `FZ.GameState` instance; level data and shop items are defined in `config.js`

---

## License

This project is provided as-is. Use and modify according to your needs.

# Frame Zero

A 2D browser-based platformer where **time freezes when you stand still**—plan your moves, then execute. Navigate levels, collect coins, and reach the extraction zone. Built with vanilla JavaScript and HTML5 Canvas.

---

## Overview

**Frame Zero** is a single-page action game built around a central mechanic: **time only advances while you move**. Stand still to pause the action and plan your route - enemies, bullets, and hazards freeze until you act. Progress through tile-based levels by collecting all coins and reaching the green extraction zone while avoiding obstacles and hostile fire. A skin shop lets you spend earned coins on new looks.

---

## Features

- **Time freeze** — Time stops when you don’t move. Plan each step, then move to let the world run again. The core twist that defines the gameplay.
- **Multiple levels** — Tile-based level design with increasing difficulty
- **Mission objective** — Collect all coins, then reach the green zone to complete each level
- **Skin shop** — Spend in-game coins to unlock additional player skins
- **Audio** — In-game sound effects and music with a mute toggle
- **Game modes** — Configurable difficulty (e.g. Normal mode)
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
| Restart  | **R** (after game over)    |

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
└── sounds/             # Sound effects and music
```

---

## Technical Notes

- **Rendering:** HTML5 Canvas (800×440 game viewport)
- **Stack:** Vanilla JavaScript (ES5-style modules via IIFEs), no build step required
- **State:** Centralized in `FZ.State`; level data and shop items defined in `config.js`

---

## License

This project is provided as-is. Use and modify according to your needs.

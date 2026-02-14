(function defineLevelManager(global) {
  const FZ = global.FZ;

  class LevelManager {
    constructor(config, state, sound, particles) {
      this.config = config;
      this.state = state;
      this.sound = sound;
      this.particles = particles;

      this.canvas = document.getElementById('gameCanvas');
      this.bgCanvas = document.createElement('canvas');
      this.bgCtx = this.bgCanvas.getContext('2d');
    }

    initLevel() {
      this.sound.stopAll();

      this.state.walls = [];
      this.state.enemies = [];
      this.state.bullets = [];
      this.state.levelCoins = [];
      this.particles.gameParticles = [];
      this.particles.particleTimer = 0;
      this.state.levelTime = 0;
      this.state.animTime = 0;

      this.bgCanvas.width = this.canvas.width;
      this.bgCanvas.height = this.canvas.height;
      this.bgCtx.clearRect(0, 0, this.bgCanvas.width, this.bgCanvas.height);

      if (this.state.currentLevelIndex >= this.config.levels.length) {
        this.state.currentLevelIndex = 0;
      }
      const currentMap = this.config.levels[this.state.currentLevelIndex];

      for (let row = 0; row < currentMap.length; row++) {
        const line = currentMap[row];
        for (let col = 0; col < line.length; col++) {
          const char = line[col];
          const x = col * this.config.TILE_SIZE;
          const y = row * this.config.TILE_SIZE;

          if (char === '#') {
            this.state.walls.push({ x, y, w: this.config.TILE_SIZE, h: this.config.TILE_SIZE });
            this.bgCtx.fillStyle = this.state.colors.wall;
            this.bgCtx.fillRect(x, y, this.config.TILE_SIZE, this.config.TILE_SIZE);
          } else if (char === '@') {
            this.state.player.x = x + 10;
            this.state.player.y = y + 10;
            this.state.player.vx = 0;
            this.state.player.vy = 0;
          } else if (char === 'C') {
            this.state.enemies.push({ type: 'chaser', x: x + 10, y: y + 10, w: 20, h: 20, vx: 0, vy: 0 });
          } else if (char === 'o') {
            this.state.levelCoins.push({ x: x + 15, y: y + 15, w: 10, h: 10 });
          } else if (char === 'G') {
            this.state.goal = { x, y, w: this.config.TILE_SIZE, h: this.config.TILE_SIZE };
            this.bgCtx.fillStyle = this.state.colors.goal;
            this.bgCtx.fillRect(x, y, this.config.TILE_SIZE, this.config.TILE_SIZE);
          } else if (['<', '>', '^', 'v'].includes(char)) {
            let dx = 0, dy = 0;
            if (char === '<') dx = -1;
            if (char === '>') dx = 1;
            if (char === '^') dy = -1;
            if (char === 'v') dy = 1;
            this.state.enemies.push({
              type: 'shooter',
              x: x + 10, y: y + 10, w: 20, h: 20,
              cooldown: 1.5, timer: 0,
              dirX: dx, dirY: dy
            });
          }
        }
      }

      this.state.maxCoinsInLevel = this.state.levelCoins.length;
      if (this.state.gameState !== 'START') {
        const uiLayer = document.getElementById('ui-layer');
        if (uiLayer) uiLayer.classList.add('hidden');
      }
      this.state.timeScale = 0;
    }
  }

  FZ.LevelManager = LevelManager;
})(window);
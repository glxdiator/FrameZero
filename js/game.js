(function defineGame(global) {
  const FZ = global.FZ;

  class Game {
    constructor(config, state, sound, assets, shop, particles, levelManager, renderer) {
      this.config = config;
      this.state = state;
      this.sound = sound;
      this.assets = assets;
      this.shop = shop;
      this.particles = particles;
      this.levelManager = levelManager;
      this.renderer = renderer;

      this.canvas = document.getElementById('gameCanvas');
    }

    moveEntityWithCollisions(entity, timeStep, isPlayer) {
      const checkAABB = FZ.checkAABB;
      if (isPlayer) entity.onGround = false;

      entity.x += entity.vx * timeStep;
      for (const wall of this.state.walls) {
        if (checkAABB(entity, wall)) {
          if (entity.vx > 0) entity.x = wall.x - entity.w;
          else if (entity.vx < 0) entity.x = wall.x + wall.w;
          if (!isPlayer) entity.vx = 0;
        }
      }

      entity.y += entity.vy * timeStep;
      for (const wall of this.state.walls) {
        if (checkAABB(entity, wall)) {
          if (entity.vy > 0) {
            entity.y = wall.y - entity.h;
            if (isPlayer) {
              entity.onGround = true;
              entity.vy = 0;
            }
          } else if (entity.vy < 0) {
            entity.y = wall.y + wall.h;
            if (isPlayer) entity.vy = 0;
          }
        }
      }
    }

    update(dt) {
      const checkAABB = FZ.checkAABB;

      if (this.state.gameState === 'START') {
        this.particles.updateMenuParticles(dt);
        this.assets.updateCityAnimation(dt);
        this.assets.updateLogoAnimation(dt);
        return;
      }

      this.state.animTime += dt;
      if (this.state.gameState !== 'PLAYING') return;

      const keys = this.state.keys;
      const isInputting = keys['a'] || keys['d'] || keys['arrowleft'] || keys['arrowright'] || keys[' '] || keys['arrowup'];
      const isMoving = Math.abs(this.state.player.vx) > 1 || Math.abs(this.state.player.vy) > 1;

      if (isInputting || isMoving) {
        this.state.timeScale = 1;
        this.state.levelTime += dt;
      } else {
        this.state.timeScale = 0;
      }

      if (keys['a'] || keys['arrowleft']) this.state.player.vx = -this.config.PLAYER_SPEED;
      else if (keys['d'] || keys['arrowright']) this.state.player.vx = this.config.PLAYER_SPEED;
      else this.state.player.vx = 0;

      if ((keys[' '] || keys['arrowup']) && this.state.player.onGround) {
        this.state.player.vy = this.config.JUMP_FORCE;
        this.state.player.onGround = false;
        this.sound.jump();
        this.particles.spawnParticles(this.state.player.x + 10, this.state.player.y + 20, '#555', 5, 50);
      }

      if (this.state.timeScale > 0 && isMoving) {
        this.particles.particleTimer += dt;
        if (this.particles.particleTimer > 0.05) {
          this.particles.gameParticles.push({
            x: this.state.player.x + Math.random() * 10,
            y: this.state.player.y + Math.random() * 10,
            vx: 0, vy: 0,
            life: 0.5,
            color: this.state.colors.player,
            size: 4
          });
          this.particles.particleTimer = 0;
        }
      }

      this.state.player.vy += this.config.GRAVITY * dt;
      this.moveEntityWithCollisions(this.state.player, dt, true);

      for (let i = this.state.levelCoins.length - 1; i >= 0; i--) {
        if (checkAABB(this.state.player, this.state.levelCoins[i])) {
          this.state.levelCoins.splice(i, 1);
          this.shop.totalCoins++;
          localStorage.setItem('sb_coins', this.shop.totalCoins);
          this.shop.updateCoinDisplay();
          this.renderer.triggerFlash('#ffff00', 0.05);
          this.sound.coin();
        }
      }

      if (checkAABB(this.state.player, this.state.goal)) {
        if (this.state.currentLevelIndex < this.config.levels.length - 1) this.renderer.endGame('LEVEL_COMPLETE');
        else this.renderer.endGame('WON');
      }

      this.particles.updateGameParticles(dt);

      if (this.state.timeScale > 0) {
        const hardMult = this.state.isHardMode ? 1.5 : 1.0;

        for (const enemy of this.state.enemies) {
          if (enemy.type === 'chaser') {
            const dx = this.state.player.x - enemy.x;
            const dy = this.state.player.y - enemy.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 0) {
              enemy.vx = (dx / dist) * this.state.currentEnemySpeed;
              enemy.vy = (dy / dist) * this.state.currentEnemySpeed;
              this.moveEntityWithCollisions(enemy, dt * this.state.timeScale, false);
            }
          } else if (enemy.type === 'shooter') {
            enemy.timer -= dt * this.state.timeScale * hardMult;
            if (enemy.timer <= 0) {
              this.sound.shoot();
              this.state.bullets.push({
                x: enemy.x + (enemy.w / 2) - 5,
                y: enemy.y + (enemy.h / 2) - 5,
                w: 10, h: 10,
                vx: enemy.dirX * this.config.BULLET_SPEED * hardMult,
                vy: enemy.dirY * this.config.BULLET_SPEED * hardMult
              });
              enemy.timer = enemy.cooldown;
            }
          }
          if (checkAABB(this.state.player, enemy)) this.renderer.endGame('LOST');
        }

        for (let i = this.state.bullets.length - 1; i >= 0; i--) {
          const b = this.state.bullets[i];
          b.x += b.vx * dt * this.state.timeScale;
          b.y += b.vy * dt * this.state.timeScale;

          if (checkAABB(this.state.player, b)) this.renderer.endGame('LOST');

          let hitWall = false;
          for (const w of this.state.walls) {
            if (checkAABB(b, w)) { hitWall = true; break; }
          }
          if (hitWall || b.x < -50 || b.x > this.canvas.width + 50 || b.y < -50 || b.y > this.canvas.height + 50) {
            this.state.bullets.splice(i, 1);
          }
        }
      }
    }

    gameLoop = (timestamp) => {
      let dt = (timestamp - this.state.lastTime) / 1000;
      if (dt > 0.05) dt = 0.05;
      this.state.lastTime = timestamp;

      this.update(dt);
      this.renderer.draw();
      requestAnimationFrame(this.gameLoop);
    };

    start() {
      this.particles.initMenuParticles();
      this.levelManager.initLevel();
      this.shop.updateCoinDisplay();
      requestAnimationFrame(this.gameLoop);
    }
  }

  FZ.Game = Game;
})(window);
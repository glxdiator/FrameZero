(function defineRenderer(global) {
  const FZ = global.FZ;

  class Renderer {
    constructor(config, state, assets, particles, levelManager, sound) {
      this.config = config;
      this.state = state;
      this.assets = assets;
      this.particles = particles;
      this.levelManager = levelManager;
      this.sound = sound;

      this.canvas = document.getElementById('gameCanvas');
      this.ctx = this.canvas.getContext('2d');

      this.uiLayer = document.getElementById('ui-layer');
      this.statusText = document.getElementById('status-text');
      this.subText = document.getElementById('sub-text');
      this.impactFlash = document.getElementById('impact-flash');
      this.gameContainer = document.getElementById('game-container');
    }

    triggerFlash(color, intensity = 3) {
      if (!this.impactFlash) return;
      this.impactFlash.style.backgroundColor = color;
      this.impactFlash.style.opacity = intensity;
      setTimeout(() => { this.impactFlash.style.opacity = 0; }, 100);
    }

    triggerShake(type) {
      if (!this.gameContainer) return;
      this.gameContainer.classList.remove('shake-soft', 'shake-hard');
      void this.gameContainer.offsetWidth;
      if (type === 'HARD') this.gameContainer.classList.add('shake-hard');
    }

    draw() {
      if (this.state.gameState === 'START') return;

      this.ctx.globalCompositeOperation = 'source-over';
      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = (this.state.timeScale > 0) ? this.state.colors.bgActive : this.state.colors.bgFrozen;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.drawImage(this.levelManager.bgCanvas, 0, 0);

      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = '#ffff00';
      const coinFloat = Math.sin(this.state.animTime * 5) * 3;
      for (const c of this.state.levelCoins) {
        this.ctx.drawImage(this.assets.coinImg, c.x - 5, c.y - 5 + coinFloat, 20, 20);
      }

      this.ctx.shadowBlur = 20;
      this.ctx.shadowColor = this.state.colors.enemy;
      this.ctx.fillStyle = this.state.colors.enemy;
      const pulse = 1 + Math.sin(this.state.animTime * 5) * 0.05;
      for (const e of this.state.enemies) {
        const w = e.w * pulse;
        const h = e.h * pulse;
        const x = e.x - (w - e.w) / 2;
        const y = e.y - (h - e.h) / 2;
        this.ctx.fillRect(x, y, w, h);
      }

      this.ctx.shadowBlur = 0;
      for (const e of this.state.enemies) {
        if (e.type === 'chaser') {
          this.ctx.fillStyle = '#300';
          this.ctx.fillRect(e.x + 5, e.y + 5, e.w - 10, e.h - 10);
        } else if (e.type === 'shooter') {
          this.ctx.fillStyle = '#200';
          this.ctx.beginPath();
          this.ctx.arc(e.x + e.w / 2, e.y + e.h / 2, e.w / 2 - 2, 0, Math.PI * 2);
          this.ctx.fill();
          const offsetX = e.dirX * 6;
          const offsetY = e.dirY * 6;
          this.ctx.fillStyle = '#ffaaaa';
          this.ctx.beginPath();
          this.ctx.arc(e.x + e.w / 2 + offsetX, e.y + e.h / 2 + offsetY, 5, 0, Math.PI * 2);
          this.ctx.fill();
        }
      }

      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = this.state.colors.enemy;
      this.ctx.fillStyle = '#fff';
      for (const b of this.state.bullets) {
        this.ctx.fillRect(b.x, b.y, b.w, b.h);
      }

      this.ctx.globalCompositeOperation = 'lighter';
      this.ctx.shadowBlur = 0;
      for (const p of this.particles.gameParticles) {
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.life;
        this.ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      this.ctx.globalAlpha = 1.0;
      this.ctx.globalCompositeOperation = 'source-over';

      let stretchX = 1 + (Math.abs(this.state.player.vx) / this.config.PLAYER_SPEED) * 0.2;
      let stretchY = 1;
      if (Math.abs(this.state.player.vx) > 10 && Math.abs(this.state.player.vy) < 50) {
        stretchY = 1 - (Math.abs(this.state.player.vx) / this.config.PLAYER_SPEED) * 0.1;
      } else if (Math.abs(this.state.player.vy) > 10) {
        stretchY = 1 + (Math.abs(this.state.player.vy) / 1000) * 0.2;
        stretchX = 1 - (Math.abs(this.state.player.vy) / 1000) * 0.1;
      }

      const drawW = this.state.player.w * stretchX;
      const drawH = this.state.player.h * stretchY;
      const drawX = this.state.player.x - (drawW - this.state.player.w) / 2;
      const drawY = this.state.player.y - (drawH - this.state.player.h) / 2;

      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = this.state.colors.player;
      this.ctx.fillStyle = this.state.colors.player;
      this.ctx.fillRect(drawX, drawY, drawW, drawH);
      this.ctx.shadowBlur = 0;
    }

    endGame(result) {
      this.state.gameState = result;
      if (this.uiLayer) this.uiLayer.classList.remove('hidden');

      const resCanvas = document.getElementById('result-canvas');
      const resCtx = resCanvas.getContext('2d');
      resCtx.clearRect(0, 0, resCanvas.width, resCanvas.height);
      resCtx.fillStyle = '#222';
      resCtx.fillRect(0, 0, resCanvas.width, resCanvas.height);

      resCtx.shadowBlur = 15;
      resCtx.shadowColor = this.state.colors.player;
      resCtx.fillStyle = this.state.colors.player;
      resCtx.fillRect(30, 30, 40, 40);
      resCtx.shadowBlur = 0;

      if (result === 'WON' || result === 'LEVEL_COMPLETE') {
        this.sound.win();
        if (this.statusText) {
          this.statusText.innerText = (result === 'WON') ? "MISSION COMPLETE" : "ESCAPE COMPLETE";
          this.statusText.style.color = this.state.colors.goal;
        }
        if (this.subText) {
          this.subText.innerHTML = (result === 'WON')
            ? "Press R to Play Again<br><span style='font-size: 0.7em'>Press M for Menu</span>"
            : "Press ENTER for Next Level<br><span style='font-size: 0.7em'>Press M for Menu</span>";
        }

        resCtx.fillStyle = '#ffd700';
        resCtx.shadowColor = '#ffd700';
        resCtx.shadowBlur = 10;
        const cx = 50;
        const cy = 20;
        resCtx.beginPath();
        resCtx.moveTo(cx - 15, cy);
        resCtx.lineTo(cx - 15, cy - 15);
        resCtx.lineTo(cx - 5, cy - 5);
        resCtx.lineTo(cx, cy - 20);
        resCtx.lineTo(cx + 5, cy - 5);
        resCtx.lineTo(cx + 15, cy - 15);
        resCtx.lineTo(cx + 15, cy);
        resCtx.closePath();
        resCtx.fill();
        resCtx.shadowBlur = 0;
      } else {
        this.sound.die();
        if (this.statusText) {
          this.statusText.innerText = "MISSION FAILED";
          this.statusText.style.color = this.state.colors.enemy;
        }
        if (this.subText) {
          this.subText.innerHTML = "Press R to Restart<br><span style='font-size: 0.7em'>Press M for Menu</span>";
        }
        this.triggerShake('HARD');
        this.triggerFlash('#ff0000', 0.3);
      }

      const coinsCollected = this.state.maxCoinsInLevel - this.state.levelCoins.length;
      document.getElementById('stat-time').innerText = this.state.levelTime.toFixed(2) + "s";
      document.getElementById('stat-coins').innerText = `${coinsCollected} / ${this.state.maxCoinsInLevel}`;
    }
  }

  FZ.Renderer = Renderer;
})(window);

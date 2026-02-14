(function defineParticles(global) {
  const FZ = global.FZ;

  class Particles {
    constructor() {
      this.gameParticles = [];
      this.particleTimer = 0;
      this.menuParticles = [];

      this.menuCanvas = document.getElementById('menu-bg');
      this.menuCtx = this.menuCanvas ? this.menuCanvas.getContext('2d') : null;
      this.startScreen = document.getElementById('start-screen');
    }

    spawnParticles(x, y, color, count, speed) {
      for (let i = 0; i < count; i++) {
        this.gameParticles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          life: 1.0,
          color,
          size: Math.random() * 3 + 2
        });
      }
    }

    initMenuParticles() {
      if (!this.menuCanvas || !this.startScreen) return;
      this.menuCanvas.width = this.startScreen.offsetWidth;
      this.menuCanvas.height = this.startScreen.offsetHeight;
      this.menuParticles = [];

      const count = 60;
      for (let i = 0; i < count; i++) {
        this.menuParticles.push({
          x: Math.random() * this.menuCanvas.width,
          y: Math.random() * this.menuCanvas.height,
          vx: (Math.random() - 0.5) * 40,
          vy: (Math.random() - 0.5) * 40,
          size: Math.random() * 3 + 1,
          alpha: Math.random() * 0.5 + 0.1
        });
      }
    }

    updateMenuParticles(dt) {
      if (!this.menuCtx || !this.menuCanvas) return;
      this.menuCtx.clearRect(0, 0, this.menuCanvas.width, this.menuCanvas.height);
      this.menuCtx.fillStyle = '#ff003c';

      for (const p of this.menuParticles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < 0) p.x = this.menuCanvas.width;
        if (p.x > this.menuCanvas.width) p.x = 0;
        if (p.y < 0) p.y = this.menuCanvas.height;
        if (p.y > this.menuCanvas.height) p.y = 0;

        this.menuCtx.globalAlpha = p.alpha;
        this.menuCtx.beginPath();
        this.menuCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.menuCtx.fill();
      }
      this.menuCtx.globalAlpha = 1.0;
    }

    updateGameParticles(dt) {
      for (let i = this.gameParticles.length - 1; i >= 0; i--) {
        const p = this.gameParticles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 2;
        if (p.life <= 0) this.gameParticles.splice(i, 1);
      }
    }
  }

  FZ.Particles = Particles;
})(window);
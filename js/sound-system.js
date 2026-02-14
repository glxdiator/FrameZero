(function defineSoundSystem(global) {
  const FZ = global.FZ;

  class SoundSystem {
    constructor() {
      this.ctx = null;
      this.isMuted = false;
      this.activeSounds = [];
      this.files = {
        shoot: new Audio('sounds/shoot.mp3'),
        die: new Audio('sounds/gameOver.mp3'),
        win: new Audio('sounds/won.mp3')
      };
    }

    init() {
      if (!this.ctx) {
        this.ctx = new (global.AudioContext || global.webkitAudioContext)();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      if (this.files.shoot) this.files.shoot.volume = 0.4;
      if (this.files.die) this.files.die.volume = 0.6;
      if (this.files.win) this.files.win.volume = 0.5;
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.isMuted) this.stopAll();
      return this.isMuted ? "AUDIO: OFF" : "AUDIO: ON";
    }

    stopAll() {
      this.activeSounds.forEach(s => {
        s.pause();
        s.currentTime = 0;
      });
      this.activeSounds = [];

      if (this.ctx) {
        this.ctx.suspend().then(() => this.ctx.resume());
      }
    }

    playFile(name) {
      if (this.isMuted || !this.files[name]) return;

      const sfx = this.files[name].cloneNode(true);
      sfx.volume = this.files[name].volume || 0.3;
      this.activeSounds.push(sfx);

      const playPromise = sfx.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }

      sfx.onended = () => {
        const index = this.activeSounds.indexOf(sfx);
        if (index > -1) this.activeSounds.splice(index, 1);
      };
    }

    playTone(freq, type, duration, vol = 0.1) {
      if (this.isMuted || !this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    }

    shoot() { this.playFile('shoot'); }
    die() { this.playFile('die'); }
    win() { this.playFile('win'); }

    jump() {
      if (this.isMuted || !this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(300, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    }

    coin() {
      this.playTone(1200, 'sine', 0.1, 0.1);
      setTimeout(() => this.playTone(1800, 'square', 0.1, 0.05), 50);
    }

    gameStart() {
      this.playTone(523.25, 'sine', 0.1, 0.1);
      setTimeout(() => this.playTone(659.25, 'sine', 0.4, 0.1), 80);
    }

    uiClick() {
      this.playTone(400, 'sine', 0.05, 0.1);
    }
  }

  FZ.SoundSystem = SoundSystem;
})(window);

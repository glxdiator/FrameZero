(function defineInput(global) {
  const FZ = global.FZ;

  class InputHandler {
    constructor(config, state, sound, shop, levelManager, renderer) {
      this.config = config;
      this.state = state;
      this.sound = sound;
      this.shop = shop;
      this.levelManager = levelManager;
      this.renderer = renderer;

      this.btnMute = document.getElementById('btn-mute');
      this.btnRules = document.getElementById('btn-rules');
      this.rulesOverlay = document.getElementById('rules-overlay');
      this.btnRulesClose = document.getElementById('btn-rules-close');
      this.mainMenu = document.getElementById('main-menu');

      this.btnPlay = document.getElementById('btn-play');
      this.btnShop = document.getElementById('btn-shop');
      this.btnSettings = document.getElementById('btn-settings');
      this.btnNew = document.getElementById('btn-new');
      this.btnBack = document.getElementById('btn-back');

      this.startScreen = document.getElementById('start-screen');
      this.uiLayer = document.getElementById('ui-layer');
      this.gameTitle = document.getElementById('game-title');
    }

    updateMenuButtons() {
      if (!this.btnPlay || !this.btnNew) return;
      if (this.state.currentLevelIndex > 0) {
        this.btnPlay.innerText = "CONTINUE ESCAPE";
        this.btnNew.classList.remove('hidden');
      } else {
        this.btnPlay.innerText = "START YOUR ESCAPE";
        this.btnNew.classList.add('hidden');
      }
    }

    bind() {
      if (this.btnMute) {
        this.btnMute.addEventListener('click', () => {
          this.sound.init();
          this.btnMute.innerText = this.sound.toggleMute();
          this.btnMute.blur();
        });
      }

      if (this.btnPlay) {
        this.btnPlay.addEventListener('click', () => {
          this.sound.init();
          this.sound.gameStart();
          if (this.startScreen) this.startScreen.classList.add('hidden');
          this.levelManager.initLevel();
          this.state.gameState = 'PLAYING';
        });
      }

      if (this.btnNew) {
        this.btnNew.addEventListener('click', () => {
          this.sound.uiClick();
          if (this.startScreen) this.startScreen.classList.add('hidden');
          this.state.currentLevelIndex = 0;
          this.levelManager.initLevel();
          this.state.gameState = 'PLAYING';
        });
      }

      if (this.btnShop) this.btnShop.addEventListener('click', () => this.shop.openShop());
      if (this.btnBack) this.btnBack.addEventListener('click', () => this.shop.closeShop());

      if (this.btnSettings) {
        this.btnSettings.addEventListener('click', () => {
          this.sound.uiClick();
          this.state.isHardMode = !this.state.isHardMode;
          if (this.state.isHardMode) {
            this.state.currentEnemySpeed = 200;
            this.btnSettings.innerText = "MODE: HARDCORE";
            this.btnSettings.classList.add('hard-active');
          } else {
            this.state.currentEnemySpeed = 100;
            this.btnSettings.innerText = "MODE: NORMAL";
            this.btnSettings.classList.remove('hard-active');
          }
        });
      }

      if (this.btnRules) {
        this.btnRules.addEventListener('click', () => {
          this.sound.uiClick();
          if (this.mainMenu) this.mainMenu.classList.add('hidden');
          if (this.gameTitle) this.gameTitle.classList.add('hidden');
          if (this.rulesOverlay) this.rulesOverlay.classList.remove('hidden');
        });
      }

      if (this.btnRulesClose) {
        this.btnRulesClose.addEventListener('click', () => {
          this.sound.uiClick();
          if (this.rulesOverlay) this.rulesOverlay.classList.add('hidden');
          if (this.gameTitle) this.gameTitle.classList.remove('hidden');
          if (this.mainMenu) this.mainMenu.classList.remove('hidden');
        });
      }

      global.addEventListener('keydown', (e) => {
        this.state.keys[e.key.toLowerCase()] = true;

        if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(e.key)) {
          e.preventDefault();
        }

        if (e.key === 'Enter' && this.state.gameState === 'LEVEL_COMPLETE') {
          this.state.currentLevelIndex++;
          this.levelManager.initLevel();
          this.state.gameState = 'PLAYING';
          if (this.uiLayer) this.uiLayer.classList.add('hidden');
        }

        if (e.key.toLowerCase() === 'r' && this.state.gameState !== 'START') {
          this.levelManager.initLevel();
          this.state.gameState = 'PLAYING';
          if (this.uiLayer) this.uiLayer.classList.add('hidden');
        }

        if (e.key.toLowerCase() === 'm' && this.state.gameState !== 'START') {
          this.state.gameState = 'START';
          if (this.startScreen) this.startScreen.classList.remove('hidden');
          if (this.uiLayer) this.uiLayer.classList.add('hidden');
          this.updateMenuButtons();
        }
      });

      global.addEventListener('keyup', (e) => {
        this.state.keys[e.key.toLowerCase()] = false;
      });
    }
  }

  FZ.InputHandler = InputHandler;
})(window);
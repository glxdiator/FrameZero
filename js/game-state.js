(function defineGameState(global) {
  const FZ = global.FZ;

  class GameState {
    constructor(shopItems, initialSkinId) {
      const skin = shopItems.find(s => s.id === initialSkinId) || shopItems[0];

      this.colors = {
        player: skin ? skin.color : '#00d2ff',
        wall: '#000000',
        enemy: '#ff4444',
        goal: '#00ff88',
        bgFrozen: '#2c2c2c',
        bgActive: '#312431'
      };

      this.gameState = 'START';
      this.timeScale = 0;
      this.lastTime = 0;
      this.keys = {};
      this.levelTime = 0;
      this.animTime = 0;

      this.maxCoinsInLevel = 0;
      this.currentLevelIndex = 0;
      this.levelCoins = [];

      this.player = { x: 50, y: 350, w: 20, h: 20, vx: 0, vy: 0, onGround: false };
      this.walls = [];
      this.enemies = [];
      this.bullets = [];
      this.goal = { x: 0, y: 0, w: 0, h: 0 };

      this.isHardMode = false;
      this.currentEnemySpeed = 100;
    }
  }

  FZ.GameState = GameState;
})(window);
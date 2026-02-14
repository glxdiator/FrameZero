(function defineShop(global) {
  const FZ = global.FZ;

  class Shop {
    constructor(config, state, sound) {
      this.config = config;
      this.state = state;
      this.sound = sound;

      this.totalCoins = parseInt(localStorage.getItem('sb_coins')) || 0;
      this.unlockedSkins = JSON.parse(localStorage.getItem('sb_unlocked')) || ['cyan'];
      this.currentSkinId = localStorage.getItem('sb_skin') || 'cyan';

      const skin = this.config.shopItems.find(s => s.id === this.currentSkinId);
      if (skin) this.state.colors.player = skin.color;

      this.coinDisplay = document.getElementById('coin-display');
      this.mainMenu = document.getElementById('main-menu');
      this.shopScreen = document.getElementById('shop-screen');
      this.shopGrid = document.getElementById('shop-grid');
      this.shopBalance = document.getElementById('shop-balance');
      this.gameTitle = document.getElementById('game-title');
    }

    updateCoinDisplay() {
      if (this.coinDisplay) this.coinDisplay.innerText = `COINS: ${this.totalCoins}`;
    }

    openShop() {
      this.sound.uiClick();
      if (this.mainMenu) this.mainMenu.classList.add('hidden');
      if (this.gameTitle) this.gameTitle.classList.add('hidden');
      if (this.shopScreen) this.shopScreen.classList.remove('hidden');
      this.renderShop();
    }

    closeShop() {
      this.sound.uiClick();
      if (this.shopScreen) this.shopScreen.classList.add('hidden');
      if (this.gameTitle) this.gameTitle.classList.remove('hidden');
      if (this.mainMenu) this.mainMenu.classList.remove('hidden');
    }

    renderShop() {
      if (!this.shopGrid || !this.shopBalance) return;
      this.shopGrid.innerHTML = '';
      this.shopBalance.innerText = `BALANCE: ${this.totalCoins}`;

      this.config.shopItems.forEach(item => {
        const isUnlocked = this.unlockedSkins.includes(item.id);
        const isEquipped = this.currentSkinId === item.id;
        const canAfford = this.totalCoins >= item.price;

        const card = document.createElement('div');
        card.className = `skin-card ${isEquipped ? 'selected' : ''}`;

        const preview = document.createElement('div');
        preview.className = 'skin-preview';
        preview.style.color = item.color;
        preview.style.backgroundColor = item.color;
        card.appendChild(preview);

        const name = document.createElement('div');
        name.className = 'skin-name';
        name.innerText = item.name;
        card.appendChild(name);

        const btn = document.createElement('button');
        btn.className = 'shop-btn';

        if (isEquipped) {
          btn.innerText = 'EQUIPPED';
          btn.classList.add('equipped');
        } else if (isUnlocked) {
          btn.innerText = 'SELECT';
          btn.classList.add('select');
          btn.onclick = () => { this.sound.uiClick(); this.equipSkin(item.id); };
        } else {
          btn.innerText = `${item.price} COINS`;
          if (canAfford) {
            btn.classList.add('buy');
            btn.onclick = () => { this.sound.coin(); this.buySkin(item.id); };
          } else {
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
          }
        }

        card.appendChild(btn);
        this.shopGrid.appendChild(card);
      });
    }

    buySkin(id) {
      const item = this.config.shopItems.find(s => s.id === id);
      if (!item) return;
      if (this.totalCoins >= item.price) {
        this.totalCoins -= item.price;
        localStorage.setItem('sb_coins', this.totalCoins);
        this.updateCoinDisplay();
        this.unlockedSkins.push(id);
        localStorage.setItem('sb_unlocked', JSON.stringify(this.unlockedSkins));
        this.equipSkin(id);
      }
    }

    equipSkin(id) {
      const item = this.config.shopItems.find(s => s.id === id);
      if (!item) return;
      this.currentSkinId = id;
      localStorage.setItem('sb_skin', this.currentSkinId);
      this.state.colors.player = item.color;
      this.renderShop();
    }
  }

  FZ.Shop = Shop;
})(window);

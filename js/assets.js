(function defineAssets(global) {
  const FZ = global.FZ;

  class Assets {
    constructor(config) {
      this.config = config;

      this.coinImg = new Image();
      this.coinImg.src = 'images/coin.png';

      this.cityImgElement = document.getElementById('city-bg');
      this.titleImgElement = document.getElementById('game-title');

      this.cityFrameIndex = 0;
      this.cityFrameTimer = 0;

      this.logoFrameIndex = 0;
      this.logoTimer = 0;

      this.config.cityFrames.forEach(src => {
        const img = new Image();
        img.src = src;
      });
      this.config.logoFrames.forEach(src => {
        const img = new Image();
        img.src = src;
      });
    }

    updateCityAnimation(dt) {
      this.cityFrameTimer += dt;
      if (this.cityFrameTimer >= this.config.FRAME_DURATION) {
        this.cityFrameTimer = 0;
        this.cityFrameIndex++;
        if (this.cityFrameIndex >= this.config.cityFrames.length) {
          this.cityFrameIndex = 0;
        }
        if (this.cityImgElement) {
          this.cityImgElement.src = this.config.cityFrames[this.cityFrameIndex];
        }
      }
    }

    updateLogoAnimation(dt) {
      this.logoTimer += dt;
      if (this.logoTimer >= this.config.LOGO_SPEED) {
        this.logoTimer = 0;
        this.logoFrameIndex++;
        if (this.logoFrameIndex >= this.config.logoFrames.length) {
          this.logoFrameIndex = 0;
        }
        if (this.titleImgElement) {
          this.titleImgElement.src = this.config.logoFrames[this.logoFrameIndex];
        }
      }
    }
  }

  FZ.Assets = Assets;
})(window);
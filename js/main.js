(function boot(global) {
  const FZ = global.FZ;
  const config = FZ.Config;

  const sound = new FZ.SoundSystem();
  const tempSkinId = localStorage.getItem('sb_skin') || 'cyan';
  const state = new FZ.GameState(config.shopItems, tempSkinId);
  const assets = new FZ.Assets(config);
  const particles = new FZ.Particles();
  const shop = new FZ.Shop(config, state, sound);
  const levelManager = new FZ.LevelManager(config, state, sound, particles);
  const renderer = new FZ.Renderer(config, state, assets, particles, levelManager, sound);
  const input = new FZ.InputHandler(config, state, sound, shop, levelManager, renderer);
  const game = new FZ.Game(config, state, sound, assets, shop, particles, levelManager, renderer);

  input.updateMenuButtons();
  input.bind();
  game.start();
})(window);
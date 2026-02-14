(function defineConfig(global) {
  const FZ = global.FZ;

  FZ.Config = {
    GRAVITY: 1200,
    PLAYER_SPEED: 300,
    JUMP_FORCE: -570,
    BULLET_SPEED: 400,
    TILE_SIZE: 40,
    FRAME_DURATION: 0.15,
    LOGO_SPEED: 0.2,

    shopItems: [
      { id: 'cyan', name: 'CYAN', color: '#00d2ff', price: 0 },
      { id: 'magenta', name: 'MAGENTA', color: '#ff00ff', price: 50 },
      { id: 'yellow', name: 'YELLOW', color: '#ffff00', price: 100 },
      { id: 'white', name: 'WHITE', color: '#ffffff', price: 200 },
      { id: 'lime', name: 'TOXIC', color: '#39ff14', price: 350 },
      { id: 'crimson', name: 'CRIMSON', color: '#ff003c', price: 500 }
    ],

    levels: [
      [
        "####################",
        "#                  #",
        "#    v    v    v   #",
        "#                  #",
        "#oo    o    o      #",
        "#####  ##  ####    #",
        "#       C          #",
        "#      ###        o#",
        "#   @       ###  v##",
        "#  ###       #    G#",
        "####################"
      ],
      [
        "####################",
        "#G  o   <     <   o#",
        "#####              #",
        "#       o    o     #",
        "#  ###    ##    ####",
        "#> C      ##      <#",
        "#        ####      #",
        "#   o     ##     o #",
        "#  ####        #####",
        "#@        o        #",
        "####################"
      ],
      [
        "####################",
        "#@      v   v      #",
        "###                #",
        "#o      C         G#",
        "#   #########  v ###",
        "#       v          #",
        "#  o         o   o #",
        "# ###   ##  ###    #",
        "#       C          #",
        "#o      ^         o#",
        "####################"
      ]
    ],

    cityFrames: [
      'images/bg/blackcity1.png',
      'images/bg/blackcity2.png',
      'images/bg/blackcity3.png',
      'images/bg/blackcity3.0.png',
      'images/bg/blackcity4.png',
      'images/bg/blackcity5.png',
      'images/bg/blackcity6.png',
      'images/bg/blackcity6.0.png',
      'images/bg/blackcity7.png',
      'images/bg/blackcity8.png',
      'images/bg/blackcity9.png'
    ],

    logoFrames: [
      'images/logo/logo1.png',
      'images/logo/logo2.png',
      'images/logo/logo3.png',
      'images/logo/logo1.png',
      'images/logo/logo1.png',
      'images/logo/logo1.png',
      'images/logo/logo1.png',
      'images/logo/logo1.png',
      'images/logo/logo4.png',
      'images/logo/logo5.png',
      'images/logo/logo6.png'
    ]
  };
})(window);
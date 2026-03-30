console.log("[dom.js] Module loaded");

export const dom = {
  // Hero Team
  heroHpBar: document.getElementById("hero-hp-bar"),
  heroHpText: document.getElementById("hero-hp-text"),
  heroRageBar: document.getElementById("hero-rage-bar"),
  heroRageText: document.getElementById("hero-rage-text"),
  heroPlayers: document.getElementById("hero-players"),
  heroSprites: document.getElementById("hero-sprites"),

  // Boss Team
  bossHpBar: document.getElementById("boss-hp-bar"),
  bossHpText: document.getElementById("boss-hp-text"),
  bossHpLabel: document.getElementById("boss-hp-label"),
  bossRageBar: document.getElementById("boss-rage-bar"),
  bossRageText: document.getElementById("boss-rage-text"),
  bossPlayers: document.getElementById("boss-players"),
  bossSprites: document.getElementById("boss-sprites"),

  // Global UI
  roundInd: document.getElementById("round-indicator"),
  phaseBan: document.getElementById("phase-banner"),
  phaseText: document.getElementById("phase-text"),
  phaseSub: document.getElementById("phase-sub"),
  effects: document.getElementById("effects-layer"),
  flash: document.getElementById("screen-flash"),
  skillAlt: document.getElementById("skill-alert"),
  skillText: document.getElementById("skill-alert-text"),
  chatBox: document.getElementById("chat-box"),
  chatMsgs: document.getElementById("chat-messages"),
  lbList: document.getElementById("lb-list"),
  pCount: document.getElementById("player-count"),
  totalDmg: document.getElementById("total-dmg-text"),
  shakeContainer: document.getElementById("screen-shake-container"),
  timer: document.getElementById("timer-display"),
  gameContainer: document.getElementById("game-layout"), // Updated to match the new unified layout ID
  soundToggle: document.getElementById("sound-toggle")
};

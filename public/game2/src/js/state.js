export const GAME = {
  ROUND_DURATION: 60,
  currentSet: 1,
  currentWave: 0,
  phase: "BATTLE",
  timer: 60,
  scale: 1,
  players: {}, // indexed by userId
  totalDamage: 0,

  WAVES: [
    {
      boss: "RIMURU",
      hero: "VEGA",
      hp: 3000,
      reward: "Next Round!"
    },
    {
      boss: "DEMON LORD",
      hero: "SHUNA",
      hp: 5000,
      reward: "Boss Level Up!"
    },
    {
      boss: "MA VUONG",
      hero: "BENIMARU",
      hp: 10000,
      reward: "Powerful Foe!"
    },
    {
      boss: "VOID WRAITH",
      hero: "SOUEI",
      hp: 15000,
      reward: "Almost There!"
    },
    {
      boss: "DRAGON KING",
      hero: "MILIM",
      hp: 30000,
      reward: "Final Victory!"
    }
  ],

  heroTeam: {
    hp: 3000,
    maxHp: 3000,
    rage: 0,
    maxRage: 100,
    players: [],
    leader: "RIMURU"
  },

  bossTeam: {
    hp: 3000,
    maxHp: 3000,
    rage: 0,
    maxRage: 100,
    players: [],
    leader: "VEGA"
  },

  // THRESHOLDS
  THRESHOLDS: {
    FOCUS: 5,   // users
    BARRIER: 8, // users
    DRAIN: 6,   // users
    ULTIMATE: 3 // users
  },

  // COMMAND COSTS & EFFECTS
  COMMANDS: {
    // Hero
    attack: { mana: 0, rage: 5, damage: [50, 100], type: "hero" },
    slash: { mana: 0, rage: 10, damage: [120, 180], type: "hero" },
    focus: { mana: 0, rage: 15, damage_mult: 3, type: "hero" },
    guard: { mana: 0, reduce: 0.4, type: "hero" },
    heal: { mana: 0, value: 300, type: "hero" },
    barrier: { mana: 0, block: true, type: "hero" },

    // Boss
    strike: { mana: 0, rage: 5, damage: [50, 100], type: "boss" },
    crush: { mana: 0, rage: 5, damage: [60, 110], type: "boss" },
    devour: { mana: 0, drain_hp: 20, damage: [40, 90], type: "boss" },
    corrupt: { mana: 0, debuff: "heal_50", duration: 8000, damage: [30, 70], type: "boss" },
    shield: { mana: 0, reduce: 0.4, type: "boss" },
    summon: { mana: 0, block: 1, type: "boss" },
    drain: { mana: 0, damage: [20, 50], type: "boss" }
  },

  commandBuffer: [], // { cmd, userId, team, timestamp }
  activeDebuffs: []
};

export const ROLE_MULTS = {
  WARRIOR: { attack: 1.5, crit: 1.0, heal: 1.0 },
  HEALER: { attack: 1.0, crit: 1.0, heal: 2.0 },
  MAGE: { attack: 1.0, crit: 2.5, heal: 0.8 },
  TANK: { attack: 1.0, crit: 1.0, heal: 1.0, shield: true }
};

export const BASE_DMG = {
  attack: () => 50 + Math.random() * 100,
  crit: () => 200 + Math.random() * 300,
  heal: () => 200
};

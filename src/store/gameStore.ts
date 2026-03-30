import { create } from 'zustand';
import { audioManager } from '../utils/audioManager';

export type BossType = 'sphere' | 'box' | 'octahedron' | 'torusKnot' | 'torus';

interface GameState {
  // Boss
  bossHp: number;
  bossMaxHp: number;
  bossName: string;
  bossType: BossType;
  bossEnraged: boolean;
  
  // Team
  teamHp: number;
  teamMaxHp: number;
  comboMultiplier: number;
  
  // Game Info
  wave: number;
  timeLeft: number;
  isRunning: boolean;
  gameStatus: 'IDLE' | 'PLAYING' | 'VICTORY' | 'DEFEAT';
  isShaking: boolean;

  // Actions
  attackBoss: (amount: number, isSkill?: boolean) => void;
  damageTeam: (amount: number) => void;
  healTeam: (amount: number) => void;
  healBoss: (amount: number) => void;
  reviveTeam: () => void;
  setEnraged: (status: boolean) => void;
  setTimeLeft: (time: number) => void;
  startGame: () => void;
  endGame: (status: 'VICTORY' | 'DEFEAT') => void;
  nextWave: () => void;
  triggerShake: () => void;
}

export const BOSSES = [
  { name: 'MA VƯƠNG', maxHP: 10000, color: '#ff2244', type: 'sphere', scale: 1.0, rotSpeed: 0.3 },
  { name: 'RỒNG CỔ ĐẠI', maxHP: 18000, color: '#44ff44', type: 'octahedron', scale: 1.2, rotSpeed: 0.5 },
  { name: 'CHÚA TỂ BÓNG TỐI', maxHP: 14000, color: '#8844ff', type: 'torusKnot', scale: 0.8, rotSpeed: 0.4 },
  { name: 'KHỔNG LỒ CÔNG NGHỆ', maxHP: 20000, color: '#00aaff', type: 'box', scale: 1.3, rotSpeed: 0.2 },
  { name: 'NỮ HOÀNG BĂNG', maxHP: 16000, color: '#44ccff', type: 'octahedron', scale: 1.1, rotSpeed: 0.8 },
  { name: 'BÁNH RĂNG VĨNH CỬU', maxHP: 22000, color: '#ff9900', type: 'torus', scale: 1.2, rotSpeed: 0.6 },
];

export const useGameStore = create<GameState>((set, get) => ({
  bossHp: 10000,
  bossMaxHp: 10000,
  bossName: 'MA VƯƠNG',
  bossType: 'sphere',
  bossEnraged: false,
  
  teamHp: 5000,
  teamMaxHp: 5000,
  comboMultiplier: 1,

  wave: 1,
  timeLeft: 60,
  isRunning: false,
  gameStatus: 'IDLE',
  isShaking: false,

  attackBoss: (amount: number, isSkill = false) => {
    set((state) => {
      if (state.gameStatus !== 'PLAYING') return state;
      
      const finalDamage = isSkill ? amount : amount * state.comboMultiplier;
      const newHp = Math.max(0, state.bossHp - finalDamage);
      
      const enraged = newHp > 0 && newHp <= state.bossMaxHp * 0.3;

      if (newHp === 0 && state.bossHp > 0) {
        setTimeout(() => get().endGame('VICTORY'), 1000);
      }
      
      get().triggerShake();

      return { 
        bossHp: newHp, 
        bossEnraged: state.bossEnraged || enraged,
        comboMultiplier: isSkill ? state.comboMultiplier : Math.min(5, state.comboMultiplier + 0.1)
      };
    });
  },

  damageTeam: (amount: number) => {
    set((state) => {
      if (state.gameStatus !== 'PLAYING') return state;
      const newHp = Math.max(0, state.teamHp - amount);
      if (newHp === 0 && state.teamHp > 0) {
        audioManager.play('defeat');
        setTimeout(() => get().endGame('DEFEAT'), 1000);
      } else {
        audioManager.play('boss_attack');
      }
      get().triggerShake();
      return { teamHp: newHp, comboMultiplier: 1 };
    });
  },

  healTeam: (amount: number) => set((state) => ({
    teamHp: Math.min(state.teamMaxHp, state.teamHp + amount)
  })),

  healBoss: (amount: number) => set((state) => ({
    bossHp: Math.min(state.bossMaxHp, state.bossHp + amount)
  })),

  reviveTeam: () => {
    set((state) => ({
      teamHp: state.teamMaxHp,
      gameStatus: 'PLAYING'
    }));
  },

  setEnraged: (status: boolean) => set({ bossEnraged: status }),
  
  setTimeLeft: (time: number) => {
    set((state) => {
      if (time <= 0 && state.gameStatus === 'PLAYING') {
        audioManager.play('defeat');
        setTimeout(() => get().endGame('DEFEAT'), 500);
        return { timeLeft: 0 };
      }
      return { timeLeft: time };
    });
  },

  startGame: () => set({ gameStatus: 'PLAYING', isRunning: true, wave: 1, bossHp: 10000, teamHp: 5000, timeLeft: 60 }),
  
  endGame: (status) => {
    set({ gameStatus: status, isRunning: false });
    if (status === 'VICTORY') {
      audioManager.play('victory');
    }
  },
  
  nextWave: () => set((state) => {
    const nextWaveNum = state.wave + 1;
    const nextIdx = (nextWaveNum - 1) % BOSSES.length;
    const boss = BOSSES[nextIdx];
    // Scale HP: base HP * (1 + wave * 0.2)
    const scaledHP = Math.floor(boss.maxHP * (1 + nextWaveNum * 0.1));
    
    return {
      wave: nextWaveNum,
      bossName: boss.name,
      bossHp: scaledHP,
      bossMaxHp: scaledHP,
      bossEnraged: false,
      teamHp: state.teamMaxHp,
      gameStatus: 'PLAYING',
      isRunning: true,
      timeLeft: Math.max(30, 60 - nextWaveNum * 2) // Less time in later waves
    };
  }),

  triggerShake: () => {
    set({ isShaking: true });
    setTimeout(() => set({ isShaking: false }), 500);
  }
}));

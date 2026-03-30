import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { motion } from 'framer-motion';

export const TopBar: React.FC = () => {
  const { bossName, bossHp, bossMaxHp, wave, timeLeft, bossEnraged, gameStatus } = useGameStore();

  const hpPercent = Math.max(0, (bossHp / bossMaxHp) * 100);
  const isUrgent = timeLeft <= 15 && gameStatus === 'PLAYING';

  return (
    <div className="top-hud col-span-full glass-panel px-6 py-3 flex items-center gap-6 z-50 pl-20 transition-all duration-500">
      <div className="hud-logo font-orbitron text-xl font-black tracking-[4px] bg-logo-gradient whitespace-nowrap drop-shadow-lg">
        ⚡ DIỆT MA VƯƠNG
      </div>
      
      <div className="live-pill bg-brand-accent/90 text-white text-[10px] font-bold px-3 py-1.5 rounded-full tracking-[1.5px] animate-pulse shadow-[0_0_10px_rgba(255,45,85,0.4)] flex items-center gap-2">
        <span className="w-2 h-2 bg-white rounded-full animate-ping" /> TRỰC TIẾP
      </div>
      
      <div className="hud-viewers text-[11px] text-brand-cyan font-bold bg-brand-cyan/10 px-3 py-1 border border-brand-cyan/20 rounded-lg flex items-center gap-1.5">
        <span className="opacity-70">👥</span> 2,482
      </div>

      <div className="boss-hp-section flex-1 max-w-[500px]">
        <div className="hp-row flex justify-between items-end mb-1.5">
          <div className="flex flex-col">
            <span className="hp-label font-black text-[10px] text-white/40 tracking-[0.3em] uppercase leading-none mb-1">
              BOSS TARGET
            </span>
            <span className="font-orbitron font-black text-[16px] text-white tracking-widest leading-none">
              {bossName}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="hp-val font-orbitron font-black text-[18px] text-brand-accent tracking-tighter leading-none">
              {Math.floor(bossHp).toLocaleString()}
            </span>
            <span className="text-[10px] text-brand-accent/50 font-black">/ {bossMaxHp.toLocaleString()}</span>
          </div>
        </div>
        <div className="hp-track h-4 bg-black/60 rounded-sm overflow-hidden border border-brand-accent/30 relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
          <motion.div 
            className={`hp-fill h-full bg-hp-gradient relative ${bossEnraged ? 'animate-enrage-pulse' : ''}`}
            initial={{ width: '100%' }}
            animate={{ width: `${hpPercent}%` }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Scanline Effect */}
            <div className="absolute inset-0 bg-white/20 animate-scanline w-1/2 blur" />
            {/* HP Glow Overlay */}
            <div className="absolute top-0 right-0 w-[5px] h-full bg-white shadow-[0_0_15px_#fff]" />
          </motion.div>
        </div>
      </div>

      <div className="hud-wave flex flex-col items-center">
        <span className="text-[10px] text-brand-gold/60 font-black tracking-widest uppercase">Wave</span>
        <span className="font-orbitron font-black text-2xl text-brand-gold tracking-tighter leading-none">{wave}</span>
      </div>

      <div className={`hud-timer glass-panel min-w-[70px] py-1 px-3 text-center border-brand-cyan/30 ${isUrgent ? 'text-brand-accent border-brand-accent/50 animate-pulse' : 'text-brand-cyan'}`}>
        <span className="text-[10px] font-black block opacity-50 mb-0.5">TIME</span>
        <span className="font-orbitron text-2xl font-black leading-none">{timeLeft}</span>
      </div>
    </div>
  );
};

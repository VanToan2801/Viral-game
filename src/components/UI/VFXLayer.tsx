import React from 'react';
import { useGameStore } from '../../store/gameStore';

export const VFXLayer: React.FC = () => {
  const { bossHp, bossMaxHp, teamHp, teamMaxHp, bossEnraged, timeLeft } = useGameStore();

  const isNearDeath = bossHp <= bossMaxHp * 0.2 && bossHp > 0;
  const isTeamDanger = teamHp <= teamMaxHp * 0.3 && teamHp > 0;
  const isUrgent = timeLeft <= 15 && bossHp > 0;

  return (
    <div className="vfx-layer absolute inset-0 pointer-events-none overflow-hidden z-10">
      {/* Enrage Border */}
      <div className={`enrage-border absolute inset-0 transition-all duration-700 ${bossEnraged ? 'shadow-[inset_0_0_100px_rgba(255,0,50,0.6)] animate-pulse' : 'shadow-[inset_0_0_40px_rgba(255,0,50,0)]'}`} />
      
      {/* Near Death Bar */}
      <div className={`near-death-bar absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-brand-accent to-transparent transition-opacity duration-1000 ${isNearDeath ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-white animate-scanline opacity-50" />
      </div>
 
      {/* Finish Him Text */}
      <div className={`finish-him absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center transition-all duration-500 ${isNearDeath ? 'opacity-100 scale-100 bg-brand-accent/10 px-10 py-4 backdrop-blur-sm border-y border-brand-accent/30' : 'opacity-0 scale-50'}`}>
        <div className="font-orbitron text-6xl text-brand-accent font-black tracking-[10px] text-shadow-neon uppercase animate-bounce">
          FINISH HIM
        </div>
        <div className="text-white/60 font-black tracking-[4px] text-[10px] mt-2">DÙNG KỸ NĂNG ĐỂ KẾT LIỄU NGAY!</div>
      </div>
 
      {/* Team Danger Alert */}
      <div className={`team-danger-alert absolute bottom-[20%] left-1/2 -translate-x-1/2 transition-all duration-300 ${isTeamDanger ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="glass-panel border-brand-accent/50 bg-brand-accent/20 px-8 py-3 rounded-2xl flex items-center gap-3 shadow-[0_0_30px_rgba(255,45,85,0.3)]">
          <span className="text-2xl animate-ping">🛑</span>
          <div className="flex flex-col">
            <span className="text-white font-black text-sm tracking-wider">TEAM SẮP THUA!</span>
            <span className="text-white/60 text-[10px] font-bold">Cần HỒI MÁU ngay từ Quà Tặng</span>
          </div>
        </div>
      </div>
 
      {/* Countdown Alert */}
      <div className={`boss-countdown absolute top-[120px] left-1/2 -translate-x-1/2 transition-all duration-500 ${isUrgent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <div className="glass-panel border-brand-gold/50 bg-brand-gold/10 px-6 py-2 rounded-full flex items-center gap-2">
          <span className="animate-spin text-brand-gold">⏳</span>
          <span className="font-orbitron text-xs text-brand-gold font-black tracking-widest">{timeLeft}s REMAINING</span>
        </div>
      </div>
    </div>
  );
};

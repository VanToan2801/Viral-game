import React from 'react';
import { useGameStore } from '../../store/gameStore';

export const BottomBar: React.FC = () => {
  const { teamHp, teamMaxHp, comboMultiplier, attackBoss, healTeam } = useGameStore();

  const hpPercent = (teamHp / teamMaxHp) * 100;
  const isDanger = teamHp <= teamMaxHp * 0.3;

  const triggerGift = (type: string) => {
    // These will be wired to the store actions usually, but for UI match:
    if (type === 'small') attackBoss(50, true);
    if (type === 'medium') attackBoss(200, true);
    if (type === 'large') attackBoss(500, true);
    if (type === 'ultra') {
        attackBoss(1500, true);
        healTeam(5000);
    }
  };

  return (
    <div className="bottom-hud col-span-full glass-panel border-t-0 p-4 z-50 rounded-t-3xl shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="bottom-hud-inner flex items-center gap-10 lg:pl-16">
        <div className="team-hp-section flex-[2]">
          <div className="flex justify-between items-end mb-2">
            <div className="flex flex-col">
              <span className="team-label font-black text-[10px] text-white/40 tracking-[0.3em] uppercase leading-none mb-1">TEAM VITALITY</span>
              <span className="font-orbitron font-black text-[14px] text-brand-green tracking-widest uppercase">Tổ đội sinh tồn</span>
            </div>
            <div className="flex items-end gap-1 font-orbitron">
              <span className="font-black text-[16px] text-brand-green">{Math.floor(teamHp).toLocaleString()}</span>
              <span className="text-[10px] text-brand-green/50 font-black pb-0.5">/ {teamMaxHp.toLocaleString()}</span>
            </div>
          </div>
          <div className="team-hp-track h-3.5 bg-black/60 rounded-sm overflow-hidden border border-brand-green/20 relative">
            <div 
                className={`team-hp-fill h-full bg-team-hp-gradient transition-all duration-300 ${isDanger ? 'animate-pulse' : ''}`}
                style={{ width: `${hpPercent}%` }}
            >
              <div className="absolute inset-0 bg-white/10 animate-scanline" />
            </div>
          </div>
        </div>

        <div className={`combo-badge glass-panel border-brand-gold/50 bg-brand-gold/10 text-brand-gold font-orbitron text-sm px-6 py-2 rounded-xl font-black whitespace-nowrap shadow-[0_0_20px_rgba(255,214,10,0.2)] ${comboMultiplier > 1 ? 'animate-bounce block' : 'hidden'}`}>
          COMBO ×{comboMultiplier.toFixed(1)}
        </div>

        <div className="gift-btns flex gap-3">
          {[
            { type: 'small', name: 'HOA HỒNG', sub: '+50 ST', color: 'bg-brand-blue', border: 'border-brand-blue/50' },
            { type: 'medium', name: 'KIM CƯƠNG', sub: 'X2 COMBO', color: 'bg-brand-purple', border: 'border-brand-purple/50' },
            { type: 'large', name: 'SƯ TỬ', sub: '+500 ST', color: 'bg-brand-gold', border: 'border-brand-gold/50' },
            { type: 'ultra', name: 'VŨ TRỤ', sub: 'MAX ST', color: 'bg-brand-accent', border: 'border-brand-accent/50' },
          ].map((gift) => (
            <button 
              key={gift.type} 
              onClick={() => triggerGift(gift.type)} 
              className={`gift-btn group relative glass-panel ${gift.border} px-5 py-3 rounded-2xl text-left hover:scale-105 active:scale-95 transition-all overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 w-12 h-12 ${gift.color} opacity-10 blur-xl group-hover:opacity-30 transition-opacity`} />
              <div className="relative z-10">
                <div className={`text-[11px] font-black ${gift.color.replace('bg-', 'text-')} mb-0.5 tracking-wider`}>{gift.name}</div>
                <div className="text-[13px] font-black text-white">{gift.sub}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="cta-text glass-panel py-2 px-4 border-white/5 font-black text-[10px] text-white/40 tracking-[4px] whitespace-nowrap uppercase">
          💬 Chat A/B/C/D
        </div>
      </div>
    </div>
  );
};

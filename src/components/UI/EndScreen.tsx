import React from 'react';
import { useGameStore } from '../../store/gameStore';

export const EndScreen: React.FC = () => {
  const { gameStatus, nextWave, reviveTeam, bossHp, bossMaxHp } = useGameStore();

  if (gameStatus === 'IDLE' || gameStatus === 'PLAYING') return null;

  const isVictory = gameStatus === 'VICTORY';

  const hpRemainingPercent = Math.round((bossHp / bossMaxHp) * 100);

  return (
    <div className="absolute inset-0 z-50 bg-[#04040d]/95 flex flex-col items-center justify-center p-8 backdrop-blur-md">
      <div className="overlay-content relative z-1 text-center max-w-[650px] w-full glass-panel p-12 rounded-[40px] border-white/10 shadow-[0_0_100px_rgba(0,0,0,1)]">
        <div className={`text-7xl font-orbitron font-black mb-4 tracking-[10px] uppercase ${isVictory ? 'text-brand-gold drop-shadow-[0_0_20px_rgba(255,214,10,0.5)] animate-bounce' : 'text-brand-accent text-shadow-neon animate-pulse'}`}>
          {isVictory ? 'VICTORY' : 'DEFEAT'}
        </div>
        <div className="text-[10px] font-black text-white/40 tracking-[6px] uppercase mb-10">
          {isVictory ? 'Chiến thắng vang dội trước Ma Vương' : 'Đội ngũ đã bị tiêu diệt hoàn toàn'}
        </div>

        <div className="result-stats grid grid-cols-2 gap-6 mb-12">
          <div className="result-stat glass-panel border-white/5 bg-white/5 rounded-3xl p-8 flex flex-col items-center">
            <div className="result-stat-val font-orbitron font-black text-5xl text-brand-gold mb-2 tracking-tighter">
              {isVictory ? '12.5k' : (bossMaxHp - bossHp).toLocaleString()}
            </div>
            <div className="result-stat-lbl text-[10px] font-black text-white/30 uppercase tracking-[4px]">TOTAL DMG</div>
          </div>
          <div className="result-stat glass-panel border-white/5 bg-white/5 rounded-3xl p-8 flex flex-col items-center">
            <div className="result-stat-val font-orbitron font-black text-5xl text-brand-accent mb-2 tracking-tighter">
              {isVictory ? '100%' : `${100 - hpRemainingPercent}%`}
            </div>
            <div className="result-stat-lbl text-[10px] font-black text-white/30 uppercase tracking-[4px]">BOSS LOSS</div>
          </div>
        </div>

        {isVictory && (
          <div className="chest-area mb-12 group cursor-pointer" role="button">
            <div className="chest-icon text-8xl mb-4 group-hover:scale-110 active:scale-95 transition-all duration-300 drop-shadow-[0_0_30px_rgba(255,214,10,0.3)]">
              🎁
            </div>
            <div className="chest-reward font-black text-[10px] text-brand-cyan tracking-[4px] uppercase animate-pulse">
               Mở rương phần thưởng đặc biệt!
            </div>
          </div>
        )}

        <button
          onClick={() => {
            if (isVictory) {
               nextWave();
            } else {
               reviveTeam();
            }
          }}
          className={`px-20 py-6 rounded-2xl font-black text-xl tracking-[4px] transition-all hover:scale-105 active:scale-95 shadow-2xl relative overflow-hidden group ${isVictory ? 'bg-brand-gold text-black' : 'bg-brand-accent text-white'}`}
        >
          <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12" />
          <span className="relative z-10 uppercase">{isVictory ? 'Next Wave' : 'Try Again'}</span>
        </button>
      </div>
    </div>
  );
};

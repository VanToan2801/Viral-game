import React, { useEffect } from 'react';
import { useQuestionStore } from '../../store/questionStore';
import { useGameStore } from '../../store/gameStore';

export const CombatPanel: React.FC = () => {
  const { currentQuestion, questionTimer, handleAnswer, decrementTimer } = useQuestionStore();
  const { gameStatus } = useGameStore();

  useEffect(() => {
    if (gameStatus !== 'PLAYING') return;
    const interval = setInterval(() => {
      decrementTimer();
      useGameStore.getState().setTimeLeft(useGameStore.getState().timeLeft - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [gameStatus, decrementTimer]);

  if (!currentQuestion || gameStatus !== 'PLAYING') return null;

  const timerPercent = (questionTimer / 8) * 100; // Design uses 8s timer

  return (
    <div className="question-box absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#04040d]/98 to-[#04040d]/40 z-20">
      <div className="q-text text-xl font-black text-white text-center mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,1)] tracking-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-300">
          {currentQuestion.text}
        </span>
      </div>
      
      <div className="q-timer-bar h-1 bg-brand-bg3 rounded-full mb-3 overflow-hidden shadow-inner">
        <div 
          className="q-timer-fill h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple transition-all duration-1000 ease-linear shadow-[0_0_8px_rgba(0,180,255,0.5)]"
          style={{ width: `${timerPercent}%` }}
        />
      </div>

      <div className="answer-grid grid grid-cols-2 gap-3 px-1 lg:px-16">
        {currentQuestion.options.map((opt) => (
          <button
            key={opt.key}
            onClick={() => handleAnswer(opt.key, 'HOST')}
            className={`ans-btn ${opt.key} flex items-center gap-2 p-2.5 rounded-xl border-2 font-orbitron text-sm transition-all hover:bg-white/10 active:scale-95 text-left shadow-lg
              ${opt.key === 'A' ? 'border-[#4466ff] bg-[#4466ff]/10 text-[#4466ff]' : 
                opt.key === 'B' ? 'border-[#ff9900] bg-[#ff9900]/10 text-[#ff9900]' : 
                opt.key === 'C' ? 'border-[#cc44ff] bg-[#cc44ff]/10 text-[#cc44ff]' : 'border-[#00cc88] bg-[#00cc88]/10 text-[#00cc88]'}`}
          >
            <span className="ans-key text-xl font-black drop-shadow-md">{opt.key}</span>
            <span className="ans-text text-base font-black text-white drop-shadow-sm">{opt.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

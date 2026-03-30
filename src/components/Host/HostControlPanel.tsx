import React, { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useChatStore } from '../../store/chatStore';
import { useQuestionStore } from '../../store/questionStore';
import { audioManager } from '../../utils/audioManager';

export const HostControlPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { startGame, setEnraged, attackBoss, healTeam, gameStatus } = useGameStore();
  const { addMessage } = useChatStore();
  const { loadNextQuestion } = useQuestionStore();

  const mockGift = (type: 'ROSE' | 'GEM' | 'LION' | 'UNIVERSE', dmg: number, username: string) => {
    addMessage({
      username,
      text: `đã tặng ${type} → +${dmg} SÁT THƯƠNG`,
      isGift: true,
      giftType: type,
      damageValue: dmg
    });
    attackBoss(dmg, true);
    if (type === 'UNIVERSE') {
      audioManager.play('victory');
      healTeam(5000);
      setEnraged(true);
      setTimeout(() => setEnraged(false), 2000); // 2 second stun visual effect via enraged toggle
    } else {
      audioManager.play('hit');
    }
  };

  const simulateRandomChat = () => {
    const users = ['dragon99', 'luna_star', 'kingboy', 'queenice'];
    const opts = ['A', 'B', 'C', 'D'];
    const u = users[Math.floor(Math.random() * users.length)];
    const o = opts[Math.floor(Math.random() * opts.length)];
    useQuestionStore.getState().handleAnswer(o, u);
  };

  return (
    <div className={`fixed left-4 top-4 z-[100] transition-all duration-500 ease-in-out ${isOpen ? 'w-64' : 'w-10'}`}>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`absolute -right-4 top-0 w-8 h-8 flex items-center justify-center bg-brand-accent text-white rounded-full shadow-[0_0_15px_rgba(255,45,85,0.5)] z-10 hover:scale-110 transition-transform`}
      >
        {isOpen ? '×' : '⚙️'}
      </button>

      <div className={`overflow-hidden bg-[#0a0a1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-500 ${isOpen ? 'opacity-100 max-h-[85vh]' : 'opacity-0 max-h-0 pointer-events-none'}`}>
        <div className="p-4 flex flex-col gap-4 overflow-y-auto max-h-[80vh] scrollbar-none">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
            <h3 className="text-base font-black text-white font-orbitron tracking-widest uppercase">TRUNG TÂM ĐIỀU KHIỂN</h3>
          </div>
          
          <button 
            onClick={() => { startGame(); loadNextQuestion(); }}
            className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-tight transition-all ${gameStatus === 'PLAYING' ? 'bg-white/5 text-white/30 cursor-not-allowed' : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-[1.02] active:scale-95'}`}
            disabled={gameStatus === 'PLAYING'}
          >
            {gameStatus === 'PLAYING' ? 'Đang Trong Trận' : 'BẮT ĐẦU TRẬN'}
          </button>

          <div className="flex flex-col gap-2">
            <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em] mb-1">Giả Lập Tặng Quà</p>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => mockGift('ROSE', 50, 'user1')} className="py-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-500 text-xs font-black hover:bg-pink-500/20 transition-colors">🌹 Hoa Hồng</button>
              <button onClick={() => mockGift('GEM', 200, 'user2')} className="py-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-black hover:bg-blue-500/20 transition-colors">💎 Kim Cương</button>
              <button onClick={() => mockGift('LION', 500, 'user3')} className="py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-black hover:bg-yellow-500/20 transition-colors">🦁 Sư Tử</button>
              <button onClick={() => mockGift('UNIVERSE', 1500, 'user4')} className="py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-500 text-xs font-black hover:bg-purple-500/20 transition-colors">🚀 Vũ Trụ</button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.2em] mb-1">Sự Kiện Phòng Chat</p>
            <button onClick={simulateRandomChat} className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-black hover:bg-white/10 transition-colors text-center">💬 Thêm Câu Trả Lời Ngẫu Nhiên</button>
            <div className="grid grid-cols-2 gap-3 mt-1">
              <button onClick={() => setEnraged(true)} className="py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-500 text-xs font-black hover:bg-red-500/30 transition-colors">😡 Nổi Giận</button>
              <button onClick={() => setEnraged(false)} className="py-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-500 text-xs font-black hover:bg-green-500/30 transition-colors">😌 Bình Tĩnh</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

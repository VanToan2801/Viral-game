import React, { useState } from 'react';
import { useChatStore } from '../../store/chatStore';
import { useLeaderboardStore } from '../../store/leaderboardStore';

export const SidePanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'gifts' | 'top'>('chat');
  const { messages } = useChatStore();
  const { topDamage, topHeal } = useLeaderboardStore();

  return (
    <div className="side-panel glass-panel border-l-0 border-white/5 flex flex-col overflow-hidden hidden lg:flex rounded-l-2xl shadow-[-20px_0_50px_rgba(0,0,0,0.5)]">
      <div className="panel-tabs flex border-b border-white/5 h-14">
        {([['chat', 'TRÒ CHUYỆN'], ['gifts', 'QUÀ TẶNG'], ['top', 'XẾP HẠNG']] as const).map(([tab, label]) => (
          <div 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`ptab flex-1 flex items-center justify-center text-center font-black text-[11px] cursor-pointer tracking-[2px] border-b-[3px] transition-all duration-300 ${activeTab === tab ? 'text-brand-cyan border-brand-cyan bg-brand-cyan/10' : 'text-brand-muted border-transparent hover:bg-white/5'}`}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="panel-body flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
        {activeTab === 'chat' && (
          <div className="flex flex-col gap-2">
            {messages.map(msg => (
              <div key={msg.id} className="chat-item text-[13px] p-3 glass-card animate-in slide-in-from-right-4 fade-in duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded-full bg-brand-cyan/20 flex items-center justify-center text-[10px] font-bold text-brand-cyan border border-brand-cyan/30">
                    {msg.username[0].toUpperCase()}
                  </div>
                  <span className="chat-user font-black text-brand-cyan tracking-wide">{msg.username}</span>
                </div>
                <div className="pl-7 text-white/90 font-medium leading-relaxed">{msg.text}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gifts' && (
          <div className="flex flex-col gap-3">
            {messages.filter(m => m.isGift).map(msg => (
              <div key={msg.id} className="gift-feed-item p-4 rounded-xl text-[13px] bg-gradient-to-br from-brand-purple/30 to-brand-purple/5 border border-brand-purple/30 relative overflow-hidden group animate-in zoom-in-95 duration-500">
                 <div className="absolute top-0 left-0 w-1 h-full bg-brand-purple" />
                 <div className="flex justify-between items-start mb-2">
                    <span className="gift-username font-black text-brand-gold tracking-wide">{msg.username}</span>
                    <span className="bg-brand-purple text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-lg">GIFT</span>
                 </div>
                 <div className="text-white/80 font-medium"> đã tặng <span className="gift-name font-black text-brand-purple uppercase tracking-wider">{msg.giftType}</span></div>
                 <div className="gift-effect text-brand-cyan font-black text-[12px] mt-2 flex items-center gap-1">
                    <span className="animate-pulse">⚡</span> +{(msg.damageValue ?? 0).toLocaleString()} DMG
                 </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'top' && (
          <div className="flex flex-col gap-6">
            <div className="glass-panel p-4 rounded-xl border-brand-gold/20">
              <div className="lb-section-title font-black text-[10px] text-brand-gold tracking-[3px] mb-4 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-ping" /> TOP DMG
              </div>
              <div className="space-y-1">
                {topDamage.map((entry, i) => (
                  <div key={i} className="lb-row flex items-center gap-3 py-2 px-2 hover:bg-white/5 rounded-lg transition-colors group">
                    <span className={`lb-rank font-black text-lg min-w-[24px] ${i === 0 ? 'text-brand-gold drop-shadow-[0_0_5px_rgba(255,214,10,0.5)]' : 'text-white/20'}`}>{i + 1}</span>
                    <span className="lb-name flex-1 font-black text-white/90 truncate">{entry.username}</span>
                    <span className="lb-val font-orbitron font-black text-[13px] text-brand-accent group-hover:scale-110 transition-transform">{entry.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel p-4 rounded-xl border-brand-green/20">
              <div className="lb-section-title font-black text-[10px] text-brand-green tracking-[3px] mb-4 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" /> TOP HEAL
              </div>
              <div className="space-y-1">
                {topHeal.map((entry, i) => (
                  <div key={i} className="lb-row flex items-center gap-3 py-2 px-2 hover:bg-white/5 rounded-lg transition-colors group">
                    <span className="lb-rank font-black text-lg min-w-[24px] text-white/20">{i + 1}</span>
                    <span className="lb-name flex-1 font-black text-white/90 truncate">{entry.username}</span>
                    <span className="lb-val font-orbitron font-black text-[13px] text-brand-green group-hover:scale-110 transition-transform">{entry.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/5 bg-black/40">
        <div className="flex gap-2">
          <input 
            placeholder="Gửi tin nhắn..." 
            className="flex-1 bg-white/5 border border-white/10 rounded-xl text-brand-text font-exo text-[13px] px-4 py-2.5 outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all shadow-inner"
          />
          <button className="w-10 h-10 bg-brand-cyan/20 border border-brand-cyan/30 rounded-xl text-brand-cyan font-bold flex items-center justify-center hover:bg-brand-cyan/30 active:scale-95 transition-all">
            <span className="text-xl">➔</span>
          </button>
        </div>
      </div>
    </div>
  );
};

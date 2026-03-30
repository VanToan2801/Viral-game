import React from 'react';
import { useChatStore } from '../../store/chatStore';

export const ChatStream: React.FC = () => {
  const { messages } = useChatStore();

  return (
    <div className="absolute top-1/2 right-4 -translate-y-1/2 w-64 h-[60vh] bg-black/40 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden flex flex-col z-10 pointer-events-none">
      <div className="bg-gray-900/80 px-4 py-2 text-xs font-bold text-brand-neon-blue tracking-widest border-b border-gray-800">
        TRÒ CHUYỆN
      </div>
      
      <div className="flex-1 p-3 overflow-y-auto flex flex-col justify-end">
        <div className="flex flex-col gap-2">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`text-sm animate-in slide-in-from-right fade-in ${
                msg.isGift ? 'bg-gradient-to-r from-brand-neon-purple/50 to-transparent p-2 rounded border border-brand-neon-purple/30' : ''
              }`}
            >
              <span className={`font-bold ${msg.isGift ? 'text-brand-neon-yellow' : 'text-gray-400'}`}>
                {msg.username}: 
              </span>
              <span className={`ml-2 ${msg.isGift ? 'text-brand-neon-pink font-bold' : 'text-white'}`}>
                {msg.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

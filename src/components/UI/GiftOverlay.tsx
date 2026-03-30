import React, { useEffect, useState } from 'react';
import { useChatStore } from '../../store/chatStore';
import { AnimatePresence, motion } from 'framer-motion';

export const GiftOverlay: React.FC = () => {
  const { messages } = useChatStore();
  const [activeGift, setActiveGift] = useState<{ id: string; user: string; type: string; dmg: number } | null>(null);

  useEffect(() => {
    const latest = messages[messages.length - 1];
    if (latest && latest.isGift) {
      setActiveGift({
        id: latest.id,
        user: latest.username,
        type: latest.giftType || '',
        dmg: latest.damageValue || 0
      });
      const t = setTimeout(() => setActiveGift(null), 3000);
      return () => clearTimeout(t);
    }
  }, [messages]);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50 overflow-hidden">
      <AnimatePresence>
        {activeGift && (
          <>
            {/* Cinematic Background Flash */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className={`absolute inset-0 ${activeGift.type === 'UNIVERSE' ? 'bg-black/80' : 'bg-transparent'}`}
            />

            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 100 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 2, opacity: 0, filter: 'blur(10px)' }}
              className="flex flex-col items-center justify-center text-center relative z-10"
            >
              <div className={`text-6xl font-orbitron font-black mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]
                  ${activeGift.type === 'UNIVERSE' ? 'text-brand-accent' : 
                    activeGift.type === 'LION' ? 'text-brand-gold' : 
                    activeGift.type === 'GEM' ? 'text-brand-cyan' : 'text-[#5566ff]'}`}>
                {activeGift.user.toUpperCase()}
              </div>
              
              <div className={`bg-black/80 border-4 px-8 py-4 rounded-full flex items-center gap-4 animate-pulse-fast shadow-[0_0_30px_rgba(255,240,0,0.6)]
                  ${activeGift.type === 'UNIVERSE' ? 'border-brand-accent' : 'border-brand-gold'}`}>
                <span className="text-4xl text-white font-orbitron tracking-widest">
                  {activeGift.type === 'UNIVERSE' ? '🚀 ĐÒN CHÍ MẠNG' : 
                   activeGift.type === 'LION' ? '🦁 TIẾNG GẦM SƯ TỬ' : 
                   activeGift.type === 'GEM' ? '💎 BÀN TAY VÀNG' : '🌹 HOA HỒNG TẶNG KHÁCH'}
                </span>
              </div>

              {activeGift.type === 'UNIVERSE' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 text-7xl font-orbitron font-black text-brand-gold animate-ult-text-show"
                >
                  ULTIMATE STRIKE
                </motion.div>
              )}

              <div className="mt-6 text-7xl font-orbitron font-black text-brand-gold drop-shadow-[0_0_15px_rgba(255,0,0,1)]">
                -{activeGift.dmg} DMG!
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

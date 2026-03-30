import React, { useState, useEffect } from 'react';
import { Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

interface DmgEntry {
  id: number;
  value: number;
  x: number;
  y: number;
  isCrit: boolean;
  isCombo: boolean;
}

export const DamageNumbers: React.FC<{
  damage: number;
  bossPos: [number, number, number];
}> = ({ damage, bossPos }) => {
  const [numbers, setNumbers] = useState<DmgEntry[]>([]);

  useEffect(() => {
    if (damage > 0) {
      const id = Date.now() + Math.random();
      const isCrit = damage > 800;
      const isCombo = damage > 400 && !isCrit;
      const entry: DmgEntry = {
        id,
        value: damage,
        x: (Math.random() - 0.5) * 2.5,
        y: (Math.random() - 0.5) * 1.2 + 0.5,
        isCrit,
        isCombo,
      };
      setNumbers(prev => [...prev, entry]);
      setTimeout(() => setNumbers(prev => prev.filter(n => n.id !== id)), 1400);
    }
  }, [damage]);

  return (
    <group position={bossPos}>
      <AnimatePresence>
        {numbers.map(n => {
          const formattedVal = n.value >= 1000
            ? `${(n.value / 1000).toFixed(1)}K`
            : Math.floor(n.value).toLocaleString();

          return (
            <Html key={n.id} position={[n.x, n.y, 0]} center>
              <motion.div
                initial={{ opacity: 0, scale: 0.3, y: 10 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: n.isCrit ? [0.3, 1.5, 1.3, 0.9] : [0.3, 1.2, 1.1, 0.9],
                  y: [-10, -50 - (n.isCrit ? 30 : 0)],
                }}
                transition={{ duration: 1.3, ease: [0.2, 0.8, 0.4, 1] }}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {n.isCrit ? (
                  <div style={{
                    fontFamily: "'Orbitron', monospace",
                    fontWeight: 900,
                    fontSize: '2.2rem',
                    color: '#ffd700',
                    textShadow: '0 0 20px #ffd700, 0 0 40px #ff6600, 0 0 60px #ff0000',
                    letterSpacing: '0.05em',
                    whiteSpace: 'nowrap',
                    WebkitTextStroke: '1px #ff6600',
                  }}>
                    ⚡ CRIT!<br />
                    <span style={{ fontSize: '2.8rem', color: '#ff4400' }}>-{formattedVal}</span>
                  </div>
                ) : n.isCombo ? (
                  <div style={{
                    fontFamily: "'Orbitron', monospace",
                    fontWeight: 900,
                    fontSize: '1.7rem',
                    color: '#bf5fff',
                    textShadow: '0 0 14px #bf5fff, 0 0 28px #7700ff',
                    whiteSpace: 'nowrap',
                  }}>
                    -{formattedVal}
                  </div>
                ) : (
                  <div style={{
                    fontFamily: "'Orbitron', monospace",
                    fontWeight: 900,
                    fontSize: '1.4rem',
                    color: '#ff2d55',
                    textShadow: '0 0 10px rgba(255,45,85,0.9), 0 0 20px rgba(0,0,0,0.8)',
                    whiteSpace: 'nowrap',
                  }}>
                    -{formattedVal}
                  </div>
                )}
              </motion.div>
            </Html>
          );
        })}
      </AnimatePresence>
    </group>
  );
};

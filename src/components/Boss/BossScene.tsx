import React, { useEffect, useState, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Preload, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { BossModel } from './BossModel';
import { BossEnvironment } from './BossEnvironment';
import { DamageNumbers } from './DamageNumbers';
import { useGameStore, BOSSES } from '../../store/gameStore';

// ── DYNAMIC CAMERA SHAKE ─────────────────────────────────────────────────────
const CameraShake: React.FC<{ isHit: boolean; enraged: boolean }> = ({ isHit, enraged }) => {
  const { camera } = useThree();
  const shakeRef = useRef(0);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (isHit) shakeRef.current = 0.08;
    shakeRef.current *= 0.88;

    const enrageWobble = enraged ? Math.sin(t * 18) * 0.004 : 0;
    camera.position.x = Math.sin(t * 0.3) * 0.15 + (Math.random() - 0.5) * shakeRef.current;
    camera.position.y = 1 + Math.cos(t * 0.2) * 0.1 + (Math.random() - 0.5) * shakeRef.current + enrageWobble;
    camera.position.z = 7 + Math.sin(t * 0.15) * 0.2;
    camera.lookAt(0, 0, 0);
  });
  return null;
};

// ── BREATHING SPOTLIGHT ──────────────────────────────────────────────────────
const BossLights: React.FC<{ color: string; enraged: boolean }> = ({ color, enraged }) => {
  const spotRef = useRef<THREE.SpotLight>(null);
  const spotRef2 = useRef<THREE.SpotLight>(null);
  const rimRef = useRef<THREE.DirectionalLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (spotRef.current) {
      spotRef.current.intensity = enraged
        ? 6 + Math.sin(t * 10) * 2
        : 3 + Math.sin(t * 1.5) * 0.8;
    }
    if (spotRef2.current) {
      spotRef2.current.intensity = enraged ? 4 + Math.sin(t * 7 + 1) * 1.5 : 2;
      spotRef2.current.position.x = Math.sin(t * 0.6) * 6;
      spotRef2.current.position.z = Math.cos(t * 0.6) * 6;
    }
    if (rimRef.current) {
      rimRef.current.intensity = 0.8 + Math.sin(t * 2) * 0.2;
    }
  });

  return (
    <>
      {/* Key light — from top */}
      <spotLight
        ref={spotRef}
        position={[0, 8, 4]}
        angle={0.4}
        penumbra={0.8}
        intensity={3}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      {/* Boss color fill — orbiting */}
      <spotLight
        ref={spotRef2}
        position={[6, 2, 6]}
        angle={0.6}
        penumbra={1}
        intensity={2}
        color={color}
        castShadow={false}
      />
      {/* Rim light — from behind */}
      <directionalLight
        ref={rimRef}
        position={[0, -3, -6]}
        intensity={0.8}
        color={color}
      />
      {/* Ambient */}
      <ambientLight intensity={0.25} color="#0a0a2a" />
      {/* Bounce light from floor */}
      <pointLight position={[0, -4, 0]} intensity={enraged ? 3 : 1} color={color} distance={10} />
      {/* Fill lights */}
      <pointLight position={[-5, 2, -5]} intensity={1.2} color="#0033ff" />
      <pointLight position={[5, 2, -5]} intensity={1.2} color={color} />
    </>
  );
};

// ── FOG PLANE ────────────────────────────────────────────────────────────────
const GroundFog: React.FC<{ color: string }> = ({ color }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current && ref.current.material instanceof THREE.MeshBasicMaterial) {
      ref.current.material.opacity = 0.12 + Math.sin(clock.getElapsedTime() * 0.5) * 0.04;
    }
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
      <planeGeometry args={[30, 30, 1, 1]} />
      <meshBasicMaterial color={color} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

// ── MAIN SCENE ───────────────────────────────────────────────────────────────
export const BossScene: React.FC = () => {
  const { bossName, bossEnraged, bossHp, wave } = useGameStore();
  const [isHit, setIsHit] = useState(false);
  const [prevHp, setPrevHp] = useState(bossHp);
  const [lastDmg, setLastDmg] = useState(0);

  const bossData = BOSSES.find(b => b.name === bossName) || BOSSES[0];

  useEffect(() => {
    if (bossHp < prevHp) {
      setLastDmg(prevHp - bossHp);
      setIsHit(true);
      const t = setTimeout(() => { setIsHit(false); setLastDmg(0); }, 250);
      setPrevHp(bossHp);
      return () => clearTimeout(t);
    } else if (bossHp > prevHp) {
      setPrevHp(bossHp);
    }
  }, [bossHp, prevHp]);

  if (bossHp <= 0) return null;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 1, 7], fov: 42 }}
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        {/* Sky color */}
        <color attach="background" args={['#04040d']} />

        {/* Fog */}
        <fog attach="fog" args={['#04040d', 12, 35]} />

        {/* Camera animation */}
        <CameraShake isHit={isHit} enraged={bossEnraged} />

        {/* Lighting */}
        <BossLights color={bossData.color} enraged={bossEnraged} />

        {/* Stars bg */}
        <Stars radius={60} depth={40} count={4000} factor={3} saturation={0} fade speed={bossEnraged ? 3 : 0.8} />

        {/* Environment */}
        <BossEnvironment />

        {/* Ground fog */}
        <GroundFog color={bossData.color} />

        {/* Boss */}
        <group position={[0, 0.3, 0]}>
          <BossModel
            isHit={isHit}
            enraged={bossEnraged}
            color={bossData.color}
            wave={wave}
            type={bossData.type as any}
            scale={bossData.scale}
            rotSpeed={bossData.rotSpeed}
          />
          <DamageNumbers damage={lastDmg} bossPos={[0, 1.8, 0]} />
        </group>

        {/* Shadow catcher */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.8, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.5} />
        </mesh>

        <Preload all />
      </Canvas>
    </div>
  );
};

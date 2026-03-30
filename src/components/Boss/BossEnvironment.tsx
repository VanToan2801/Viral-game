import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useGameStore, BOSSES } from '../../store/gameStore';

// ── ANIMATED GROUND GRID ─────────────────────────────────────────────────────
const AnimatedGrid: React.FC<{ color: string; enraged: boolean }> = ({ color, enraged }) => {
  const ref = useRef<THREE.Group>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.z = (t * (enraged ? 0.8 : 0.4)) % 2;
    const child = ref.current.children[0];
    if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshBasicMaterial) {
      child.material.opacity = enraged
        ? 0.18 + Math.sin(t * 4) * 0.06
        : 0.06 + Math.sin(t * 1.2) * 0.02;
    }
  });

  return (
    <group ref={ref} position={[0, -2.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <planeGeometry args={[60, 60, 30, 30]} />
        <meshBasicMaterial color={col} wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
};

// ── FLOATING DEBRIS ──────────────────────────────────────────────────────────
const FloatingDebris: React.FC<{ color: string; enraged: boolean; count: number }> = ({ color, count, enraged }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  const data = useMemo(() => Array.from({ length: count }, (_) => ({
    x: (Math.random() - 0.5) * 20,
    y: (Math.random() - 0.5) * 8,
    z: -4 - Math.random() * 16,
    speedX: (Math.random() - 0.5) * 0.008,
    speedY: (Math.random() - 0.5) * 0.006,
    speedZ: 0.02 + Math.random() * 0.03,
    rotX: Math.random() * Math.PI * 2,
    rotY: Math.random() * Math.PI * 2,
    rotSpd: (Math.random() - 0.5) * 0.05,
    scale: 0.04 + Math.random() * 0.12,
    phase: Math.random() * Math.PI * 2,
  })), [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const dummy = new THREE.Object3D();

    data.forEach((d, i) => {
      d.z += d.speedZ * (enraged ? 2.5 : 1);
      d.rotX += d.rotSpd;
      d.rotY += d.rotSpd * 0.7;
      if (d.z > 4) {
        d.z = -18;
        d.x = (Math.random() - 0.5) * 20;
        d.y = (Math.random() - 0.5) * 8;
      }
      const sc = d.scale * (1 + Math.sin(t * 2 + d.phase) * 0.1);
      dummy.position.set(d.x, d.y + Math.sin(t * 0.8 + d.phase) * 0.3, d.z);
      dummy.rotation.set(d.rotX, d.rotY, 0);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={col} transparent opacity={enraged ? 0.6 : 0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
    </instancedMesh>
  );
};

// ── VOLUMETRIC LIGHT BEAMS ───────────────────────────────────────────────────
const LightBeams: React.FC<{ color: string; enraged: boolean }> = ({ color, enraged }) => {
  const ref = useRef<THREE.Group>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.children.forEach((beam, i) => {
      if (beam instanceof THREE.Mesh && beam.material instanceof THREE.MeshBasicMaterial) {
        beam.material.opacity = (enraged ? 0.15 : 0.06) + Math.sin(t * 1.5 + i * 1.2) * 0.05;
      }
    });
  });

  return (
    <group ref={ref}>
      {[-3, -1, 1, 3].map((x, i) => (
        <mesh key={i} position={[x * 1.5, 3, -8 + i * 2]} rotation={[0.1, 0, (i % 2 === 0 ? 0.08 : -0.08)]}>
          <cylinderGeometry args={[0.02, 0.6, 12, 6, 1, true]} />
          <meshBasicMaterial color={col} transparent opacity={0.06} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// ── ENERGY GROUND CRACKS ─────────────────────────────────────────────────────
const GroundCracks: React.FC<{ color: string; enraged: boolean }> = ({ color, enraged }) => {
  const ref = useRef<THREE.Group>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.children.forEach((crack, i) => {
      if (crack instanceof THREE.Mesh && crack.material instanceof THREE.MeshBasicMaterial) {
        crack.material.opacity = enraged ? 0.6 + Math.sin(t * 8 + i) * 0.3 : 0.2 + Math.sin(t * 2 + i) * 0.1;
      }
    });
  });

  const cracks = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    angle: (i / 8) * Math.PI * 2,
    length: 1 + Math.random() * 2,
    width: 0.02 + Math.random() * 0.03,
    phase: Math.random() * Math.PI * 2,
  })), []);

  return (
    <group ref={ref} position={[0, -2.79, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {cracks.map((c, i) => (
        <mesh
          key={i}
          position={[Math.cos(c.angle) * c.length * 0.5, Math.sin(c.angle) * c.length * 0.5, 0]}
          rotation={[0, 0, c.angle]}
        >
          <planeGeometry args={[c.length, c.width]} />
          <meshBasicMaterial color={col} transparent opacity={0.2} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// ── BACKGROUND PORTAL ────────────────────────────────────────────────────────
const BackgroundPortal: React.FC<{ color: string; enraged: boolean }> = ({ color, enraged }) => {
  const ref = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current && ref.current.material instanceof THREE.MeshBasicMaterial) {
      ref.current.rotation.z = t * (enraged ? 0.4 : 0.12);
      ref.current.material.opacity = enraged ? 0.35 + Math.sin(t * 6) * 0.12 : 0.12 + Math.sin(t * 0.8) * 0.04;
    }
    if (innerRef.current && innerRef.current.material instanceof THREE.MeshBasicMaterial) {
      innerRef.current.rotation.z = -t * (enraged ? 0.7 : 0.2);
      innerRef.current.material.opacity = enraged ? 0.5 + Math.sin(t * 8) * 0.2 : 0.2 + Math.sin(t * 1.2) * 0.06;
    }
  });

  return (
    <group position={[0, 0.3, -8]}>
      {/* Outer dark ring */}
      <mesh ref={ref}>
        <torusGeometry args={[4.5, 0.08, 16, 128]} />
        <meshBasicMaterial color={col} transparent opacity={0.12} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Middle ring */}
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[3.2, 0.05, 16, 100]} />
        <meshBasicMaterial color={col} transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Inner glow */}
      <mesh ref={innerRef}>
        <torusGeometry args={[1.8, 0.12, 16, 80]} />
        <meshBasicMaterial color={col} transparent opacity={0.2} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Portal center glow */}
      <mesh>
        <circleGeometry args={[1.5, 32]} />
        <meshBasicMaterial color={col} transparent opacity={0.04} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

// ── MAIN ENVIRONMENT ─────────────────────────────────────────────────────────
export const BossEnvironment: React.FC = () => {
  const { bossName, bossEnraged } = useGameStore();
  const bossData = BOSSES.find(b => b.name === bossName) || BOSSES[0];

  return (
    <group>
      {/* Animated floor grid */}
      <AnimatedGrid color={bossData.color} enraged={bossEnraged} />

      {/* Background portal rings */}
      <BackgroundPortal color={bossData.color} enraged={bossEnraged} />

      {/* Volumetric light columns */}
      <LightBeams color={bossData.color} enraged={bossEnraged} />

      {/* Flying debris */}
      <FloatingDebris color={bossData.color} enraged={bossEnraged} count={bossEnraged ? 40 : 20} />

      {/* Ground energy cracks */}
      <GroundCracks color={bossData.color} enraged={bossEnraged} />

      {/* Large background orbs */}
      <Float speed={0.6} floatIntensity={0.8} rotationIntensity={0.3}>
        <mesh position={[-7, 4, -12]}>
          <sphereGeometry args={[1.2, 16, 16]} />
          <meshBasicMaterial color={bossData.color} transparent opacity={0.06} blending={THREE.AdditiveBlending} />
        </mesh>
      </Float>
      <Float speed={0.8} floatIntensity={1} rotationIntensity={0.2}>
        <mesh position={[8, 3, -14]}>
          <sphereGeometry args={[1.8, 16, 16]} />
          <meshBasicMaterial color="#00f5ff" transparent opacity={0.04} blending={THREE.AdditiveBlending} />
        </mesh>
      </Float>

      {/* Far background atmosphere layer */}
      <mesh position={[0, 0, -18]}>
        <planeGeometry args={[40, 20]} />
        <meshBasicMaterial color={bossData.color} transparent opacity={0.03} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

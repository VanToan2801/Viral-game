import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

interface BossModelProps {
  isHit: boolean;
  enraged: boolean;
  color: string;
  wave: number;
  type?: string;
  scale?: number;
  rotSpeed?: number;
}

// ── INDIVIDUAL TENTACLE ──────────────────────────────────────────────────────
const Tentacle: React.FC<{
  angle: number; length: number; color: string; speed: number; phase: number; enraged: boolean;
}> = ({ angle, length, color, speed, phase, enraged }) => {
  const ref = useRef<THREE.Group>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const wave = Math.sin(t * speed + phase) * (enraged ? 0.5 : 0.25);
    const wave2 = Math.cos(t * speed * 0.7 + phase) * (enraged ? 0.3 : 0.15);
    ref.current.rotation.z = wave;
    ref.current.rotation.x = wave2;
  });

  const segments = 6;
  return (
    <group ref={ref} rotation={[0, 0, angle]}>
      {Array.from({ length: segments }).map((_, i) => {
        const t = i / segments;
        const segLen = length / segments;
        const radius = 0.06 * (1 - t * 0.7);
        const yPos = 1.1 + i * segLen;
        return (
          <mesh key={i} position={[0, yPos, 0]}>
            <cylinderGeometry args={[radius * (1 - t * 0.3), radius, segLen, 6]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={enraged ? 1.2 : 0.6}
              metalness={0.7}
              roughness={0.2}
              transparent
              opacity={1 - t * 0.3}
            />
          </mesh>
        );
      })}
      {/* Tentacle tip glow */}
      <mesh position={[0, 1.1 + length, 0]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshBasicMaterial color={col} transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

// ── ENERGY RING ──────────────────────────────────────────────────────────────
const EnergyRing: React.FC<{
  radius: number; color: string; speed: number; tilt: number; enraged: boolean;
}> = ({ radius, color, speed, tilt, enraged }) => {
  const ref = useRef<THREE.Mesh>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z += speed * (enraged ? 2 : 1);
    const pulse = 1 + Math.sin(clock.getElapsedTime() * 3) * 0.05;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, enraged ? 0.05 : 0.03, 16, 128]} />
      <meshBasicMaterial color={col} transparent opacity={enraged ? 0.9 : 0.5} />
    </mesh>
  );
};

// ── SPIKE CLUSTER ────────────────────────────────────────────────────────────
const SpikeField: React.FC<{ count: number; color: string; enraged: boolean; wave: number }> = ({
  count, color, enraged, wave
}) => {
  const col = useMemo(() => new THREE.Color(color), [color]);
  const spikes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        len: 0.4 + Math.random() * 0.6 + wave * 0.08,
        phase: Math.random() * Math.PI * 2,
      };
    });
  }, [count, wave]);

  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const sp = spikes[i];
      if (!sp) return;
      const pulse = 1 + Math.sin(t * 2 + sp.phase) * (enraged ? 0.15 : 0.06);
      child.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={groupRef}>
      {spikes.map((sp, i) => {
        const pos = new THREE.Vector3(sp.x, sp.y, sp.z).multiplyScalar(1.15);
        const dir = new THREE.Vector3(sp.x, sp.y, sp.z);
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0), dir
        );
        return (
          <mesh key={i} position={pos} quaternion={quat}>
            <coneGeometry args={[enraged ? 0.07 : 0.055, sp.len, 5]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={enraged ? 1.8 : 0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

// ── FLOATING ORB ─────────────────────────────────────────────────────────────
const FloatingOrb: React.FC<{ color: string; index: number; enraged: boolean }> = ({ color, index, enraged }) => {
  const ref = useRef<THREE.Group>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);
  const phase = (index / 5) * Math.PI * 2;
  const baseR = 2.2 + index * 0.15;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const speed = enraged ? 1.8 : 0.7;
    ref.current.position.x = Math.cos(t * speed + phase) * baseR;
    ref.current.position.z = Math.sin(t * speed + phase) * baseR;
    ref.current.position.y = Math.sin(t * 1.1 + phase) * 0.4;
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color={col} transparent opacity={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshBasicMaterial color={col} transparent opacity={0.15} />
      </mesh>
    </group>
  );
};

// ── PARTICLE FIELD ───────────────────────────────────────────────────────────
const ParticleField: React.FC<{ color: string; enraged: boolean }> = ({ color, enraged }) => {
  const ref = useRef<THREE.Points>(null);
  const col = useMemo(() => new THREE.Color(color), [color]);
  const count = enraged ? 300 : 150;

  const { positions, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 1.8 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions, phases };
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const pos = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const ph = phases[i];
      const r = 1.8 + Math.sin(t * 0.5 + ph) * 0.3 + (enraged ? Math.sin(t * 3 + ph) * 0.2 : 0);
      const theta = t * (enraged ? 0.4 : 0.15) + ph * 3;
      const phi = ph * Math.PI;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) + Math.sin(t + ph) * 0.1;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    (ref.current.material as THREE.PointsMaterial).opacity = enraged ? 0.9 : 0.5;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={col}
        size={enraged ? 0.05 : 0.035}
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// ── MAIN BOSS MODEL ──────────────────────────────────────────────────────────
export const BossModel: React.FC<BossModelProps> = ({
  isHit, enraged, color, wave, scale = 1, rotSpeed = 0.3
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const aura1Ref = useRef<THREE.Mesh>(null);
  const aura2Ref = useRef<THREE.Mesh>(null);
  const eyeGlowRef = useRef<THREE.PointLight>(null);

  const mainCol = useMemo(() => new THREE.Color(color), [color]);
  const darkCol = useMemo(() => mainCol.clone().multiplyScalar(0.15), [mainCol]);
  const whiteHit = useMemo(() => new THREE.Color('#ffffff'), []);

  const spikeCount = 18 + wave * 4;
  const tentacleCount = Math.min(wave + 2, 8);
  const orbCount = Math.min(wave + 1, 6);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      const shakeAmt = isHit ? 0.35 : enraged ? 0.12 : 0;
      const floatY = Math.sin(t * (enraged ? 2.5 : 1.3)) * 0.18;
      groupRef.current.position.y = floatY + (Math.random() - 0.5) * shakeAmt;
      groupRef.current.position.x = (Math.random() - 0.5) * shakeAmt;
      groupRef.current.rotation.y += rotSpeed * 0.008 * (enraged ? 2.5 : 1);

      const tgt = isHit ? scale * 1.18 : scale;
      const cur = groupRef.current.scale.x;
      groupRef.current.scale.setScalar(cur + (tgt - cur) * 0.18);
    }

    if (coreRef.current && coreRef.current.material instanceof THREE.MeshStandardMaterial) {
      const mat = coreRef.current.material;
      if (isHit) {
        mat.emissive.copy(whiteHit);
        mat.emissiveIntensity = 3;
        mat.color.set('#ffffff');
      } else {
        mat.color.copy(darkCol);
        mat.emissive.copy(mainCol);
        mat.emissiveIntensity = enraged ? 2.2 + Math.sin(t * 12) * 0.8 : 0.5 + Math.sin(t * 2) * 0.15;
      }
    }

    if (innerRef.current && innerRef.current.material instanceof THREE.MeshStandardMaterial) {
      innerRef.current.rotation.y = t * 1.2;
      innerRef.current.rotation.x = t * 0.7;
      const imat = innerRef.current.material;
      imat.emissiveIntensity = enraged ? 2 + Math.sin(t * 8) * 1 : 0.8;
    }

    if (aura1Ref.current && aura1Ref.current.material instanceof THREE.MeshBasicMaterial) {
      aura1Ref.current.rotation.y = -t * 0.4;
      aura1Ref.current.material.opacity = enraged ? 0.35 + Math.sin(t * 6) * 0.15 : 0.12 + Math.sin(t * 1.5) * 0.04;
    }
    if (aura2Ref.current && aura2Ref.current.material instanceof THREE.MeshBasicMaterial) {
      aura2Ref.current.rotation.z = t * 0.25;
      aura2Ref.current.material.opacity = enraged ? 0.2 + Math.sin(t * 4) * 0.1 : 0.06;
    }

    if (eyeGlowRef.current) {
      eyeGlowRef.current.intensity = enraged
        ? 4 + Math.sin(t * 15) * 2
        : 1.5 + Math.sin(t * 3) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* === OUTER AURA SHELLS === */}
      <mesh ref={aura2Ref}>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      <mesh ref={aura1Ref}>
        <sphereGeometry args={[1.7, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>

      {/* === DISTORT FIELD === */}
      <Sphere args={[1.45, 48, 48]}>
        <MeshDistortMaterial
          color={color}
          speed={enraged ? 6 : 3}
          distort={enraged ? 0.55 : 0.28}
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* === CORE BODY === */}
      <mesh ref={coreRef} castShadow>
        <sphereGeometry args={[1.1, 64, 64]} />
        <meshStandardMaterial
          color={darkCol}
          metalness={0.95}
          roughness={0.05}
          emissive={mainCol}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* === INNER CRYSTAL === */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.55, 2]} />
        <meshStandardMaterial
          color={color}
          emissive={mainCol}
          emissiveIntensity={0.8}
          metalness={0.6}
          roughness={0.1}
          wireframe={false}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* === ENERGY RINGS === */}
      <EnergyRing radius={1.5} color={color} speed={0.012} tilt={0} enraged={enraged} />
      <EnergyRing radius={1.7} color={color} speed={-0.009} tilt={Math.PI / 3} enraged={enraged} />
      {wave >= 3 && <EnergyRing radius={1.9} color={color} speed={0.007} tilt={Math.PI / 1.5} enraged={enraged} />}
      {enraged && <EnergyRing radius={2.1} color={color} speed={-0.02} tilt={Math.PI / 4} enraged />}

      {/* === SPIKES === */}
      <SpikeField count={spikeCount} color={color} enraged={enraged} wave={wave} />

      {/* === TENTACLES (later waves) === */}
      {wave >= 2 && Array.from({ length: tentacleCount }).map((_, i) => (
        <Tentacle
          key={i}
          angle={(i / tentacleCount) * Math.PI * 2}
          length={0.5 + Math.random() * 0.4}
          color={color}
          speed={1.5 + i * 0.3}
          phase={(i / tentacleCount) * Math.PI * 2}
          enraged={enraged}
        />
      ))}

      {/* === FLOATING ORBS (later waves) === */}
      {wave >= 3 && Array.from({ length: orbCount }).map((_, i) => (
        <FloatingOrb key={i} color={color} index={i} enraged={enraged} />
      ))}

      {/* === EYES === */}
      {[[-0.38, 0.32], [0.38, 0.32]].map(([ex, ey], i) => (
        <group key={i} position={[ex, ey, 1.06]}>
          {/* White sclera */}
          <mesh>
            <sphereGeometry args={[0.17, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} />
          </mesh>
          {/* Iris */}
          <mesh position={[0, 0, 0.08]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color={enraged ? '#ff0000' : color} />
          </mesh>
          {/* Pupil */}
          <mesh position={[0, 0, 0.16]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          {/* Eye glow */}
          {i === 0 && (
            <pointLight ref={eyeGlowRef} color={enraged ? '#ff0000' : color} intensity={1.5} distance={2} />
          )}
          {/* Eye flare ring */}
          {enraged && (
            <mesh position={[0, 0, 0.05]}>
              <torusGeometry args={[0.2, 0.03, 8, 32]} />
              <meshBasicMaterial color="#ff0000" transparent opacity={0.7} />
            </mesh>
          )}
        </group>
      ))}

      {/* === MOUTH (wave 3+) === */}
      {wave >= 3 && (
        <group position={[0, -0.5, 1.0]}>
          {Array.from({ length: 6 }).map((_, i) => {
            const mx = (i - 2.5) * 0.18;
            return (
              <mesh key={i} position={[mx, 0, 0]} rotation={[i % 2 === 0 ? 0.3 : -0.3, 0, 0]}>
                <coneGeometry args={[0.055, 0.22, 4]} />
                <meshBasicMaterial color={enraged ? '#ff0000' : color} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* === HORNS (wave 2+) === */}
      {wave >= 2 && [-0.65, 0.65].map((hx, i) => (
        <mesh key={i} position={[hx, 1.18, 0.2]} rotation={[0.2, 0, -hx * 0.8]}>
          <coneGeometry args={[0.1 + wave * 0.015, 0.7 + wave * 0.08, 8]} />
          <meshStandardMaterial color={color} emissive={mainCol} emissiveIntensity={enraged ? 2 : 0.8} metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* === PARTICLE FIELD === */}
      <ParticleField color={color} enraged={enraged} />

      {/* === ENRAGE LIGHTNING (wave 4+) === */}
      {enraged && wave >= 4 && Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <Float key={i} speed={8} floatIntensity={0.8} rotationIntensity={2}>
            <mesh position={[Math.cos(angle) * 1.6, Math.sin(angle * 1.3) * 0.8, Math.sin(angle) * 1.6]}>
              <tetrahedronGeometry args={[0.12, 0]} />
              <meshBasicMaterial color={color} transparent opacity={0.7} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
};

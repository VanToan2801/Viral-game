import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BossScene } from '../components/Boss/BossScene';
import { TopBar } from '../components/UI/TopBar';
import { CombatPanel } from '../components/UI/CombatPanel';
import { SidePanel } from '../components/UI/SidePanel';
import { BottomBar } from '../components/UI/BottomBar';
import { GiftOverlay } from '../components/UI/GiftOverlay';
import { EndScreen } from '../components/UI/EndScreen';
import { HostControlPanel } from '../components/Host/HostControlPanel';
import { VFXLayer } from '../components/UI/VFXLayer';
import { useGameStore } from '../store/gameStore';

export const IQGame = () => {
  const { isShaking } = useGameStore();

  return (
    <div className={`game-root grid grid-cols-1 lg:grid-cols-[1fr_300px] grid-rows-[auto_1fr_auto] h-screen w-screen bg-brand-bg overflow-hidden font-exo select-none transition-transform ${isShaking ? 'animate-shake' : ''}`}>
      
      {/* BACK BUTTON OVERLAY */}
      <div className="fixed top-4 left-4 z-[100]">
        <Link 
          to="/" 
          className="flex items-center gap-2 px-4 py-2 bg-black/60 hover:bg-brand-primary text-white rounded-full border border-white/20 transition-all group shadow-glow-sm"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm tracking-widest uppercase">Hub</span>
        </Link>
      </div>

      {/* TOP HUD */}
      <TopBar />

      {/* CENTER AREA */}
      <div className="center-area relative overflow-hidden bg-brand-bg border-r border-brand-border">
        {/* 3D Boss */}
        <BossScene />
        
        {/* VFX Layer (Flash, Near Death, Finish Him) */}
        <VFXLayer />

        {/* Combat Panel (Questions) */}
        <CombatPanel />
        
        {/* Ultimate Overlay */}
        <GiftOverlay />
      </div>

      {/* SIDE PANEL */}
      <SidePanel />

      {/* BOTTOM HUD */}
      <BottomBar />

      {/* End Screens */}
      <EndScreen />

      {/* Hidden Host Panel */}
      <HostControlPanel />
    </div>
  );
};

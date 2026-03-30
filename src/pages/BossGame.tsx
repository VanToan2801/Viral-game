import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export const BossGame = () => {
    return (
        <div className="h-screen w-screen flex flex-col bg-[#050518] overflow-hidden">
            {/* HEADER AREA */}
            <div className="flex items-center justify-between px-6 py-4 bg-black/80 border-b border-brand-border z-20 shadow-2xl relative">
                <div className="flex items-center gap-6">
                    <Link 
                        to="/" 
                        className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-rose-500 text-white rounded-full border border-white/10 transition-all group scale-90"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="font-bold text-xs uppercase tracking-tighter">Back to Hub</span>
                    </Link>

                    <div className="h-10 w-[2px] bg-white/10" />

                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <Shield size={18} className="text-rose-500" />
                            <h2 className="text-xl font-black text-white italic tracking-tighter uppercase">BOSS FIGHT</h2>
                        </div>
                        <span className="text-[10px] text-slate-500 tracking-[0.2em] font-medium uppercase mt-[-2px]">Battle Arena • Live Streaming Mode</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-1 bg-rose-500/10 border border-rose-500/30 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                        <span className="text-[11px] font-bold text-rose-400 tracking-wider uppercase">Live Sync Enabled</span>
                    </div>
                </div>

                {/* NEON DECO */}
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
            </div>

            {/* CONTENT AREA (IFRAME) */}
            <div className="flex-1 relative bg-black">
                <iframe 
                    src="/game2/index.html" 
                    title="Boss Fight Game"
                    className="w-full h-full border-none"
                    allow="autoplay; camera; microphone; vr"
                />

                {/* BOTTOM LOADING BAR (DECORATIVE) */}
                <div className="absolute top-0 right-0 p-1">
                    <span className="text-[8px] text-white/20 uppercase tracking-[0.4em] font-mono">Streamer_Overlay_v3.0.4</span>
                </div>
            </div>

            {/* DECORATIVE BORDER */}
            <div className="h-1 w-full bg-gradient-to-r from-cyan-600 via-rose-600 to-purple-600 opacity-30" />
        </div>
    );
};

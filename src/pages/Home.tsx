import { useNavigate } from 'react-router-dom';
import { Gamepad2, Brain, Sword, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home = () => {
    const navigate = useNavigate();

    const games = [
        {
            id: 'iq',
            title: 'Sinh tồn IQ',
            subtitle: 'TRẢ LỜI CÂU HỎI ĐỐI ĐẦU BOSS',
            description: 'Giải đố kịch tính, mỗi câu trả lời là một đòn tấn công. Sinh tồn trước sức mạnh của Quái Vật!',
            icon: <Brain className="w-12 h-12 text-cyan-400" />,
            color: 'cyan',
            path: '/iq',
            stats: '3D • Battle • Quiz'
        },
        {
            id: 'boss',
            title: 'Boss Fight',
            subtitle: 'BATTLE ARENA • LIVE STREAM',
            description: 'Game 2D cực hót, chuyên dành cho LiveStream TikTok & FB. Tương tác trực tiếp với người xem qua quà tặng!',
            icon: <Sword className="w-12 h-12 text-rose-500" />,
            color: 'rose',
            path: '/boss',
            stats: '2D • Live • Gift'
        }
    ];

    return (
        <div className="min-h-screen bg-[#08081a] bg-radial-gradient from-[#0f0f35] to-[#08081a] flex flex-col items-center justify-center p-6 font-exo relative overflow-hidden">
            {/* BACKGROUND DECORATIONS */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-500/10 blur-[120px] rounded-full" />

            {/* HEADER */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12 z-10"
            >
                <div className="flex items-center justify-center gap-3 mb-4">
                    <Gamepad2 size={40} className="text-white animate-pulse" />
                    <h1 className="text-5xl font-black tracking-tighter text-white italic">
                        LIVEPLAY <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-rose-500">GAME HUB</span>
                    </h1>
                </div>
                <p className="text-slate-400 tracking-[0.3em] font-medium uppercase text-sm">
                    Ultimate Gaming Experience for Live Stream
                </p>
            </motion.div>

            {/* GAME CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full z-10">
                {games.map((game, idx) => (
                    <motion.div
                        key={game.id}
                        initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ y: -10 }}
                        onClick={() => navigate(game.path)}
                        className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-slate-900/40 border-2 border-slate-700/50 hover:border-${game.color}-500/50 backdrop-blur-xl transition-all duration-500 shadow-2xl`}
                    >
                        {/* GLOW EFFECT */}
                        <div className={`absolute inset-0 bg-gradient-to-br from-${game.color}-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                        <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-${game.color}-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                        <div className="p-10 flex flex-col h-full items-center text-center">
                            <div className={`p-6 rounded-2xl bg-black/40 border border-slate-700/50 group-hover:border-${game.color}-500/50 transition-colors mb-8 shadow-inner group-hover:shadow-${game.color}-500/20 shadow-glow-sm`}>
                                {game.icon}
                            </div>

                            <span className={`text-${game.color}-400 font-bold tracking-[0.2em] text-xs mb-3 uppercase`}>
                                {game.subtitle}
                            </span>
                            
                            <h2 className="text-4xl font-black text-white mb-6 tracking-tight group-hover:scale-105 transition-transform duration-300">
                                {game.title}
                            </h2>
                            
                            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-[320px]">
                                {game.description}
                            </p>

                            <div className="mt-auto w-full flex flex-col gap-4">
                                <div className="flex items-center justify-center gap-6 py-3 bg-black/20 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <Zap size={14} className={`text-${game.color}-500`} />
                                        <span>{game.stats}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                                        <Users size={14} />
                                        <span>Live Ready</span>
                                    </div>
                                </div>

                                <button className={`w-full py-4 rounded-xl bg-gradient-to-r from-${game.color}-600 to-${game.color}-500 text-white font-black text-lg uppercase tracking-wider shadow-lg group-hover:shadow-${game.color}-500/40 transition-all active:scale-95`}>
                                    KHÁM PHÁ NGAY
                                </button>
                            </div>
                        </div>

                        {/* NEON BORDER ANIMATION */}
                        <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-${game.color}-500 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out`} />
                    </motion.div>
                ))}
            </div>

            {/* FOOTER */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-16 text-slate-600 text-sm tracking-widest uppercase font-medium flex items-center gap-4"
            >
                <div className="w-12 h-px bg-slate-800" />
                © 2026 Fibonax AI Agent Viral Team
                <div className="w-12 h-px bg-slate-800" />
            </motion.div>
        </div>
    );
};

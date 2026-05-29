import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEmotion } from '../contexts/EmotionContext';
import { BrainCircuit, Home, BookOpen, Wrench, MessageCircle, Volume2, VolumeX } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AudioEngine } from './AudioEngine';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { path: '/', label: 'الرئيسية', icon: Home },
  { path: '/library', label: 'المكتبة الرقمية', icon: BookOpen },
  { path: '/tools', label: 'الأدوات التفاعلية', icon: Wrench },
  { path: '/simulation', label: 'المحاكاة', icon: MessageCircle },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { emotion, theme, audioEnabled, toggleAudio } = useEmotion();
  const location = useLocation();

  React.useEffect(() => {
    const root = document.getElementById('root');
    if (!root) return;

    let saturate = 100;
    let contrast = 100;

    switch (emotion) {
      case 'happy':
      case 'surprised':
        saturate = 130;
        contrast = 110;
        break;
      case 'sad':
      case 'fearful':
        saturate = 70;
        contrast = 90;
        break;
      case 'angry':
        saturate = 120;
        contrast = 115;
        break;
      case 'calm':
        saturate = 85;
        contrast = 95;
        break;
      case 'disgusted':
        saturate = 90;
        contrast = 105;
        break;
      case 'neutral':
      default:
        saturate = 100;
        contrast = 100;
        break;
    }

    root.style.filter = `saturate(${saturate}%) contrast(${contrast}%)`;
  }, [emotion]);

  return (
    <div className={cn("min-h-screen font-sans relative overflow-x-hidden transition-colors duration-1000 ease-in-out", theme.primaryBg, theme.textColor)}>
      <AudioEngine />
      <motion.div 
         layout
         className={cn("fixed top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full blur-[120px] pointer-events-none transition-all duration-[2000ms] ease-in-out opacity-20", theme.glow)}
         animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
         transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div 
         layout
         className={cn("fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none transition-all duration-[2000ms] ease-in-out opacity-20", theme.glow)}
         animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
         transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
      />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <nav className={cn("sticky top-0 z-50 border-b border-white/10 pb-4 pt-4 sm:pt-6 px-4 sm:px-6 bg-[#0a0a0c]/80 backdrop-blur transition-all duration-1000")}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center bg-transparent">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-indigo-500/20"></div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">دكتورة رضوه بخيت <span className="text-indigo-400 font-light hidden sm:inline-block">الحوسبة العاطفية</span></h1>
            </Link>
            
            <div className="hidden md:flex gap-4 text-sm uppercase tracking-widest font-medium text-slate-400">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "group flex items-center gap-2 px-3 py-2 rounded-lg transition-all relative",
                      isActive ? cn("text-white", theme.textAccent) : "hover:text-white"
                    )}
                  >
                    <div className={cn(
                        "absolute inset-0 opacity-0 transition-opacity duration-500 rounded-lg",
                        !isActive && "group-hover:opacity-100",
                        isActive && "opacity-20",
                        theme.glow
                    )} />
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicatorDesktop"
                        className={cn("absolute bottom-0 left-0 right-0 h-0.5", theme.accent)}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={toggleAudio}
                className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-colors"
                title={audioEnabled ? "إيقاف الصوت" : "تشغيل الصوت"}
              >
                {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs flex items-center gap-2 text-slate-300 shrink-0">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="hidden sm:inline">حالة الاتصال: نشط</span>
              </div>
            </div>
          </div>
          
          <div className="md:hidden flex overflow-x-auto gap-2 text-xs uppercase tracking-widest font-medium text-slate-400 mt-4 pb-2 snap-x scrollbar-hide">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={`mobile-${item.path}`}
                    to={item.path}
                    className={cn(
                      "group flex items-center gap-2 px-3 py-2 rounded-lg transition-all relative snap-center whitespace-nowrap shrink-0",
                      isActive ? cn("text-white", theme.textAccent) : "hover:text-white"
                    )}
                  >
                    <div className={cn(
                        "absolute inset-0 opacity-0 transition-opacity duration-500 rounded-lg",
                        !isActive && "group-hover:opacity-100",
                        isActive && "opacity-20",
                        theme.glow
                    )} />
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicatorMobile"
                        className={cn("absolute bottom-0 left-0 right-0 h-0.5", theme.accent)}
                      />
                    )}
                  </Link>
                );
              })}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      </div>
    </div>
  );
};

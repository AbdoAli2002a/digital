import React from 'react';
import { motion } from 'framer-motion';
import { useEmotion } from '../contexts/EmotionContext';
import { emotionThemes } from '../contexts/EmotionContext'; // We'll need to export this or just build inline
import { Link } from 'react-router-dom';
import { EMOTIONS, Emotion, emotionTranslations } from '../types';
import { cn } from '../components/Layout';
import { ArrowRight, Activity, Smile } from 'lucide-react';

export const Home: React.FC = () => {
  const { emotion, setEmotion, theme } = useEmotion();

  return (
    <motion.div layout className="flex flex-col items-center justify-center min-h-[80vh] space-y-12">
      <div className="text-center space-y-6 max-w-3xl">
        <motion.div
          layout
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={cn("inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs transition-colors duration-1000 ease-in-out", theme.textAccent)}
        >
          <Activity className="w-5 h-5" />
          <span className="font-mono tracking-widest uppercase">تجربة الحوسبة العاطفية</span>
        </motion.div>
        
        <motion.h1 layout className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter">
          واجهات <span className={cn("italic opacity-80 transition-colors duration-1000", theme.textAccent)}>تشعر بك</span>.
        </motion.h1>
        
        <motion.p layout className="text-lg md:text-xl opacity-75 max-w-2xl mx-auto leading-relaxed">
          مرحباً بك في منصة تتكيف مع المشاعر البشرية. استكشف المكتبة التعليمية، وجرّب أدوات تحليل المشاعر التفاعلية، وتحدث مع الذكاء الاصطناعي المتعاطف.
        </motion.p>
      </div>

      <motion.div layout className="pt-8 w-full max-w-4xl">
        <div className="text-center mb-6 opacity-70 flex justify-center items-center gap-2">
          <Smile className={cn("w-4 h-4 transition-colors duration-1000", theme.textAccent)} />
          <span className="text-sm tracking-widest uppercase font-mono">حالة النظام العاطفية الحالية</span>
        </div>
        
        <motion.div layout className="flex flex-wrap justify-center gap-3">
          {EMOTIONS.map((e) => (
            <button
              key={e}
              onClick={() => setEmotion(e)}
              className={cn(
                "px-6 py-3 rounded-xl font-medium transition-all duration-1000 ease-out capitalize text-sm border",
                emotion === e
                  ? cn("shadow-[0_0_20px_rgba(255,255,255,0.05)]", theme.glow, theme.borderActive, theme.textAccent)
                  : cn("bg-white/5 border-white/5 text-slate-400 opacity-60 hover:opacity-100", theme.borderHover)
              )}
            >
              {emotionTranslations[e]}
            </button>
          ))}
        </motion.div>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-16">
        <Link to="/library" className={cn("p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur transition-all duration-700 ease-in-out flex flex-col justify-between group", theme.textColor, theme.borderHover)}>
          <div>
            <h3 className={cn("text-xl font-bold mb-2 transition-colors duration-700", "group-hover:" + theme.textAccent.split(' ')[0])}>المكتبة الرقمية</h3>
            <p className="opacity-80 text-sm text-slate-400">اقرأ عن مفاهيم وأساسيات ثورة الحوسبة العاطفية.</p>
          </div>
          <ArrowRight className={cn("w-5 h-5 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-700 rtl:-scale-x-100 translate-x-4 rtl:-translate-x-4 group-hover:translate-x-0 rtl:group-hover:translate-x-0", theme.textAccent)} />
        </Link>

        <Link to="/tools" className={cn("p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur transition-all duration-700 ease-in-out flex flex-col justify-between group", theme.textColor, theme.borderHover)}>
          <div>
            <h3 className={cn("text-xl font-bold mb-2 transition-colors duration-700", "group-hover:" + theme.textAccent.split(' ')[0])}>الأدوات التفاعلية</h3>
            <p className="opacity-80 text-sm text-slate-400">اختبر تحليل المشاعر الفوري باستخدام النص، الوجه، والصوت.</p>
          </div>
          <ArrowRight className={cn("w-5 h-5 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-700 rtl:-scale-x-100 translate-x-4 rtl:-translate-x-4 group-hover:translate-x-0 rtl:group-hover:translate-x-0", theme.textAccent)} />
        </Link>
        
        <Link to="/simulation" className={cn("p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur transition-all duration-700 ease-in-out flex flex-col justify-between group", theme.textColor, theme.borderHover)}>
          <div>
            <h3 className={cn("text-xl font-bold mb-2 transition-colors duration-700", "group-hover:" + theme.textAccent.split(' ')[0])}>المحاكاة: الذكاء العاطفي</h3>
            <p className="opacity-80 text-sm text-slate-400">تحدث مع مساعد افتراضي متعاطف يكيف نبرته لتلائم حالتك المزاجية.</p>
          </div>
          <ArrowRight className={cn("w-5 h-5 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-700 rtl:-scale-x-100 translate-x-4 rtl:-translate-x-4 group-hover:translate-x-0 rtl:group-hover:translate-x-0", theme.textAccent)} />
        </Link>
      </motion.div>
    </motion.div>
  );
};

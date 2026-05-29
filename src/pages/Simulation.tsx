import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEmotion } from '../contexts/EmotionContext';
import { ChatMessage, emotionTranslations, Emotion } from '../types';
import { cn } from '../components/Layout';
import { Send, Bot, User, Sparkles, BookOpen, MessageCircle } from 'lucide-react';
import Webcam from 'react-webcam';

const ParticleSystem = ({ emotion, theme }: { emotion: Emotion, theme: any }) => {
  const getEmotionConfig = () => {
    switch(emotion) {
      case 'angry': return { count: 35, speed: 4, scale: [0.5, 1.8, 0.5], spread: 60 };
      case 'happy': return { count: 25, speed: 2, scale: [1, 2.5, 1], spread: 45 };
      case 'sad': return { count: 12, speed: 0.5, scale: [0.5, 1, 0.5], spread: 20 };
      case 'fearful': return { count: 40, speed: 3.5, scale: [0.2, 0.6, 0.2], spread: 65 };
      case 'surprised': return { count: 25, speed: 2.5, scale: [1, 3.5, 1], spread: 35 };
      case 'calm': return { count: 15, speed: 0.3, scale: [1, 1.8, 1], spread: 15 };
      case 'disgusted': return { count: 15, speed: 1.2, scale: [0.5, 1.2, 0.5], spread: 25 };
      default: return { count: 18, speed: 1, scale: [0.5, 1.5, 0.5], spread: 30 };
    }
  };

  const config = getEmotionConfig();
  
  const particles = React.useMemo(() => {
    return Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
    }));
  }, []); 
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-2xl z-0 transition-opacity duration-1000">
       <div className="absolute inset-0 backdrop-blur-[2px] z-10" />
       {particles.slice(0, config.count).map((p, i) => (
          <motion.div
             key={p.id}
             className="absolute rounded-full mix-blend-screen"
             style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                backgroundColor: theme.particleColors[i % theme.particleColors.length],
                filter: 'blur(2px)',
             }}
             animate={{
                y: [0, -Math.random() * config.spread - 30],
                x: [0, (Math.random() - 0.5) * config.spread * 1.5],
                scale: config.scale,
                opacity: [0, 0.8, 0]
             }}
             transition={{
                duration: (Math.random() * 2 + 2) / config.speed,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2
             }}
          />
       ))}
    </div>
  );
};

const ChatSimulation = ({ messages, setMessages }: any) => {
  const { theme, emotion } = useEmotion();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages((prev: any) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({
            history: messages,
            message: userMsg.content,
            currentEmotion: emotion
         })
      });
      const data = await res.json();
      
      if (data.reply) {
         setMessages((prev: any) => [...prev, {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: data.reply
         }]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col relative z-10 w-full h-full">
      <div ref={scrollRef} className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 scroll-smooth">
        <AnimatePresence initial={false}>
          {messages.map((msg: any) => (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4 }}
              key={msg.id}
              className={cn(
                "flex items-start gap-3 max-w-[80%]",
                msg.role === 'user' ? "mr-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-1000",
                msg.role === 'user' ? "bg-[#0a0a0c]/80 border-slate-700 text-slate-300" : cn(theme.accent, theme.borderActive, "text-white shadow-lg")
              )}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className={cn(
                "px-4 py-3 rounded-2xl text-[14px] leading-relaxed transition-all duration-1000",
                msg.role === 'user' 
                  ? "bg-[#0a0a0c]/80 text-slate-200 border border-slate-700/50 rounded-tl-none shadow-sm" 
                  : cn("bg-white/5 text-slate-200 border rounded-tr-none shadow-[0_0_15px_rgba(0,0,0,0.5)]", theme.borderActive)
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-3">
               <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white border transition-all duration-1000", theme.accent, theme.borderActive)}>
                  <Bot className="w-4 h-4" />
               </div>
               <div className={cn("px-4 py-3 rounded-2xl bg-white/5 border rounded-tr-none flex gap-1 shadow-sm transition-all duration-1000", theme.borderActive)}>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce delay-75" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce delay-150" />
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-white/5 border-t border-white/10 backdrop-blur-md">
        <form onSubmit={sendMessage} className="relative flex items-center group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="تحدث مع أورا..."
            className={cn("w-full bg-[#0a0a0c]/50 text-white pr-4 pl-12 py-3 rounded-xl border border-white/10 focus:outline-none placeholder:text-slate-600 text-sm transition-all duration-700 focus:ring-1", theme.borderActive.replace('border', 'focus:ring'), theme.borderActive.replace('border', 'focus:border'))}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={cn(
              "absolute left-2 p-2 rounded-lg transition-all duration-500 rtl:-scale-x-100",
              !input.trim() || isLoading ? "text-slate-600" : cn("hover:bg-white/10", theme.textAccent)
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

const storySegments = [
  "كانت الليلة هادئة، والغيوم تتسابق في السماء المظلمة لتحجب ضوء القمر...",
  "كنت تقف أمام المنزل الخشبي القديم، الذي تفوح منه رائحة الخشب الرطب وذكريات منسية...",
  "فجأة، سُمع صوت خطوات خافتة تقترب من خلف الباب! صوت يكسر الصمت الثقيل...",
  "توقفت الخطوات فجأة... وساد صمت مخيف، وكأن شخصاً يترقب من الداخل...",
  "امتدت يدك نحو مقبض الباب البارد، صرير المفصلات الصدئة انطلق محذراً من الدخول...",
  "خلف الباب... لم يكن هناك أحد، فقط هواء بارد يلامس الوجه برتابة...",
  "لكن من الأعلى... همسة ضعيفة جاءت تقول: \"هل رجعت أخيراً...؟\"",
  "تجمدت في مكانك، الأنفاس تلهث والصمت يطبق على المكان مرة أخرى...",
  "وعندما استدرت ببطء، لمحت ظلاً طويلاً يتلاشى في الزاوية المظلمة للغرفة...",
  "تستمر القصة في عالم مجهول، والنهاية تعتمد على خطواتك التالية..."
];

const AdaptiveStory = () => {
  const { theme, emotion, setEmotion } = useEmotion();
  const [currentSegment, setCurrentSegment] = useState(0);
  const [displayedSegments, setDisplayedSegments] = useState<string[]>([storySegments[0]]);
  const webcamRef = useRef<Webcam>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [displayedSegments]);

  // Face Analysis Loop
  useEffect(() => {
    const capture = async () => {
      if (!webcamRef.current) return;
      const imageSrc = webcamRef.current.getScreenshot();
      if (!imageSrc) return;

      try {
        const res = await fetch('/api/analyze/image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: imageSrc }),
        });
        const data = await res.json();
        if (data.emotion) {
          setEmotion(data.emotion);
        }
      } catch (e) {
        console.error("Story emotion sync error", e);
      }
    };

    const interval = setInterval(capture, 5000); 
    return () => clearInterval(interval);
  }, [setEmotion]);

  // Adaptive Pacing Engine
  useEffect(() => {
    let intervalTime = 3000; 

    switch(emotion) {
      case 'neutral': 
      case 'sad':
        intervalTime = 1500; 
        break;
      case 'fearful':
      case 'angry':
        intervalTime = 4000; 
        break;
      case 'surprised':
      case 'happy':
      case 'disgusted':
      case 'calm':
        intervalTime = 3000; 
        break;
    }

    const timer = setInterval(() => {
      setCurrentSegment(prev => {
        if (prev < storySegments.length - 1) {
          const next = prev + 1;
          setDisplayedSegments(ds => {
            if (ds.includes(storySegments[next])) return ds;
            return [...ds, storySegments[next]];
          });
          return next;
        }
        return prev;
      });
    }, intervalTime);
    
    return () => clearInterval(timer);
  }, [emotion]);

  return (
    <div className="flex-1 flex flex-col relative z-10 w-full h-full p-4 sm:p-6">
      <div className="absolute top-4 left-4 z-20 w-28 h-20 rounded-lg overflow-hidden border border-white/10 opacity-30 hover:opacity-100 transition-opacity">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={{ facingMode: "user" }}
          className="w-full h-full object-cover scale-x-[-1]"
        />
        <div className="absolute bottom-0 left-0 right-0 py-0.5 text-[10px] bg-black/80 text-white px-1 text-center truncate">
           {emotionTranslations[emotion]}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-8 pt-20 pb-8 scroll-smooth pr-1 sm:pr-2">
        <AnimatePresence>
          {displayedSegments.map((text, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={cn("text-lg md:text-xl leading-relaxed font-medium tracking-wide drop-shadow-md text-center max-w-2xl mx-auto transition-colors duration-1000", theme.textAccent)}
            >
              {text}
            </motion.p>
          ))}
        </AnimatePresence>
        {currentSegment === storySegments.length - 1 && (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="text-center pt-8">
              <span className={cn("px-6 py-2 rounded-full border bg-white/5 opacity-70", theme.borderActive)}>
                -- النهاية --
              </span>
           </motion.div>
        )}
      </div>
    </div>
  );
};

export const Simulation: React.FC = () => {
  const { theme, emotion } = useEmotion();
  const [activeTab, setActiveTab] = useState<'chat' | 'story'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: '1',
    role: 'assistant',
    content: "مرحباً! أنا 'أورا'، مُساعدتك الافتراضية المتعاطفة. كيف تشعر اليوم؟"
  }]);

  return (
    <motion.div layout className="max-w-4xl mx-auto h-[calc(100vh-14rem)] min-h-[500px] flex flex-col pt-4 px-2 sm:px-0">
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex flex-wrap justify-center items-center gap-2">
           <Sparkles className={cn("w-6 h-6 transition-colors duration-1000", theme.textAccent)} />
           <span>محاكاة الحوسبة العاطفية</span>
        </h1>
        <p className="opacity-70 mt-1 text-sm transition-colors duration-1000">
           تتغير نبرة "أورا" ووتيرة القصة بناءً على حالتك العاطفية المكتشفة ({emotionTranslations[emotion] || emotion}).
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-4">
        {(['chat', 'story'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border",
              activeTab === tab 
                ? cn("bg-white/10 shadow-sm text-white", theme.borderActive)
                : "border-transparent text-slate-400 hover:text-white"
            )}
          >
            {tab === 'chat' && <MessageCircle className="w-4 h-4" />}
            {tab === 'story' && <BookOpen className="w-4 h-4" />}
            <span>{tab === 'chat' ? 'المحادثة' : 'القصة التكيفية'}</span>
          </button>
        ))}
      </div>

      <motion.div layout className={cn("flex-1 relative bg-white/5 backdrop-blur rounded-2xl border shadow-sm overflow-hidden flex flex-col transition-all duration-1000", theme.borderActive)}>
        <ParticleSystem emotion={emotion} theme={theme} />
        {activeTab === 'chat' ? (
           <ChatSimulation messages={messages} setMessages={setMessages} />
        ) : (
           <AdaptiveStory />
        )}
      </motion.div>
    </motion.div>
  );
};

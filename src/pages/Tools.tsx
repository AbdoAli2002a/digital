import React, { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';
import { useEmotion, emotionThemes } from '../contexts/EmotionContext';
import { Emotion, emotionTranslations, emotionTips } from '../types';
import { cn } from '../components/Layout';
import { Type, Camera, Mic, Loader2, Play, Square, Lightbulb, PieChart as PieChartIcon, Wind, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const RelaxationMode = () => {
  const { theme, setEmotion } = useEmotion();
  const [phase, setPhase] = useState<'شهيق' | 'زفير'>('شهيق');

  useEffect(() => {
    const cycle = setInterval(() => {
      setPhase(p => p === 'شهيق' ? 'زفير' : 'شهيق');
    }, 4000);
    return () => clearInterval(cycle);
  }, []);

  useEffect(() => {
    // Optionally automatically set to calm after some relax time
    const calmTimer = setTimeout(() => {
       setEmotion('calm');
    }, 12000); // 12 seconds of breathing
    return () => clearTimeout(calmTimer);
  }, [setEmotion]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-16 space-y-12">
      <motion.div
        animate={{
          scale: phase === 'شهيق' ? 1.5 : 1,
          opacity: phase === 'شهيق' ? 0.8 : 0.4
        }}
        transition={{ duration: 4, ease: "easeInOut" }}
        className={cn("w-32 h-32 rounded-full blur-xl flex items-center justify-center relative", theme.accent)}
      >
        <div className="absolute inset-0 bg-white/20 rounded-full mix-blend-overlay" />
      </motion.div>
      <div className="text-center z-10 absolute pointer-events-none mb-12">
        <motion.p
           key={phase}
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           exit={{ opacity: 0, scale: 1.1 }}
           transition={{ duration: 0.5 }}
           className="text-3xl font-light text-white tracking-widest"
        >
           {phase}
        </motion.p>
      </div>
      <p className="text-sm text-slate-400 mt-8">تنفس ببطء وعمق لاستعادة هدوئك. سيتم ضبط الحالة إلى "هادئ" تلقائياً.</p>
    </motion.div>
  );
};

export const Tools: React.FC = () => {
  const { theme, setEmotion, emotion, emotionHistory } = useEmotion();
  const [activeTab, setActiveTab] = useState<'text' | 'face' | 'voice' | 'relax'>('text');

  const chartData = Object.entries(emotionHistory)
    .filter(([_, count]) => count > 0)
    .map(([key, value]) => ({
      name: emotionTranslations[key as Emotion],
      value,
      color: emotionThemes[key as Emotion].particleColors[0]
    }));

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">الأدوات التفاعلية</h1>
        <p className="opacity-80 max-w-2xl mx-auto mt-2">
          اختبر الحوسبة العاطفية في الوقت الفعلي. تقوم هذه الأدوات بتحليل مدخلاتك واكتشاف السياق العاطفي باستخدام الذكاء الاصطناعي.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8 flex flex-col">
          <div className="flex justify-center gap-4 flex-wrap">
            {(['text', 'face', 'voice', 'relax'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-3 rounded-xl font-medium transition-all capitalize flex items-center gap-2 text-sm border duration-1000",
                  activeTab === tab
                    ? cn("shadow-[0_0_20px_rgba(255,255,255,0.05)]", theme.glow, theme.borderActive, theme.textAccent)
                    : cn("bg-white/5 border-white/5 text-slate-400 opacity-60 hover:opacity-100", theme.borderHover)
                )}
              >
                {tab === 'text' && <Type className="w-4 h-4" />}
                {tab === 'face' && <Camera className="w-4 h-4" />}
                {tab === 'voice' && <Mic className="w-4 h-4" />}
                {tab === 'relax' && <Wind className="w-4 h-4" />}
                <span>{tab === 'text' ? 'النص' : tab === 'face' ? 'الوجه' : tab === 'voice' ? 'الصوت' : 'استرخاء'}</span>
              </button>
            ))}
          </div>

          <motion.div layout className={cn("bg-white/5 backdrop-blur rounded-2xl p-6 sm:p-8 min-h-[400px] border shadow-sm relative overflow-hidden flex flex-col justify-center transition-all duration-1000", theme.borderActive)}>
            <div className="absolute top-4 rtl:left-6 ltr:right-6 text-xs flex items-center gap-2 transition-colors duration-1000 z-10">
               <span className="opacity-60 font-mono">تم اكتشاف:</span>
               <span className={cn("font-bold underline capitalize transition-colors duration-1000", theme.textAccent)}>{emotionTranslations[emotion] || emotion}</span>
            </div>
            
            {activeTab === 'text' && <TextAnalysis />}
            {activeTab === 'face' && <FaceAnalysis />}
            {activeTab === 'voice' && <VoiceAnalysis />}
            {activeTab === 'relax' && <RelaxationMode />}

            {activeTab !== 'relax' && (
              <motion.div 
                 layout
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5 }}
                 className={cn("mt-12 p-5 rounded-2xl border bg-black/40 backdrop-blur-sm transition-all duration-1000 relative z-10", theme.borderActive)}
              >
                 <div className="flex items-center gap-3 mb-2">
                    <Lightbulb className={cn("w-5 h-5 transition-colors duration-1000", theme.textAccent)} />
                    <h3 className="font-semibold text-white">تلميحة للإنتاجية</h3>
                 </div>
                 <p className="text-sm leading-relaxed text-slate-300">
                    {emotionTips[emotion]}
                 </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        <div className="lg:col-span-1 flex flex-col gap-8">
          <motion.div layout className={cn("bg-white/5 backdrop-blur rounded-2xl p-6 border shadow-sm flex-1 flex flex-col transition-all duration-1000", theme.borderActive)}>
            <div className="flex items-center gap-3 mb-6">
              <PieChartIcon className={cn("w-5 h-5 transition-colors duration-1000", theme.textAccent)} />
              <h3 className="font-semibold text-white text-lg">توزيع المشاعر</h3>
            </div>
            
            <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0a0c', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center opacity-50 space-y-2">
                  <PieChartIcon className="w-8 h-8 mx-auto" />
                  <p className="text-sm">لم يتم اکتشاف أي مشاعر بعد</p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div layout className={cn("bg-white/5 backdrop-blur rounded-2xl p-6 border shadow-sm flex-1 flex flex-col transition-all duration-1000", theme.borderActive)}>
            <div className="flex items-center gap-3 mb-6">
              <Activity className={cn("w-5 h-5 transition-colors duration-1000", theme.textAccent)} />
              <h3 className="font-semibold text-white text-lg">خريطة المشاعر الحرارية</h3>
            </div>
            
            <div className="flex-1 flex flex-col justify-center relative">
              {chartData.length > 0 ? (
                <div className="flex flex-col gap-3 w-full">
                  {chartData.map((d, i) => {
                    const maxValue = Math.max(...chartData.map(c => c.value), 1);
                    const intensity = d.value / maxValue; // 0 to 1 ratio
                    return (
                      <div key={i} className="flex items-center justify-between text-xs gap-4">
                        <span className="w-16 truncate opacity-80">{d.name}</span>
                        <div className="flex gap-1 flex-1 h-3">
                            {[0.2, 0.4, 0.6, 0.8, 1.0].map((threshold, idx) => {
                              const opacity = intensity >= threshold ? 1 : (intensity > threshold - 0.2 ? 0.5 : 0.1);
                              return (
                                <div 
                                  key={idx} 
                                  className="flex-1 rounded-sm transition-all duration-1000"
                                  style={{ backgroundColor: d.color, opacity }}
                                />
                              );
                            })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center opacity-50 space-y-2">
                  <Activity className="w-8 h-8 mx-auto" />
                  <p className="text-sm">لم يتم تسجيل نشاط بعد</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// --- Subcomponents ---

const TextAnalysis = () => {
  const { setEmotion, theme } = useEmotion();
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyze = async () => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (data.emotion) {
        setEmotion(data.emotion);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl mx-auto pt-8 w-full">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">تحليل مشاعر النص</h2>
        <p className="opacity-70 text-sm">اكتب جملة أو فقرة، وسيقوم الذكاء الاصطناعي بتحديد النبرة العاطفية.</p>
      </div>
      
      <textarea
        className="w-full p-4 rounded-xl resize-none bg-white/5 border border-white/10 text-slate-100 focus:outline-none focus:border-indigo-500/50 placeholder:text-slate-500 text-sm"
        rows={5}
        placeholder="أنا أشعر بالسعادة الغامرة اليوم لأن الشمس مشرقة وكل شيء يسير على ما يرام!"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <div className="flex justify-end">
        <motion.button
          onClick={analyze}
          disabled={isAnalyzing || text.length === 0}
          animate={{ scale: isAnalyzing ? 1 : [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          whileHover={{ scale: 1.05 }}
          className={cn(
            "px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm",
            isAnalyzing ? "opacity-50 cursor-not-allowed" : "hover:border-white/50",
            theme.accent,
            "text-white border border-transparent"
          )}
        >
          {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>تحليل المشاعر</span>}
        </motion.button>
      </div>
    </motion.div>
  );
};

const FaceAnalysis = () => {
  const { setEmotion, theme } = useEmotion();
  const webcamRef = useRef<Webcam>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const capture = useCallback(async () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) return;

    setIsAnalyzing(true);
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
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  }, [webcamRef, setEmotion]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl mx-auto pt-8 flex flex-col items-center w-full">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">التعرف على تعابير الوجه</h2>
        <p className="opacity-70 mb-4 text-sm">اسمح بالوصول إلى الكاميرا والتقط صورة لتحليل تعابير وجهك.</p>
      </div>
      
      <div className="rounded-2xl overflow-hidden border-4 border-white/10 bg-black aspect-video w-full max-w-lg relative flex items-center justify-center">
         <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={{ facingMode: "user" }}
          className="w-full h-full object-cover scale-x-[-1]"
        />
        {isAnalyzing && (
          <div className="absolute inset-0 bg-[#0a0a0c]/80 flex items-center justify-center backdrop-blur-sm">
             <Loader2 className="w-12 h-12 text-indigo-400 animate-spin" />
          </div>
        )}
      </div>
      
      <motion.button
        onClick={capture}
        disabled={isAnalyzing}
        animate={{ scale: isAnalyzing ? 1 : [1, 1.03, 1] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        whileHover={{ scale: 1.05 }}
        className={cn(
          "px-8 py-3 rounded-xl font-bold transition-colors flex items-center gap-2 text-white text-sm border border-transparent",
          isAnalyzing ? "opacity-50 cursor-not-allowed" : "hover:border-white/50",
          theme.accent
        )}
      >
        <Camera className="w-5 h-5" />
        <span>تحليل الوجه</span>
      </motion.button>
    </motion.div>
  );
};

const VoiceAnalysis = () => {
  const { setEmotion, theme } = useEmotion();
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        
        // Convert Blob to Base64
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setIsAnalyzing(true);
          try {
            const res = await fetch('/api/analyze/audio', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ audioBase64: base64Audio }),
            });
            const data = await res.json();
            if (data.emotion) setEmotion(data.emotion);
          } catch (e) {
            console.error(e);
          } finally {
            setIsAnalyzing(false);
          }
        };

        // Stop all tracks to release mic
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied", err);
      alert("Microphone access is required for this feature.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl mx-auto pt-8 flex flex-col items-center w-full">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">اكتشاف المشاعر من الصوت</h2>
        <p className="opacity-70 mb-8 text-sm">قم بتسجيل مقطع صوتي قصير. سيقوم الذكاء الاصطناعي بتحليل نبرة صوتك وكلماتك.</p>
      </div>
      
      <div className="relative">
         {isRecording && (
            <motion.div 
               animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }} 
               transition={{ repeat: Infinity, duration: 2 }}
               className={cn("absolute inset-0 rounded-full", theme.accent)} 
            />
         )}
         <motion.button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isAnalyzing}
          animate={{ scale: isAnalyzing || isRecording ? 1 : [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          whileHover={{ scale: 1.08 }}
          className={cn(
            "w-24 h-24 rounded-full font-bold transition-colors flex flex-col items-center justify-center gap-1 text-white relative z-10 border border-transparent",
            isAnalyzing ? "opacity-50 cursor-not-allowed" : "hover:border-white/50",
            isRecording ? "bg-rose-600 animate-pulse shadow-[0_0_20px_rgba(225,29,72,0.6)]" : theme.accent
          )}
        >
          {isAnalyzing ? (
            <Loader2 className="w-8 h-8 animate-spin" />
          ) : isRecording ? (
            <>
              <Square className="w-6 h-6 fill-white" />
              <span className="text-xs">إيقاف</span>
            </>
          ) : (
            <>
              <Mic className="w-6 h-6" />
              <span className="text-xs">تسجيل</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

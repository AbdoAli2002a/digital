import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { useEmotion } from '../contexts/EmotionContext';
import { cn } from '../components/Layout';
import { BookOpen, Layers, CheckCircle2, XCircle, Brain, RefreshCw, FileText, Play, Square, Pause, Volume2 } from 'lucide-react';

const arabicContent = `
## 🌟 مدخل إلى عالم الذكاء الاصطناعي
تخيل لو أن الآلات تمتلك عقلاً قادراً على التعلم والتفكير كما نفعل نحن! هذا باختصار هو **الذكاء الاصطناعي (AI)**. 
هو فرع رائع من علوم الحاسب، يهدف إلى منح الأجهزة القدرة على محاكاة الإدراك البشري، مما يسمح لها بالتعلم، اتخاذ القرارات، وحتى التطور ذاتياً بمرور الوقت، تماماً كما لو أنها تستوعب وتعالج المعلومات!

---

## 🎯 لماذا نطور الذكاء الاصطناعي؟ (الأهداف)
الذكاء الاصطناعي لم يُخلق من فراغ، بل وُجد لخدمتنا نحن البشر! وتدور أهدافه حول جعل حياتنا أسهل وأكثر ابتكاراً:
*   **🧠 فهم الدماغ البشري بشكل أعمق:** يحاول فك شفرة الطريقة التي نفكر بها، ليجعل الآلات قادرة على تحليل المشكلات وحلها استناداً إلى المنطق البشري.
*   **⚡ قرارات أسرع وأذكى:** يساعد الشركات والمؤسسات على تقليل المخاطر وتحليل كميات هائلة من البيانات في لحظات.
*   **🤝 صديق في العمل (وليس بديلاً):** هدفه هو مساعدتنا في تعزيز إنتاجيتنا وإنجاز المهام بشكل أسرع، لنتفرغ نحن للإبداع والابتكار.
*   **🧩 التعلم من التجارب:** برمجة أنظمة لا تحفظ الأوامر فقط، بل تتطور وتتعلم من المواقف السابقة لتجنب الأخطاء واتخاذ قرارات دقيقة.

---

## ✨ كيف يغير الذكاء الاصطناعي حياتنا؟ (المميزات)
ببساطة، الذكاء الاصطناعي أصبح جزءاً لا يتجزأ من يومنا، وهذه بعض من مزاياه المذهلة:
1.  **📱 في جيبك دائماً:** هاتفك الذكي وتطبيقاته اليومية هي أكبر دليل على اندماج هذا الذكاء لتسهيل وتيسير تفاصيل حياتنا.
2.  **💬 خدمة لا تنام:** المساعدون الافتراضيون (Chatbots) متواجدون على مدار الساعة لخدمة العملاء بسرعة ودقة وبجميع اللغات.
3.  **🛡️ الحماية والأمان المتقدم:** يراقب المنشآت ويحمي الحسابات من الاختراق والأنشطة المشبوهة بفضل التحليل الذكي للبيانات.
4.  **🧑‍🚒 المهام الخطرة:** يقوم نيابة عنا بالأعمال الشاقة جداً والمحفوفة بالمخاطر كالمشاركة في مهام الإنقاذ أثناء الكوارث الطبيعية.
5.  **⏳ سرعة لا تتأثر بالتعب:** أداء المهام الروتينية والمعقدة بإنتاجية عالية واتساق يفوق قدرة البشر.

---

## 🎓 الذكاء الاصطناعي في فصولنا الدراسية (التعليم)
قد يظن البعض أن التكنولوجيا ستحل محل المعلم، وهذا **غير صحيح إطلاقاً!** بل هو مجرد أداة سحرية تساعد في بناء بيئة تعليمية تلائم وتلبي احتياجات كل طالب:
*   **شريك داعم للمعلم:** يعمل الذكاء الاصطناعي جنباً إلى جنب مع المعلم للارتقاء بالعملية التعليمية وتطوير قدراته.
*   **توفير الجهد والوقت:** يقلل من الوقت الضائع في التصحيح والمتابعة الإدارية، ليُكرس المعلم وقتاً أطول للتفاعل الفعال مع طلابه.
*   **التعلم المخصص والمكيف:** يصمم محتوى وطرق تعليمية تتكيف وتتناغم مع متطلبات ومستويات كل طالب على حدة لتقديم تجربة مثالية.
*   **التركيز على تنمية الإنسان:** حيث يتفرغ المعلم لتعزيز القیم، والأخلاق، والتواصل الاجتماعي الذي لا تستطيع أي آلة تعويضه!

---

## 🤝 المعلم وتكنولوجيا المستقبل
في عصرنا الحالي، وجب إعداد معلمين قادرين على توجيه وقيادة هذه الأدوات بمرونة وكفاءة! الذكاء الاصطناعي موجود الآن ليجعل العملية التعليمية أكثر احترافية وسرعة وكفاءة. 
المعلم الذكي يتعامل مع هذه التكنولوجيا كـ "مساعد" لتوصيل المعلومات بطرق مشوقة، إجراء التقييمات اللحظية، ومتابعة تقدم الطلاب. **إنها بلا شك علاقة تكامل رائعة، مبنية على سرعة الآلة وإنسانية وحكمة المعلم!**
`;

const concepts = [
  { term: "الذكاء الاصطناعي (AI)", def: "قدرة الآلات على التعلم، اتخاذ القرارات، ومحاكاة الإدراك البشري." },
  { term: "المساعد الافتراضي", def: "خدمة ذكية متواجدة على مدار الساعة مثل Chatbot لخدمة العملاء بسرعة." },
  { term: "التعلم المخصص", def: "تصميم محتوى تعليمي يتكيف مع مستوى واحتياجات كل طالب على حدة بفضل الذكاء الاصطناعي." },
  { term: "العلاقة مع المعلم", def: "الذكاء الاصطناعي هو شريك ومساعد يوفر وقت المعلم ويتيح له التركيز على بناء الإنسان." }
];

const Flashcards = () => {
  const { theme } = useEmotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex((prev) => (prev + 1) % concepts.length), 150);
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 space-y-8 max-w-lg mx-auto">
      <div className="text-center mb-4">
         <h3 className="text-2xl font-bold">بطاقات المفاهيم</h3>
         <p className="text-sm opacity-70 mt-2">انقر على البطاقة لقلبها وقراءة التعريف</p>
      </div>

      <div 
        className="relative w-full h-64 perspective-1000 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-full relative"
        >
          {/* Front */}
          <div 
            style={{ backfaceVisibility: "hidden" }}
            className={cn("absolute inset-0 bg-white/10 backdrop-blur-md rounded-2xl border flex items-center justify-center p-8 text-center", theme.borderActive)}
          >
            <h4 className={cn("text-3xl font-bold tracking-tight transition-colors duration-1000", theme.textAccent)}>
              {concepts[currentIndex].term}
            </h4>
          </div>

          {/* Back */}
          <div 
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className={cn("absolute inset-0 bg-indigo-950/40 backdrop-blur-md rounded-2xl border flex flex-col items-center justify-center p-8 text-center shadow-[0_0_30px_rgba(255,255,255,0.05)]", theme.borderActive)}
          >
            <p className="text-xl leading-relaxed text-slate-200">
              {concepts[currentIndex].def}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-sm rounded-full bg-white/10 px-4 py-1 font-mono">
          {currentIndex + 1} / {concepts.length}
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); nextCard(); }}
          className={cn("px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors", theme.accent, "text-white hover:opacity-80")}
        >
          البطاقة التالية <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const quizQuestions = [
  {
    question: "ما هو الهدف الأساسي من الذكاء الاصطناعي كما ذُكر في المكتبة؟",
    options: ["استبدال البشر في العمل", "فهم الدماغ البشري وجعل حياتنا أسهل", "صناعة ألعاب الفيديو", "تدمير العالم"],
    correct: 1,
    explanation: "الذكاء الاصطناعي وُجد لخدمة البشر، وفهم الدماغ البشري، وجعل المهام أسرع وأكثر ابتكاراً."
  },
  {
    question: "كيف يؤثر الذكاء الاصطناعي في التعليم؟",
    options: ["يحل محل المعلم تماماً", "يقلل من أهمية الفصول الدراسية", "يعمل كشريك داعم للمعلم ويوفر تجربة تعلم مخصصة", "لا يؤثر على التعليم"],
    correct: 2,
    explanation: "الذكاء الاصطناعي يعمل جنباً إلى جنب مع المعلم ويصمم محتوى ملائماً لمستوى كل طالب."
  },
  {
    question: "العلاقة بين المعلم والذكاء الاصطناعي هي علاقة:",
    options: ["تنافسية", "تكامل وتساعد على الإبداع", "إلغاء أحدهما للآخر", "مستقلة تماماً"],
    correct: 1,
    explanation: "هي علاقة تكامل مبنية على سرعة الآلة وحكمة وإنسانية المعلم."
  }
];

const TextReader = ({ content }: { content: string }) => {
  const { theme, emotion } = useEmotion();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handlePlayPause = () => {
    if (isPlaying && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } else if (isPlaying && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      const textToRead = content.replace(/[*#\\-]/g, '').trim(); 
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'ar-SA';
      
      let rate = 1;
      if (['happy', 'surprised', 'angry'].includes(emotion)) rate = 1.2;
      else if (['sad', 'fearful', 'calm'].includes(emotion)) rate = 0.8;
      
      utterance.rate = rate;

      utterance.onend = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
      setIsPaused(false);
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-white/5 border mb-8 transition-all duration-1000", theme.borderActive)} dir="rtl">
       <div className="flex items-center gap-2 ml-auto">
          <Volume2 className={cn("w-5 h-5", theme.textAccent)} />
          <span className="text-sm font-semibold text-slate-200">القارئ الصوتي (TTS)</span>
       </div>
       <div className="flex items-center gap-3">
         <span className="text-xs bg-[#0a0a0c] px-3 py-1.5 rounded-full border border-white/10 text-slate-400">
           سرعة القراءة: {['happy', 'surprised', 'angry'].includes(emotion) ? 'سريعة' : ['sad', 'fearful', 'calm'].includes(emotion) ? 'هادئة' : 'عادية'}
         </span>
         <button
           onClick={handlePlayPause}
           className={cn("px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-sm text-white", theme.accent, "hover:opacity-80")}
         >
           {isPlaying && !isPaused ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
           {isPlaying && !isPaused ? 'إيقاف مؤقت' : 'استماع للنص'}
         </button>
         {isPlaying && (
           <button
             onClick={handleStop}
             className="p-2 rounded-xl text-sm font-bold bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all border border-rose-500/30"
           >
             <Square className="w-4 h-4" />
           </button>
         )}
       </div>
    </div>
  );
};

const Quiz = () => {
  const { theme } = useEmotion();
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelected(index);
    setShowResult(true);
    if (index === quizQuestions[currentQ].correct) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowResult(false);
    setCurrentQ(q => q + 1);
  };

  const reset = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
  };

  if (currentQ >= quizQuestions.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
           <CheckCircle2 className="w-12 h-12 text-green-400" />
        </div>
        <h3 className="text-3xl font-bold">اكتمل الاختبار!</h3>
        <p className="text-lg opacity-80">نتيجتك: {score} من {quizQuestions.length}</p>
        <button 
          onClick={reset}
          className={cn("mt-6 px-8 py-3 rounded-xl font-bold transition-colors text-white", theme.accent, "hover:opacity-80")}
        >
          إعادة الاختبار
        </button>
      </div>
    );
  }

  const q = quizQuestions[currentQ];

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-8">
      <div className="flex justify-between items-center mb-8">
         <h3 className="text-2xl font-bold">اختبر معلوماتك</h3>
         <span className={cn("px-4 py-1 rounded-full text-sm font-bold bg-white/10", theme.textAccent)}>
           سؤال {currentQ + 1} من {quizQuestions.length}
         </span>
      </div>

      <div className={cn("bg-white/5 rounded-2xl p-8 border", theme.borderActive)}>
        <h4 className="text-xl font-medium leading-relaxed mb-6">{q.question}</h4>
        
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            let stateClass = "bg-white/5 border-white/10 hover:bg-white/10";
            if (showResult) {
              if (i === q.correct) stateClass = "bg-green-500/20 border-green-500/50 text-green-100";
              else if (i === selected) stateClass = "bg-rose-500/20 border-rose-500/50 text-rose-100";
              else stateClass = "bg-white/5 border-white/10 opacity-50";
            }

            return (
              <button
                key={i}
                disabled={showResult}
                onClick={() => handleSelect(i)}
                className={cn(
                  "w-full text-right px-6 py-4 rounded-xl border transition-all flex items-center justify-between",
                  stateClass
                )}
              >
                <span>{opt}</span>
                {showResult && i === q.correct && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                {showResult && i === selected && i !== q.correct && <XCircle className="w-5 h-5 text-rose-400" />}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className={cn(
               "p-6 rounded-2xl border flex flex-col sm:flex-row items-center gap-6 justify-between",
               selected === q.correct ? "bg-green-500/10 border-green-500/30" : "bg-rose-500/10 border-rose-500/30"
            )}
          >
            <p className="text-sm leading-relaxed flex-1">
               <strong>توضيح:</strong> {q.explanation}
            </p>
            <button 
              onClick={nextQuestion}
              className={cn("px-6 py-2 rounded-xl text-sm font-bold shrink-0 text-white transition-opacity hover:opacity-80", theme.accent)}
            >
              السؤال التالي
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Library: React.FC = () => {
  const { theme } = useEmotion();
  const [activeTab, setActiveTab] = useState<'read' | 'flashcards' | 'quiz'>('read');
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  return (
    <motion.div layout className="max-w-4xl mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center space-x-4">
          <motion.div layout className={cn("p-4 rounded-2xl bg-white/5 border border-white/10 shadow-sm transition-all duration-1000 rtl:ml-4", theme.borderActive)}>
            <BookOpen className={cn("w-8 h-8 transition-colors duration-1000", theme.textAccent)} />
          </motion.div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">المكتبة الرقمية</h1>
            <p className="text-sm opacity-80 mt-1 text-slate-400">أساسيات الذكاء الاصطناعي والحوسبة العاطفية</p>
          </div>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start md:self-auto">
           {(['read', 'flashcards', 'quiz'] as const).map(tab => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={cn(
                 "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                 activeTab === tab 
                   ? cn("bg-white/10 shadow-sm text-white", theme.textAccent)
                   : "text-slate-400 hover:text-white hover:bg-white/5"
               )}
             >
               {tab === 'read' && <FileText className="w-4 h-4" />}
               {tab === 'flashcards' && <Layers className="w-4 h-4" />}
               {tab === 'quiz' && <Brain className="w-4 h-4" />}
               <span>{tab === 'read' ? 'النص' : tab === 'flashcards' ? 'البطاقات' : 'الاختبار'}</span>
             </button>
           ))}
        </div>
      </div>

      <motion.div layout className={cn("bg-[#0a0a0c]/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm border transition-all duration-1000 min-h-[500px] relative", theme.borderActive)}>
        {activeTab === 'read' && (
          <div className="flex flex-col">
            <TextReader content={arabicContent} />
            <div dir="rtl" className={cn("prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-white prose-p:text-slate-300 prose-p:leading-relaxed prose-p:text-sm prose-li:text-slate-300 prose-li:text-sm transition-colors duration-1000", "[&_strong]:" + theme.textAccent.split(' ')[0])}>
              <ReactMarkdown components={{
                a: ({ node, ...props }) => {
                if (props.href?.startsWith('#modal-')) {
                   const keyword = props.href.replace('#modal-', '');
                   return (
                     <button
                       onClick={(e) => { e.preventDefault(); setActiveKeyword(keyword); }}
                       className={cn("px-2 mx-1 rounded bg-white/10 hover:bg-white/20 transition-colors inline-block no-underline font-bold text-white", theme.borderActive)}
                     >
                       {props.children}
                     </button>
                   );
                }
                return <a {...props} />;
              }
            }}>
              {arabicContent.replace(/الذكاء الاصطناعي \(AI\)/g, '[الذكاء الاصطناعي (AI)](#modal-ai)').replace(/المساعدون الافتراضيون \(Chatbots\)/g, '[المساعدون الافتراضيون (Chatbots)](#modal-chatbots)').replace(/التعلم المخصص والمكيف:/g, '[التعلم المخصص](#modal-personalized) والمكيف:')}
            </ReactMarkdown>
            </div>
          </div>
        )}
        {activeTab === 'flashcards' && <Flashcards />}
        {activeTab === 'quiz' && <Quiz />}

        <AnimatePresence>
          {activeKeyword && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                 onClick={() => setActiveKeyword(null)}
               />
               <motion.div
                 initial={{ opacity: 0, scale: 0.95, y: 20 }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 exit={{ opacity: 0, scale: 0.95, y: 20 }}
                 className={cn("bg-[#0a0a0c] rounded-2xl p-6 w-full max-w-lg relative z-10 border shadow-2xl", theme.borderActive)}
               >
                 <button onClick={() => setActiveKeyword(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
                   <XCircle className="w-6 h-6" />
                 </button>
                 
                 <div className="mb-6 mt-4 aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center relative">
                   <div className={cn("absolute inset-0 opacity-20 animate-pulse", theme.accent)} />
                   <div className="text-center z-10">
                     <Brain className={cn("w-12 h-12 mx-auto mb-2 opacity-80", theme.textAccent)} />
                     <p className="text-sm font-medium opacity-80">توضيح مرئي تفاعلي</p>
                   </div>
                 </div>
                 
                 <h3 className="text-2xl font-bold mb-2">
                   {activeKeyword === 'ai' && 'الذكاء الاصطناعي (AI)'}
                   {activeKeyword === 'chatbots' && 'المساعدون الافتراضيون (Chatbots)'}
                   {activeKeyword === 'personalized' && 'التعلم المخصص'}
                 </h3>
                 
                 <p className="text-slate-300 leading-relaxed text-sm mb-6">
                   {activeKeyword === 'ai' && 'يعتمد الذكاء الاصطناعي على الشبكات العصبية التي تحاكي طريقة عمل الدماغ البشري، للتعرف على الأنماط واتخاذ القرارات المعقدة.'}
                   {activeKeyword === 'chatbots' && 'تستطيع هذه البرامج فهم اللغة الطبيعية وتحليل نية المستخدم لتقديم إجابات سريعة ومترجمة لأكثر من 100 لغة في نفس اللحظة.'}
                   {activeKeyword === 'personalized' && 'يقوم النظام بتحليل استجابات الطالب وسرعته في الحل ليقوم بضبط صعوبة المحتوى بشكل مستمر بما يضمن أقصى استفادة.'}
                 </p>
               </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

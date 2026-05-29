export const EMOTIONS = [
  "happy",
  "sad",
  "angry",
  "fearful",
  "surprised",
  "neutral",
  "disgusted",
  "calm",
] as const;

export type Emotion = typeof EMOTIONS[number];

export const emotionTranslations: Record<Emotion, string> = {
  happy: "سعيد",
  sad: "حزين",
  angry: "غاضب",
  fearful: "خائف",
  surprised: "متفاجئ",
  neutral: "محايد",
  disgusted: "مشمئز",
  calm: "هادئ",
};

export const emotionTips: Record<Emotion, string> = {
  happy: "السعادة تزيد من إبداعك ومرونتك! استغل هذا الوقت في العصف الذهني أو بدء مشاريع جديدة.",
  sad: "الحزن قد يجعلك أكثر تركيزاً على التفاصيل الدقيقة. قد يكون وقتاً مناسباً للمراجعة الدقيقة أو التعديل.",
  angry: "الغضب يمنحك طاقة وحافزاً كبيراً. حاول توجيه هذه الطاقة نحو إنجاز المهام التي تحتاج قوة وحزم.",
  fearful: "الخوف يجعلك أكثر حذراً وانتباهاً للمخاطر. استغل ذلك في تدقيق الخطط وإصلاح الأخطاء المحتملة.",
  surprised: "الاندهاش يفتح عقلك لاستقبال أفكار جديدة! استكشف واستلهم حلولاً غير تقليدية لمهامك.",
  neutral: "الحالة المحايدة مثالية للتركيز والعمل العميق وإنجاز المهام التي تتطلب منطقاً بدون تشتت مشاعري.",
  disgusted: "قد تشعر بالنفور الآن، حاول أخذ استراحة قصيرة لتنظيف بيئة عملك وترتيبها لاستعادة تركيزك.",
  calm: "الهدوء حليفك الآن. إنه الوقت المثالي للتركيز، اتخاذ القرارات المهمة، وحل المشكلات المعقدة بحكمة.",
};

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

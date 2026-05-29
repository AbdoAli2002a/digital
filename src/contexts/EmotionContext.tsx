import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Emotion } from '../types';

interface EmotionTheme {
  primaryBg: string;
  secondaryBg: string;
  textColor: string;
  accent: string;
  glow: string;
  borderActive: string;
  borderHover: string;
  textAccent: string;
  particleColors: string[];
}

export const emotionThemes: Record<Emotion, EmotionTheme> = {
  happy: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.5)]',
    glow: 'bg-amber-500/20',
    borderActive: 'border-amber-500',
    borderHover: 'hover:border-amber-500/50',
    textAccent: 'text-amber-400',
    particleColors: ['#f59e0b', '#fbbf24', '#fcd34d'],
  },
  sad: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.5)]',
    glow: 'bg-blue-600/20',
    borderActive: 'border-blue-500',
    borderHover: 'hover:border-blue-500/50',
    textAccent: 'text-blue-400',
    particleColors: ['#2563eb', '#3b82f6', '#60a5fa'],
  },
  angry: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-rose-600 shadow-[0_0_20px_rgba(225,29,72,0.5)]',
    glow: 'bg-rose-600/20',
    borderActive: 'border-rose-500',
    borderHover: 'hover:border-rose-500/50',
    textAccent: 'text-rose-400',
    particleColors: ['#e11d48', '#f43f5e', '#fb7185'],
  },
  fearful: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-purple-600 shadow-[0_0_20px_rgba(147,51,234,0.5)]',
    glow: 'bg-purple-600/20',
    borderActive: 'border-purple-500',
    borderHover: 'hover:border-purple-500/50',
    textAccent: 'text-purple-400',
    particleColors: ['#9333ea', '#a855f7', '#c084fc'],
  },
  surprised: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-fuchsia-600 shadow-[0_0_20px_rgba(192,38,211,0.5)]',
    glow: 'bg-fuchsia-600/20',
    borderActive: 'border-fuchsia-500',
    borderHover: 'hover:border-fuchsia-500/50',
    textAccent: 'text-fuchsia-400',
    particleColors: ['#c026d3', '#d946ef', '#e879f9'],
  },
  neutral: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)]',
    glow: 'bg-indigo-500/20',
    borderActive: 'border-indigo-500',
    borderHover: 'hover:border-indigo-500/50',
    textAccent: 'text-indigo-400',
    particleColors: ['#6366f1', '#818cf8', '#a5b4fc'],
  },
  disgusted: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-emerald-600 shadow-[0_0_20px_rgba(5,150,105,0.5)]',
    glow: 'bg-emerald-600/20',
    borderActive: 'border-emerald-500',
    borderHover: 'hover:border-emerald-500/50',
    textAccent: 'text-emerald-400',
    particleColors: ['#059669', '#10b981', '#34d399'],
  },
  calm: {
    primaryBg: 'bg-[#0a0a0c]',
    secondaryBg: 'bg-white/5',
    textColor: 'text-slate-100',
    accent: 'bg-cyan-600 shadow-[0_0_20px_rgba(8,145,178,0.5)]',
    glow: 'bg-cyan-600/20',
    borderActive: 'border-cyan-500',
    borderHover: 'hover:border-cyan-500/50',
    textAccent: 'text-cyan-400',
    particleColors: ['#0891b2', '#06b6d4', '#22d3ee'],
  },
};

interface EmotionContextType {
  emotion: Emotion;
  setEmotion: (emotion: Emotion) => void;
  theme: EmotionTheme;
  emotionHistory: Record<Emotion, number>;
  audioEnabled: boolean;
  toggleAudio: () => void;
}

const EmotionContext = createContext<EmotionContextType | undefined>(undefined);

export const EmotionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [emotion, setEmotionState] = useState<Emotion>('neutral');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [emotionHistory, setEmotionHistory] = useState<Record<Emotion, number>>({
    happy: 0, sad: 0, angry: 0, fearful: 0,
    surprised: 0, neutral: 0, disgusted: 0, calm: 0
  });

  const setEmotion = (newEmotion: Emotion) => {
    setEmotionState(newEmotion);
    setEmotionHistory(prev => ({
      ...prev,
      [newEmotion]: prev[newEmotion] + 1
    }));
  };

  const toggleAudio = () => setAudioEnabled(prev => !prev);

  return (
    <EmotionContext.Provider value={{ emotion, setEmotion, theme: emotionThemes[emotion], emotionHistory, audioEnabled, toggleAudio }}>
      {children}
    </EmotionContext.Provider>
  );
};

export const useEmotion = () => {
  const context = useContext(EmotionContext);
  if (context === undefined) {
    throw new Error('useEmotion must be used within an EmotionProvider');
  }
  return context;
};

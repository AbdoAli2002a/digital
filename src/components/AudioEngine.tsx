import React, { useEffect, useRef } from 'react';
import { useEmotion } from '../contexts/EmotionContext';
import { Emotion } from '../types';

// Define base frequencies for different emotions
const getFrequenciesForEmotion = (emotion: Emotion): number[] => {
  switch (emotion) {
    case 'happy': return [261.63, 329.63, 392.00]; // C Major
    case 'sad': return [220.00, 261.63, 329.63]; // A Minor
    case 'angry': return [164.81, 174.61, 196.00]; // Dissonant low cluster
    case 'fearful': return [440.00, 466.16, 523.25]; // High dissonant
    case 'surprised': return [392.00, 523.25, 659.25]; // G, C, E arpeggiated feel
    case 'disgusted': return [196.00, 233.08, 277.18]; // Diminished feel
    case 'calm': return [130.81, 196.00, 261.63]; // C2 Major (low and simple)
    case 'neutral': 
    default: return [261.63, 349.23, 440.00]; // F Major
  }
};

export const AudioEngine: React.FC = () => {
  const { emotion, audioEnabled } = useEmotion();
  const contextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (audioEnabled) {
      if (!contextRef.current) {
        contextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        gainNodeRef.current = contextRef.current.createGain();
        gainNodeRef.current.connect(contextRef.current.destination);
        // Fade in
        gainNodeRef.current.gain.setValueAtTime(0, contextRef.current.currentTime);
        gainNodeRef.current.gain.linearRampToValueAtTime(0.05, contextRef.current.currentTime + 2); // very soft

        const freqs = getFrequenciesForEmotion(emotion);
        oscillatorsRef.current = freqs.map(freq => {
          const osc = contextRef.current!.createOscillator();
          osc.type = 'sine'; // soft tone
          osc.frequency.setValueAtTime(freq, contextRef.current!.currentTime);
          osc.connect(gainNodeRef.current!);
          osc.start();
          return osc;
        });
      } else {
        // Transition to new emotion frequencies
        const freqs = getFrequenciesForEmotion(emotion);
        const ctx = contextRef.current;
        oscillatorsRef.current.forEach((osc, idx) => {
          if (freqs[idx]) {
            osc.frequency.setTargetAtTime(freqs[idx], ctx.currentTime, 1.5); // transition over 1.5s
          }
        });
        
        // Gentle flutter for fearful, calm pad for calm, etc.
        // For simplicity, we just change frequencies smoothly.
      }
    } else {
      // Fade out and stop
      if (contextRef.current && gainNodeRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, contextRef.current.currentTime, 0.5);
        
        setTimeout(() => {
          oscillatorsRef.current.forEach(osc => {
            try { osc.stop(); } catch(e) {}
            osc.disconnect();
          });
          oscillatorsRef.current = [];
          
          if (contextRef.current) {
             contextRef.current.close();
             contextRef.current = null;
          }
        }, 1000);
      }
    }
  }, [audioEnabled, emotion]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (contextRef.current) {
        contextRef.current.close();
      }
    };
  }, []);

  return null; // This component has no UI
};

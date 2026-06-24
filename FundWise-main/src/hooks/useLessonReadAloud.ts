import { useCallback, useRef, useState } from 'react';
import * as Speech from 'expo-speech';
import {
  flattenLessonToText,
  textToWords,
  estimateIntervalMs,
  type LessonSection,
  type WordToken,
} from '../lib/lessonReadAloudUtils';

type ReadAloudState = 'idle' | 'speaking' | 'paused';

const DEFAULT_RATE = 0.92; // Slightly slower for clarity and “reading” feel
const DEFAULT_PITCH = 1.0;

export function useLessonReadAloud(sections: LessonSection[]) {
  const [state, setState] = useState<ReadAloudState>('idle');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wordTokensRef = useRef<WordToken[]>([]);

  const clearHighlightInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    Speech.stop();
    clearHighlightInterval();
    setState('idle');
    setCurrentWordIndex(0);
  }, [clearHighlightInterval]);

  const speak = useCallback(() => {
    // Stop any existing speech first
    Speech.stop();
    
    const fullText = flattenLessonToText(sections);
    console.log('[ReadAloud] Full text:', fullText.substring(0, 100) + '...');
    console.log('[ReadAloud] Text length:', fullText.length);
    
    if (!fullText.trim()) {
      console.warn('[ReadAloud] No text to speak');
      return;
    }

    const tokens = textToWords(fullText);
    wordTokensRef.current = tokens;
    const wordCount = tokens.length;
    console.log('[ReadAloud] Word count:', wordCount);
    
    if (wordCount === 0) {
      console.warn('[ReadAloud] No words found');
      return;
    }

    const intervalMs = estimateIntervalMs(wordCount, DEFAULT_RATE);
    console.log('[ReadAloud] Starting speech...');

    Speech.speak(fullText, {
      language: 'en', // Use 'en' instead of 'en-IN' for better compatibility
      rate: DEFAULT_RATE,
      pitch: DEFAULT_PITCH,
      onStart: () => {
        console.log('[ReadAloud] Speech started');
        setState('speaking');
        setCurrentWordIndex(0);
        clearHighlightInterval();
        intervalRef.current = setInterval(() => {
          setCurrentWordIndex((prev) => {
            const next = prev + 1;
            if (next >= wordCount) {
              clearHighlightInterval();
              return prev;
            }
            return next;
          });
        }, intervalMs);
      },
      onDone: () => {
        console.log('[ReadAloud] Speech completed');
        clearHighlightInterval();
        setState('idle');
        setCurrentWordIndex(wordCount - 1);
        // Reset to 0 after a short delay so the last word stays highlighted briefly
        setTimeout(() => setCurrentWordIndex(0), 800);
      },
      onStopped: () => {
        console.log('[ReadAloud] Speech stopped');
        clearHighlightInterval();
        setState('idle');
      },
      onError: (error: any) => {
        console.error('[ReadAloud] Speech error:', error);
        clearHighlightInterval();
        setState('idle');
      },
    });
  }, [sections, clearHighlightInterval]);

  const pause = useCallback(() => {
    Speech.pause();
    clearHighlightInterval();
    setState('paused');
  }, [clearHighlightInterval]);

  const resume = useCallback(() => {
    // expo-speech resume continues from where we paused; we don't re-sync word index
    // so we keep currentWordIndex as-is and restart interval
    Speech.resume();
    const tokens = wordTokensRef.current;
    const wordCount = tokens.length;
    if (wordCount === 0) return;
    const intervalMs = estimateIntervalMs(wordCount, DEFAULT_RATE);
    setState('speaking');
    intervalRef.current = setInterval(() => {
      setCurrentWordIndex((prev) => {
        const next = prev + 1;
        if (next >= wordCount) {
          clearHighlightInterval();
          return prev;
        }
        return next;
      });
    }, intervalMs);
  }, [clearHighlightInterval]);

  const toggle = useCallback(() => {
    if (state === 'speaking') {
      pause();
    } else if (state === 'paused') {
      resume();
    } else {
      speak();
    }
  }, [state, speak, pause, resume]);

  const fullText = flattenLessonToText(sections);
  const words = textToWords(fullText);

  return {
    state,
    currentWordIndex,
    words,
    speak,
    pause,
    resume,
    stop,
    toggle,
    hasContent: words.length > 0,
  };
}

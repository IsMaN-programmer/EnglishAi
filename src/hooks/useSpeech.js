import { useState, useEffect } from 'react';

export function useSpeech() {
  const [speakingText, setSpeakingText] = useState(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const speak = (text) => {
    if (!("speechSynthesis" in window)) return;
    
    // If clicking the same text that is currently playing -> stop
    if (speakingText === text && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setSpeakingText(null);
      return;
    }

    // Cancel anything currently playing
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    
    utterance.onstart = () => setSpeakingText(text);
    
    utterance.onend = () => {
      setSpeakingText(null);
    };
    
    utterance.onerror = () => {
      setSpeakingText(null);
    };
    
    // Tiny delay to allow cancel to process before speaking again in some browsers
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  return { speak, speakingText };
}

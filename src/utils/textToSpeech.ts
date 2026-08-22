// Utility for Web Speech API Text-to-Speech (TTS) for Ajapa Financial Coach

let currentUtterance: SpeechSynthesisUtterance | null = null;

export const speakAjapaWisdom = (text: string, onEnd?: () => void): boolean => {
  if (!('speechSynthesis' in window)) {
    console.warn('Web Speech API is not supported in this browser.');
    return false;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Strip emojis or markdown stars for cleaner voice reading
  const cleanText = text
    .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}]/gu, '')
    .replace(/\*/g, '')
    .trim();

  if (!cleanText) return false;

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.rate = 0.95; // Friendly, slightly paced for kids
  utterance.pitch = 1.1; // Slightly higher, warm pitch for friendly mascot

  // Attempt to select a clear English voice if available
  const voices = window.speechSynthesis.getVoices();
  const friendlyVoice = voices.find(v => 
    (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Karen') || v.name.includes('Zira')) &&
    v.lang.startsWith('en')
  ) || voices.find(v => v.lang.startsWith('en'));

  if (friendlyVoice) {
    utterance.voice = friendlyVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
  return true;
};

export const stopAjapaWisdom = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

export const stopAjapaSpeech = stopAjapaWisdom;

export const isSpeakingAjapa = (): boolean => {
  if ('speechSynthesis' in window) {
    return window.speechSynthesis.speaking;
  }
  return false;
};

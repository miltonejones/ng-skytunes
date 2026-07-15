export interface SpeakOptions {
  rate?: number; // 0.1 - 10 (1 = normal)
  pitch?: number; // 0 - 2   (1 = normal)
  volume?: number; // 0 - 1   (1 = full volume)
  lang?: string; // e.g. "en-US"
  voiceName?: string; // try to match a specific voice by name
  onSpeechStart?: () => void;
  onSpeechEnd?: () => void;
  onError?: (err: SpeechSynthesisErrorEvent) => void;
}

/**
 * speakText
 * Uses the Web Speech API to speak a string.
 * Returns true if it attempted to speak, false if speechSynthesis is not available.
 */
export function speakText(text: string, options: SpeakOptions = {}): boolean {
  const {
    rate = 1.0,
    pitch = 1.0,
    volume = 1.0,
    lang = 'en-US',
    voiceName,
    onSpeechStart,
    onSpeechEnd,
    onError,
  } = options;

  // guard: browser only
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('speechSynthesis not supported in this environment.');
    return false;
  }

  // build utterance
  const utterance = new SpeechSynthesisUtterance(text);

  // timing hooks
  utterance.onstart = () => {
    onSpeechStart?.();
  };

  utterance.onend = () => {
    onSpeechEnd?.();
  };

  utterance.onerror = (e) => {
    console.error('Speech synthesis error:', e);
    onError?.(e);
    // still call end so UI can unlock if you were waiting
    onSpeechEnd?.();
  };

  // voice config
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.volume = volume;
  utterance.lang = lang;

  // optional: pick a specific voice by name if available
  if (voiceName) {
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.name === voiceName && v.lang.startsWith(lang));
    if (match) {
      utterance.voice = match;
    }
  }

  // speak
  window.speechSynthesis.speak(utterance);
  return true;
}

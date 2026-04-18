import { useRef, useEffect } from 'react';
import { normaliseCommand, type Lang, type VoiceCommand } from './i18n';

/* ───────────── HAPTICS ───────────── */
export const vibrate = (pattern: number | number[]) => {
    if ('vibrate' in navigator) navigator.vibrate(pattern);
};

/* ───────────── AUDIO ───────────── */
let globalAudioCtx: AudioContext | null = null;

export const unlockAudioContext = () => {
    if (globalAudioCtx) return true;
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    globalAudioCtx = new AC();
    return true;
};

export const playTone = (freq: number, duration = 0.15) => {
    if (!globalAudioCtx) return;

    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();

    osc.connect(gain);
    gain.connect(globalAudioCtx.destination);

    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.1, globalAudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        globalAudioCtx.currentTime + duration
    );

    osc.start();
    osc.stop(globalAudioCtx.currentTime + duration);
};

/* ───────────── TTS ───────────── */

let isSpeaking = false;
let currentLang: Lang = 'hi';

export const setTTSLang = (lang: Lang) => {
    currentLang = lang;
};

// 🔥 Ensure voices are loaded (VERY IMPORTANT)
const loadVoices = () => {
    window.speechSynthesis.getVoices();
};

// call once
if (typeof window !== 'undefined') {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
}

export const speak = (text: string, rate = 0.88): Promise<void> => {
    return new Promise((resolve) => {
        window.speechSynthesis.cancel(); // 🔥 stop previous speech
        isSpeaking = true;

        const utterance = new SpeechSynthesisUtterance(text);

        const langMap: Record<Lang, string> = {
            hi: 'hi-IN',
            ta: 'ta-IN',
            bn: 'bn-IN',
            mr: 'mr-IN',
        };

        const targetLang = langMap[currentLang];
        utterance.lang = targetLang;
        utterance.rate = rate;

        const voices = window.speechSynthesis.getVoices();

        // ✅ Try exact match
        let voice = voices.find(v =>
            v.lang.toLowerCase().includes(targetLang.toLowerCase())
        );

        // ⚠️ Marathi fallback → Hindi
        if (!voice && currentLang === 'mr') {
            voice = voices.find(v =>
                v.lang.toLowerCase().includes('hi-in')
            );
        }

        // ⚠️ Final fallback → any Indian voice
        if (!voice) {
            voice = voices.find(v =>
                ['hi', 'ta', 'bn', 'mr'].some(code =>
                    v.lang.toLowerCase().includes(code)
                )
            );
        }

        if (voice) {
            utterance.voice = voice;
        }

        utterance.onend = () => {
            isSpeaking = false;
            resolve();
        };

        utterance.onerror = () => {
            isSpeaking = false;
            resolve();
        };

        window.speechSynthesis.speak(utterance);
    });
};


export const useVoiceCommands = (
    onCommand: (cmd: VoiceCommand) => void,
    lang: Lang,
    enabled = true,
) => {
    const onCommandRef = useRef(onCommand);
    const isActiveRef = useRef(enabled);
    const recognitionRef = useRef<any>(null);
    const restartTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        onCommandRef.current = onCommand;
    }, [onCommand]);

    useEffect(() => {
        isActiveRef.current = enabled;

        const SR =
            (window as any).SpeechRecognition ||
            (window as any).webkitSpeechRecognition;

        if (!SR || !enabled) {
            try {
                recognitionRef.current?.stop();
            } catch (_) { }
            recognitionRef.current = null;
            return;
        }

        const srCode = {
            hi: 'hi-IN',
            ta: 'ta-IN',
            bn: 'bn-IN',
            mr: 'mr-IN',
        }[lang];

        const start = () => {
            if (!isActiveRef.current) return;

            if (isSpeaking) {
                restartTimer.current = setTimeout(start, 300);
                return;
            }

            const r = new SR();

            r.lang = srCode;
            r.continuous = false;
            r.interimResults = false;
            r.maxAlternatives = 3;

            r.onresult = (e: any) => {
                for (let i = 0; i < e.results[0].length; i++) {
                    const cmd = normaliseCommand(
                        e.results[0][i].transcript,
                        lang
                    );

                    if (cmd !== 'unknown') {
                        vibrate([100, 50, 100]);
                        onCommandRef.current(cmd);
                        return;
                    }
                }
            };

            r.onend = () => {
                if (isActiveRef.current) {
                    restartTimer.current = setTimeout(start, 150);
                }
            };

            r.onerror = (e: any) => {
                if (
                    e.error === 'not-allowed' ||
                    e.error === 'service-not-allowed'
                ) {
                    isActiveRef.current = false;
                    return;
                }

                if (isActiveRef.current) {
                    restartTimer.current = setTimeout(start, 500);
                }
            };

            try {
                r.start();
                recognitionRef.current = r;
            } catch (_) {
                restartTimer.current = setTimeout(start, 500);
            }
        };

        start();

        return () => {
            isActiveRef.current = false;

            if (restartTimer.current) {
                clearTimeout(restartTimer.current);
            }

            try {
                recognitionRef.current?.stop();
            } catch (_) { }

            recognitionRef.current = null;
        };
    }, [enabled, lang]);
};
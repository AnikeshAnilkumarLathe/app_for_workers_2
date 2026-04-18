import { useState, useEffect } from 'react';
import {
    speak,
    unlockAudioContext,
    playTone,
    setTTSLang,
    useVoiceCommands
} from './core/Voice';

import { STRINGS, tts, type Lang } from './core/i18n';
import { LanguageSelect } from './components/LanguageSelect';
import { WageFlow } from './flows/WageFlow';
import { MoneyFlow } from './flows/MoneyFlow';
import { GrievanceFlow } from './flows/GrievanceFlow';
import { VirtualVolumeControls } from './components/VirtualVolumeControls';

type Screen = 'lang' | 'home' | 'wage' | 'money' | 'grievance';

const LANG_OPTIONS: Lang[] = ['hi', 'ta', 'bn', 'mr'];

export default function App() {
    const savedLang = (localStorage.getItem('majdoor_lang') as Lang) || null;

    const [lang, setLang] = useState<Lang | null>(savedLang);
    const [screen, setScreen] = useState<Screen>(savedLang ? 'home' : 'lang');

    const [selected, setSelected] = useState(0);
    const [langIndex, setLangIndex] = useState(0);

    // ─────────────────────────────
    // HOME ITEMS
    // ─────────────────────────────
    const HOME_ITEMS = lang ? [
        { id: 'wage', label: STRINGS[lang].wage, icon: '📄', sub: STRINGS[lang].wageSub },
        { id: 'money', label: STRINGS[lang].money, icon: '💸', sub: STRINGS[lang].moneySub },
        { id: 'grievance', label: STRINGS[lang].grievance, icon: '📋', sub: STRINGS[lang].grievanceSub },
    ] : [];

    // ─────────────────────────────
    // LANGUAGE SELECT HANDLER
    // ─────────────────────────────
    const handleLangSelect = (l: Lang) => {
        localStorage.setItem('majdoor_lang', l);
        setLang(l);
        setTTSLang(l);
        setScreen('home');

        setTimeout(() => {
            speak(tts(l, 'tts_welcome' as any) || STRINGS[l].tts_welcome);
        }, 300);
    };

    // ─────────────────────────────
    // 🔊 LANGUAGE SPEECH
    // ─────────────────────────────
    useEffect(() => {
        if (screen === 'lang') {
            const l = LANG_OPTIONS[langIndex];

            const labelMap = {
                hi: 'हिंदी',
                ta: 'தமிழ்',
                bn: 'বাংলা',
                mr: 'मराठी',
            };

            speak(`${labelMap[l]}. नीचे बटन दबाकर बदलें। ऊपर बटन से चुनें।`);
        }
    }, [langIndex, screen]);

    // ─────────────────────────────
    // 🔊 HOME SPEECH
    // ─────────────────────────────
    useEffect(() => {
        if (lang && screen === 'home') {
            speak(HOME_ITEMS[selected].label);
        }
    }, [selected, screen, lang]);

    // ─────────────────────────────
    // 🎤 VOICE COMMANDS
    // ─────────────────────────────
    const handleCommand = (cmd: string) => {
        if (screen === 'lang') {
            if (cmd === '1') handleLangSelect(LANG_OPTIONS[langIndex]);
        }

        if (screen === 'home' && lang) {
            if (cmd === '1') {
                playTone(523, 0.15);
                setScreen(HOME_ITEMS[selected].id as Screen);
            }
            if (cmd === '2' || cmd === 'back') {
                playTone(330, 0.15);
                setSelected((p) => (p + 1) % HOME_ITEMS.length);
            }
        }
    };

    useVoiceCommands(handleCommand, lang ?? 'hi', true);

    // ─────────────────────────────
    // ROUTING
    // ─────────────────────────────
    if (screen === 'wage') return <WageFlow lang={lang!} onBack={() => setScreen('home')} />;
    if (screen === 'money') return <MoneyFlow lang={lang!} onBack={() => setScreen('home')} />;
    if (screen === 'grievance') return <GrievanceFlow lang={lang!} onBack={() => setScreen('home')} />;

    // ─────────────────────────────
    // LANGUAGE SCREEN UI
    // ─────────────────────────────
    if (screen === 'lang') {
        const labelMap = {
            hi: 'हिंदी',
            ta: 'தமிழ்',
            bn: 'বাংলা',
            mr: 'मराठी',
        };

        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white gap-6">

                <p className="text-3xl font-bold">भाषा चुनें</p>

                <div className="flex flex-col gap-4">
                    {LANG_OPTIONS.map((l, i) => (
                        <div
                            key={l}
                            className={`p-4 rounded-xl border-2 text-xl ${i === langIndex ? 'bg-blue-600 border-white' : 'bg-slate-800 border-slate-700'
                                }`}
                        >
                            {labelMap[l]}
                        </div>
                    ))}
                </div>

                <VirtualVolumeControls
                    onUp={() => handleLangSelect(LANG_OPTIONS[langIndex])}
                    onDown={() => {
                        playTone(330, 0.1);
                        setLangIndex((p) => (p + 1) % LANG_OPTIONS.length);
                    }}
                />
            </div>
        );
    }

    // ─────────────────────────────
    // HOME UI
    // ─────────────────────────────
    const s = STRINGS[lang!];

    return (
        <div className="flex flex-col items-center px-4 pt-12 pb-24 min-h-screen bg-slate-900 text-white gap-6">

            <p className="text-3xl font-medium">{s.appName}</p>
            <p className="text-xs text-slate-500">{s.navHint}</p>

            <div className="flex flex-col gap-3 w-full">
                {HOME_ITEMS.map((item, i) => (
                    <div
                        key={item.id}
                        onClick={() => { setSelected(i); setScreen(item.id as Screen); }}
                        className={`flex items-center gap-4 p-5 rounded-2xl border-2 ${i === selected ? 'bg-blue-900/40 border-blue-400' : 'bg-slate-800 border-slate-700'
                            }`}
                    >
                        <span className="text-3xl">{item.icon}</span>
                        <div>
                            <p className="text-xl">{item.label}</p>
                            <p className="text-sm text-slate-400">{item.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button
                onClick={() => {
                    localStorage.removeItem('majdoor_lang');
                    setLang(null);
                    setScreen('lang');
                }}
                className="mt-auto text-xs text-slate-600 underline"
            >
                {s.chooseLanguage}
            </button>

            <VirtualVolumeControls
                onUp={() => {
                    playTone(523, 0.15);
                    setScreen(HOME_ITEMS[selected].id as Screen);
                }}
                onDown={() => {
                    playTone(330, 0.15);
                    setSelected((p) => (p + 1) % HOME_ITEMS.length);
                }}
            />
        </div>
    );
}
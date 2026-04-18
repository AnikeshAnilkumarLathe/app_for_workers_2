import { type Lang, LANG_META } from '../core/i18n';
import { unlockAudioContext, speak, setTTSLang } from '../core/Voice';

interface Props {
    onSelect: (lang: Lang) => void;
}

const LANGS: Lang[] = ['hi', 'ta', 'bn', 'mr'];

const GREETINGS: Record<Lang, string> = {
    hi: 'भाषा चुनें',
    ta: 'மொழியை தேர்ந்தெடுக்கவும்',
    bn: 'ভাষা বেছে নিন',
    mr: 'भाषा निवडा',
};

export const LanguageSelect = ({ onSelect }: Props) => {
    const handleSelect = (lang: Lang) => {
        unlockAudioContext();
        setTTSLang(lang);
        localStorage.setItem('majdoor_lang', lang);
        onSelect(lang);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white px-6 gap-8">
            <div className="flex flex-col items-center gap-2">
                <p className="text-4xl font-bold text-center">🌐</p>
                <p className="text-xl text-slate-400 text-center">
                    Choose language · भाषा · மொழி · ভাষা
                </p>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-sm">
                {LANGS.map((lang) => (
                    <button
                        key={lang}
                        onClick={() => handleSelect(lang)}
                        onPointerEnter={() => {
                            setTTSLang(lang);
                            speak(GREETINGS[lang]);
                        }}
                        className="w-full py-6 rounded-2xl bg-slate-800 border-2 border-slate-700
              hover:border-blue-400 hover:bg-blue-900/30
              active:scale-95 transition-all duration-150
              flex flex-col items-center gap-1"
                    >
                        <span className="text-2xl font-bold">
                            {LANG_META[lang].nativeLabel}
                        </span>
                        <span className="text-sm text-slate-400">
                            {LANG_META[lang].label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};
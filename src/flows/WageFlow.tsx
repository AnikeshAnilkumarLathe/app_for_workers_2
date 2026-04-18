import { useEffect } from 'react';
import { speak, playTone } from '../core/Voice';
import { useVoiceCommands } from '../core/Voice';
import { STRINGS, tts, type Lang } from '../core/i18n';
import { VirtualVolumeControls } from '../components/VirtualVolumeControls';
import Button from '../components/Button';


const WORKER = {
    name: 'रामलाल',
    daysPresent: 18,
    totalDays: 22,
    dailyWage: 450,
    month: { hi: 'अप्रैल', ta: 'ஏப்ரல்', bn: 'এপ্রিল', mr: 'एप्रिल' },
};

const earned = WORKER.daysPresent * WORKER.dailyWage;

interface Props { lang: Lang; onBack: () => void; }

export const WageFlow = ({ lang, onBack }: Props) => {
    const s = STRINGS[lang];
    const days = Array.from({ length: WORKER.totalDays }, (_, i) => i < WORKER.daysPresent);
    const month = WORKER.month[lang];

    useEffect(() => {
        speak(tts(lang, 'tts_wageIntro', {
            month,
            days: WORKER.daysPresent,
            earned: earned.toLocaleString(),
        }));
    }, []);

    const handleCommand = (cmd: string) => {
        if (cmd === 'yes' || cmd === '1') {
            playTone(523, 0.15);
            speak(tts(lang, 'tts_wageSummary', { days: WORKER.daysPresent, earned: earned.toLocaleString() }));
        }
        if (cmd === 'back' || cmd === 'no') { playTone(330, 0.15); onBack(); }
    };

    useVoiceCommands(handleCommand, lang, true);

    return (
        <div className="flex flex-col items-center gap-5 px-4 pt-8 pb-24 min-h-screen bg-slate-900 text-white">
            <p className="text-sm text-slate-400">{month} {new Date().getFullYear()}</p>

            <div className="w-full bg-slate-800 rounded-2xl border border-slate-700 p-7 flex flex-col items-center gap-2">
                <p className="text-sm text-slate-400">{s.totalEarned}</p>
                <p className="text-5xl font-medium text-green-400">
                    ₹{earned.toLocaleString()}
                </p>
            </div>

            <div className="grid grid-cols-7 gap-2 w-full">
                {days.map((present, i) => (
                    <div key={i} className={`aspect-square rounded-full ${present ? 'bg-green-400' : 'bg-slate-700'}`} />
                ))}
            </div>

            <p className="text-sm text-slate-400">
                {WORKER.daysPresent} {s.daysPresent} / {WORKER.totalDays}
            </p>

            <div className="flex flex-col gap-3 w-full mt-auto">
                <Button
                    label={s.listenAgain}
                    variant="up"
                    onPress={() => speak(tts(lang, 'tts_wageSummary', { days: WORKER.daysPresent, earned: earned.toLocaleString() }))}
                />
                <Button label={s.back} variant="down" onPress={onBack} />
            </div>

            <VirtualVolumeControls
                onUp={() => {
                    playTone(523, 0.15);
                    speak(tts(lang, 'tts_wageSummary', { days: WORKER.daysPresent, earned: earned.toLocaleString() }));
                }}
                onDown={() => { playTone(330, 0.15); onBack(); }}
            />
        </div>
    );
};
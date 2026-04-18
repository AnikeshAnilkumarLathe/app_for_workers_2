import { useEffect, useState, useCallback } from 'react';
import { speak, playTone, vibrate, useVoiceCommands } from '../core/Voice';
import { STRINGS, tts, type Lang } from '../core/i18n';
import { VirtualVolumeControls } from '../components/VirtualVolumeControls';
import Button from '../components/Button';

const AMOUNT = 800;
const RECIPIENT = {
    name: { hi: 'घर', ta: 'வீடு', bn: 'বাড়ি', mr: 'घर' },
};

type Step = 'confirm' | 'sending' | 'done';
interface Props { lang: Lang; onBack: () => void; }

export const MoneyFlow = ({ lang, onBack }: Props) => {
    const [step, setStep] = useState<Step>('confirm');
    const s = STRINGS[lang];
    const recipientName = RECIPIENT.name[lang];

    useEffect(() => {
        if (step === 'confirm') {
            vibrate(100);
            speak(tts(lang, 'tts_moneyConfirm', { name: recipientName, amount: AMOUNT }));
        }
        if (step === 'sending') {
            vibrate([200, 100, 200]);
            speak(s.tts_moneySending);
            const t = setTimeout(() => setStep('done'), 2500);
            return () => clearTimeout(t);
        }
        if (step === 'done') {
            vibrate([50, 30, 50, 30, 300]);
            playTone(660, 0.2);
            setTimeout(() => playTone(880, 0.4), 150);
            speak(tts(lang, 'tts_moneyDone', { name: recipientName, amount: AMOUNT }));
        }
    }, [step]);

    const handleCommand = useCallback((cmd: string) => {
        if (step === 'confirm' && cmd === 'yes') {
            speak(s.tts_moneyHoldReminder);
            vibrate(300);
        }
        if (cmd === 'back' || cmd === 'no') onBack();
    }, [step, onBack, s]);

    useVoiceCommands(handleCommand, lang, step !== 'sending');

    return (
        <div className="flex flex-col items-center gap-5 px-6 pt-12 pb-24 min-h-screen bg-slate-950 text-white">
            {step === 'confirm' && (
                <>
                    <div className="flex flex-col items-center gap-4 mt-4">
                        <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-5xl shadow-lg">
                            {recipientName[0]}
                        </div>
                        <p className="text-3xl font-bold">{recipientName}</p>
                    </div>

                    <div className="w-full bg-slate-900 rounded-3xl border-4 border-slate-800 p-10 flex flex-col items-center gap-2">
                        <p className="text-lg text-slate-500">{s.sendAmount}</p>
                        <p className="text-7xl font-black text-blue-400">₹{AMOUNT}</p>
                    </div>

                    <div className="p-4 bg-blue-900/20 border-2 border-dashed border-blue-500/50 rounded-2xl text-center w-full">
                        <p className="text-blue-300 font-medium">{s.speakYes} {s.orPressButton}</p>
                    </div>

                    <div className="flex flex-col gap-4 w-full mt-auto">
                        <Button label={s.confirmHold} sublabel={s.holdSeconds} variant="up" onLongPress={() => setStep('sending')} />
                        <Button label={s.cancel} variant="down" onPress={onBack} />
                    </div>
                </>
            )}

            {step === 'sending' && (
                <div className="flex flex-col items-center justify-center flex-1 gap-8">
                    <div className="relative">
                        <div className="w-24 h-24 border-8 border-slate-800 border-t-blue-500 rounded-full animate-spin" />
                        <div className="absolute inset-0 flex items-center justify-center text-2xl">💸</div>
                    </div>
                    <p className="text-3xl font-bold animate-pulse">{s.sending}</p>
                </div>
            )}

            {step === 'done' && (
                <div className="flex flex-col items-center justify-center flex-1 w-full gap-6">
                    <div className="w-32 h-32 rounded-full bg-green-500/10 border-4 border-green-500 flex items-center justify-center text-6xl text-green-500 animate-bounce">
                        ✓
                    </div>
                    <p className="text-5xl font-black">₹{AMOUNT}</p>
                    <p className="text-2xl text-green-400 font-bold uppercase tracking-widest">{s.success}</p>
                    <p className="text-slate-400 text-lg">{recipientName} {s.receivedBy}</p>
                    <div className="w-full mt-10">
                        <Button label={s.home} variant="down" onPress={onBack} />
                    </div>
                </div>
            )}

            <VirtualVolumeControls
                onUp={() => {
                    if (step === 'confirm') speak(s.tts_moneyHoldReminder);
                    if (step === 'done') onBack();
                }}
                onDown={() => { if (step !== 'sending') onBack(); }}
                onLongUp={() => { if (step === 'confirm') setStep('sending'); }}
            />
        </div>
    );
};
import { useEffect, useState, useCallback, useRef } from 'react';
import { speak, playTone, vibrate, useVoiceCommands } from '../core/Voice';
import { STRINGS, tts, type Lang } from '../core/i18n';
import { VirtualVolumeControls } from '../components/VirtualVolumeControls';
import Button from '../components/Button';

type Step = 'intro' | 'review' | 'submitted';
interface Props { lang: Lang; onBack: () => void; }

export const GrievanceFlow = ({ lang, onBack }: Props) => {
    const [step, setStep] = useState<Step>('intro');
    const [tagIndex, setTagIndex] = useState(0);
    const [complaintId] = useState(() => Math.floor(1000 + Math.random() * 9000));
    const isFirstRender = useRef(true);
    const s = STRINGS[lang];

    const TAGS = [
        { id: 'pay', label: s.tagPay },
        { id: 'abuse', label: s.tagAbuse },
        { id: 'safety', label: s.tagSafety },
        { id: 'overtime', label: s.tagOvertime },
    ];

    const selectedTag = TAGS[tagIndex];

    useEffect(() => {
        if (step === 'intro') {
            vibrate(100);
            speak(s.tts_grievanceIntro);
        }
        if (step === 'review') {
            vibrate(200);
            speak(tts(lang, 'tts_grievanceReview', { tag: selectedTag.label }));
        }
        if (step === 'submitted') {
            vibrate([50, 50, 400]);
            playTone(880, 0.4);
            speak(tts(lang, 'tts_grievanceDone', { id: complaintId }));
        }
    }, [step]);

    // Skip speaking on first render — step effect already handles it
    useEffect(() => {
        if (isFirstRender.current) { isFirstRender.current = false; return; }
        if (step === 'intro') {
            speak(tts(lang, 'tts_option', { n: tagIndex + 1, tag: TAGS[tagIndex].label }));
        }
    }, [tagIndex]);

    const handleCommand = useCallback((cmd: string) => {
        if (cmd === 'back' || cmd === 'no') { onBack(); return; }
        if (cmd === '1' && step === 'intro') { setStep('review'); return; }
        if (cmd === 'yes' && step === 'review') { setStep('submitted'); }
    }, [step, onBack]);

    useVoiceCommands(handleCommand, lang, true);

    const goNext = () => {
        const next = (tagIndex + 1) % TAGS.length;
        setTagIndex(next);
    };

    return (
        <div className="relative flex flex-col items-center gap-6 px-6 pt-12 pb-24 min-h-screen bg-slate-950 text-white">

            {step === 'intro' && (
                <>
                    <div className="w-24 h-24 rounded-full bg-slate-900 border-4 border-slate-800 flex items-center justify-center text-5xl">
                        📋
                    </div>
                    <p className="text-3xl font-bold">{s.fileGrievance}</p>
                    <p className="text-sm text-slate-500">{s.confidential}</p>

                    <div className="grid grid-cols-2 gap-4 w-full">
                        {TAGS.map((tag, i) => (
                            <div key={tag.id} className={`
                py-6 rounded-3xl text-center text-lg font-bold border-4 transition-all
                ${tagIndex === i ? 'bg-blue-600 border-white scale-105' : 'bg-slate-800 border-slate-700 opacity-60'}
              `}>
                                {tag.label}
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-between w-full text-sm text-slate-500 px-2">
                        <span>{s.changeOption}</span>
                        <span>{s.selectOption}</span>
                    </div>
                </>
            )}

            {step === 'review' && (
                <>
                    <div className="text-5xl">✔️</div>
                    <p className="text-2xl">{s.readyToSend}</p>
                    <p className="text-xl text-blue-300">{selectedTag.label}</p>
                    <div className="w-full mt-auto flex flex-col gap-3">
                        <Button label={s.confirmSend} sublabel={s.holdSeconds} variant="up" onLongPress={() => setStep('submitted')} />
                        <Button label={s.back} variant="down" onPress={() => setStep('intro')} />
                    </div>
                </>
            )}

            {step === 'submitted' && (
                <div className="flex flex-col items-center gap-6 mt-12">
                    <div className="text-6xl text-green-500">✓</div>
                    <p className="text-xl text-slate-400">{s.complaintNumber}</p>
                    <p className="text-4xl text-blue-400 font-bold">#{complaintId}</p>
                    <Button label={s.home} variant="down" onPress={onBack} />
                </div>
            )}

            <VirtualVolumeControls
                onUp={() => {
                    if (step === 'intro') setStep('review');
                    if (step === 'submitted') onBack();
                }}
                onDown={() => {
                    if (step === 'intro') goNext();
                    else if (step === 'review') setStep('intro');
                    else onBack();
                }}
                onLongUp={() => { if (step === 'review') setStep('submitted'); }}
                onLongDown={onBack}
            />
        </div>
    );
};
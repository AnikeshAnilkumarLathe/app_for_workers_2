export type Lang = 'hi' | 'ta' | 'bn' | 'mr';

export const LANG_META: Record<Lang, {
    label: string;
    nativeLabel: string;
    srCode: string;
    ttsCode: string;
}> = {
    hi: { label: 'Hindi', nativeLabel: 'हिंदी', srCode: 'hi-IN', ttsCode: 'hi-IN' },
    ta: { label: 'Tamil', nativeLabel: 'தமிழ்', srCode: 'ta-IN', ttsCode: 'ta-IN' },
    bn: { label: 'Bengali', nativeLabel: 'বাংলা', srCode: 'bn-IN', ttsCode: 'bn-IN' },
    mr: { label: 'Marathi', nativeLabel: 'मराठी', srCode: 'mr-IN', ttsCode: 'mr-IN' },
};

export type StringKey =
    | 'appName'
    | 'chooseLanguage'
    | 'wage'
    | 'wageSub'
    | 'money'
    | 'moneySub'
    | 'grievance'
    | 'grievanceSub'
    | 'navHint'
    | 'start'
    | 'totalEarned'
    | 'daysPresent'
    | 'listenAgain'
    | 'back'
    | 'sendAmount'
    | 'confirmHold'
    | 'holdSeconds'
    | 'cancel'
    | 'sending'
    | 'success'
    | 'receivedBy'
    | 'home'
    | 'fileGrievance'
    | 'confidential'
    | 'changeOption'
    | 'selectOption'
    | 'readyToSend'
    | 'confirmSend'
    | 'complaintNumber'
    | 'tagPay'
    | 'tagAbuse'
    | 'tagSafety'
    | 'tagOvertime'
    | 'speakYes'
    | 'orPressButton'
    // TTS-only strings
    | 'tts_welcome'
    | 'tts_wageIntro'
    | 'tts_wageSummary'
    | 'tts_moneyConfirm'
    | 'tts_moneySending'
    | 'tts_moneyDone'
    | 'tts_moneyHoldReminder'
    | 'tts_grievanceIntro'
    | 'tts_grievanceReview'
    | 'tts_grievanceDone'
    | 'tts_option';

type Strings = Record<StringKey, string>;

const hi: Strings = {
    appName: 'मजदूर साथी',
    chooseLanguage: 'भाषा चुनें',
    wage: 'वेतन पर्ची',
    wageSub: 'आज कितना बना',
    money: 'पैसे भेजें',
    moneySub: '₹800 घर भेजें',
    grievance: 'शिकायत',
    grievanceSub: 'गोपनीय रहेगी',
    navHint: '▼ बदलें · ▲ खोलें',
    start: 'शुरू करें',
    totalEarned: 'कुल कमाई',
    daysPresent: 'दिन उपस्थित',
    listenAgain: '▲ फिर सुनें',
    back: '▼ वापस',
    sendAmount: 'भेजने की रकम',
    confirmHold: '▲ पक्का करें (दबाए रखें)',
    holdSeconds: '1.5 सेकंड दबाए रखें',
    cancel: '▼ रद्द करें',
    sending: 'पैसे भेज रहे हैं...',
    success: 'सफल रहा',
    receivedBy: 'को प्राप्त हुए',
    home: '▼ मुख्य मेनू',
    fileGrievance: 'शिकायत दर्ज करें',
    confidential: '🔒 गोपनीय रहेगी',
    changeOption: '▼ बदलें',
    selectOption: '▲ चुनें',
    readyToSend: 'भेजने के लिए तैयार',
    confirmSend: '▲ पक्का भेजें',
    complaintNumber: 'शिकायत नंबर',
    tagPay: 'पैसा नहीं मिला',
    tagAbuse: 'गाली-गलौज',
    tagSafety: 'असुरक्षित काम',
    tagOvertime: 'जबरन ओवरटाइम',
    speakYes: 'बोलें "हाँ"',
    orPressButton: 'या बटन दबाएं',
    tts_welcome: 'मजदूर साथी। ऊपर से आगे, नीचे से बदलें।',
    tts_wageIntro: ('' as string),
    tts_wageSummary: ('' as string),
    tts_moneyConfirm: ('' as string),
    tts_moneySending: 'भेज रहे हैं...',
    tts_moneyDone: ('' as string),
    tts_moneyHoldReminder: 'ठीक है। अब पक्का करने के लिए ऊपर वाला बटन दबाकर रखें।',
    tts_grievanceIntro: 'शिकायत दर्ज करें। नीचे से बदलें। ऊपर से चुनें।',
    tts_grievanceReview: ('' as string),
    tts_grievanceDone: ('' as string),
    tts_option: ('' as string),
};

const ta: Strings = {
    appName: 'தொழிலாளர் நண்பர்',
    chooseLanguage: 'மொழியை தேர்ந்தெடுக்கவும்',
    wage: 'ஊதிய சீட்டு',
    wageSub: 'இன்று எவ்வளவு கிடைத்தது',
    money: 'பணம் அனுப்பு',
    moneySub: '₹800 வீட்டிற்கு அனுப்பு',
    grievance: 'புகார்',
    grievanceSub: 'இரகசியமாக இருக்கும்',
    navHint: '▼ மாற்று · ▲ திற',
    start: 'தொடங்கு',
    totalEarned: 'மொத்த சம்பாதிப்பு',
    daysPresent: 'நாட்கள் வந்தேன்',
    listenAgain: '▲ மீண்டும் கேள்',
    back: '▼ திரும்பு',
    sendAmount: 'அனுப்பும் தொகை',
    confirmHold: '▲ உறுதிப்படுத்து (அழுத்திப் பிடி)',
    holdSeconds: '1.5 விநாடி அழுத்திப் பிடி',
    cancel: '▼ ரத்து செய்',
    sending: 'பணம் அனுப்புகிறோம்...',
    success: 'வெற்றி',
    receivedBy: 'பெற்றுக்கொண்டார்',
    home: '▼ முகப்பு',
    fileGrievance: 'புகார் பதிவு செய்',
    confidential: '🔒 இரகசியமாக இருக்கும்',
    changeOption: '▼ மாற்று',
    selectOption: '▲ தேர்ந்தெடு',
    readyToSend: 'அனுப்ப தயார்',
    confirmSend: '▲ உறுதியாக அனுப்பு',
    complaintNumber: 'புகார் எண்',
    tagPay: 'பணம் கிடைக்கவில்லை',
    tagAbuse: 'திட்டுதல்',
    tagSafety: 'பாதுகாப்பற்ற வேலை',
    tagOvertime: 'கட்டாய கூடுதல் நேரம்',
    speakYes: '"ஆம்" என்று சொல்',
    orPressButton: 'அல்லது பொத்தானை அழுத்து',
    tts_welcome: 'தொழிலாளர் நண்பர். மேலே அடுத்தது, கீழே மாற்று.',
    tts_wageIntro: '',
    tts_wageSummary: '',
    tts_moneyConfirm: '',
    tts_moneySending: 'பணம் அனுப்புகிறோம்...',
    tts_moneyDone: '',
    tts_moneyHoldReminder: 'சரி. இப்போது மேல் பொத்தானை அழுத்திப் பிடிக்கவும்.',
    tts_grievanceIntro: 'புகார் பதிவு செய்க. கீழே மாற்று. மேலே தேர்ந்தெடு.',
    tts_grievanceReview: '',
    tts_grievanceDone: '',
    tts_option: '',
};

const bn: Strings = {
    appName: 'শ্রমিক বন্ধু',
    chooseLanguage: 'ভাষা বেছে নিন',
    wage: 'মজুরি স্লিপ',
    wageSub: 'আজ কত পেলেন',
    money: 'টাকা পাঠান',
    moneySub: '₹800 বাড়িতে পাঠান',
    grievance: 'অভিযোগ',
    grievanceSub: 'গোপন থাকবে',
    navHint: '▼ পরিবর্তন · ▲ খুলুন',
    start: 'শুরু করুন',
    totalEarned: 'মোট আয়',
    daysPresent: 'দিন উপস্থিত',
    listenAgain: '▲ আবার শুনুন',
    back: '▼ ফিরে যান',
    sendAmount: 'পাঠানোর পরিমাণ',
    confirmHold: '▲ নিশ্চিত করুন (চেপে ধরুন)',
    holdSeconds: '১.৫ সেকেন্ড চেপে ধরুন',
    cancel: '▼ বাতিল করুন',
    sending: 'টাকা পাঠানো হচ্ছে...',
    success: 'সফল হয়েছে',
    receivedBy: 'পেয়েছেন',
    home: '▼ মূল মেনু',
    fileGrievance: 'অভিযোগ দায়ের করুন',
    confidential: '🔒 গোপন থাকবে',
    changeOption: '▼ পরিবর্তন',
    selectOption: '▲ বেছে নিন',
    readyToSend: 'পাঠাতে প্রস্তুত',
    confirmSend: '▲ নিশ্চিতভাবে পাঠান',
    complaintNumber: 'অভিযোগ নম্বর',
    tagPay: 'টাকা পাইনি',
    tagAbuse: 'গালিগালাজ',
    tagSafety: 'অনিরাপদ কাজ',
    tagOvertime: 'জোর করে অতিরিক্ত সময়',
    speakYes: '"হ্যাঁ" বলুন',
    orPressButton: 'অথবা বোতাম চাপুন',
    tts_welcome: 'শ্রমিক বন্ধু। উপরে এগিয়ে যান, নিচে পরিবর্তন করুন।',
    tts_wageIntro: '',
    tts_wageSummary: '',
    tts_moneyConfirm: '',
    tts_moneySending: 'টাকা পাঠানো হচ্ছে...',
    tts_moneyDone: '',
    tts_moneyHoldReminder: 'ঠিক আছে। এখন উপরের বোতামটি চেপে ধরুন।',
    tts_grievanceIntro: 'অভিযোগ দায়ের করুন। নিচে পরিবর্তন। উপরে বেছে নিন।',
    tts_grievanceReview: '',
    tts_grievanceDone: '',
    tts_option: '',
};

const mr: Strings = {
    appName: 'कामगार मित्र',
    chooseLanguage: 'भाषा निवडा',
    wage: 'वेतन चिठ्ठी',
    wageSub: 'आज किती मिळाले',
    money: 'पैसे पाठवा',
    moneySub: '₹800 घरी पाठवा',
    grievance: 'तक्रार',
    grievanceSub: 'गोपनीय राहील',
    navHint: '▼ बदला · ▲ उघडा',
    start: 'सुरू करा',
    totalEarned: 'एकूण कमाई',
    daysPresent: 'दिवस उपस्थित',
    listenAgain: '▲ पुन्हा ऐका',
    back: '▼ मागे',
    sendAmount: 'पाठवण्याची रक्कम',
    confirmHold: '▲ पक्के करा (दाबून ठेवा)',
    holdSeconds: '१.५ सेकंद दाबून ठेवा',
    cancel: '▼ रद्द करा',
    sending: 'पैसे पाठवत आहोत...',
    success: 'यशस्वी',
    receivedBy: 'यांना मिळाले',
    home: '▼ मुख्य मेनू',
    fileGrievance: 'तक्रार नोंदवा',
    confidential: '🔒 गोपनीय राहील',
    changeOption: '▼ बदला',
    selectOption: '▲ निवडा',
    readyToSend: 'पाठवण्यास तयार',
    confirmSend: '▲ नक्की पाठवा',
    complaintNumber: 'तक्रार क्रमांक',
    tagPay: 'पैसे मिळाले नाहीत',
    tagAbuse: 'शिवीगाळ',
    tagSafety: 'असुरक्षित काम',
    tagOvertime: 'सक्तीचे जास्तीचे काम',
    speakYes: '"हो" बोला',
    orPressButton: 'किंवा बटण दाबा',
    tts_welcome: 'कामगार मित्र. वर पुढे जा, खाली बदला.',
    tts_wageIntro: '',
    tts_wageSummary: '',
    tts_moneyConfirm: '',
    tts_moneySending: 'पैसे पाठवत आहोत...',
    tts_moneyDone: '',
    tts_moneyHoldReminder: 'ठीक आहे. आता वरचे बटण दाबून ठेवा.',
    tts_grievanceIntro: 'तक्रार नोंदवा. खाली बदला. वर निवडा.',
    tts_grievanceReview: '',
    tts_grievanceDone: '',
    tts_option: '',
};

export const STRINGS: Record<Lang, Strings> = { hi, ta, bn, mr };

// Dynamic TTS strings that need runtime values
export const tts = (lang: Lang, key: StringKey, vars: Record<string, string | number> = {}): string => {
    const templates: Record<Lang, Partial<Record<StringKey, (...args: any[]) => string>>> = {
        hi: {
            tts_wageIntro: ({ month, days, earned }) =>
                `${month} महीने में ${days} दिन काम हुआ। कुल ${earned} रुपये बने हैं।`,
            tts_wageSummary: ({ days, earned }) =>
                `${days} दिन। कुल ${earned} रुपये।`,
            tts_moneyConfirm: ({ name, amount }) =>
                `${name} को ₹${amount} भेजना है? पक्का करने के लिए ऊपर वाला बटन दबाकर रखें।`,
            tts_moneyDone: ({ name, amount }) =>
                `${name} को ₹${amount} सफलतापूर्वक भेज दिए गए।`,
            tts_grievanceReview: ({ tag }) =>
                `आपने चुना: ${tag}`,
            tts_grievanceDone: ({ id }) =>
                `शिकायत नंबर ${id} दर्ज हो गई`,
            tts_option: ({ n, tag }) =>
                `विकल्प ${n}: ${tag}`,
        },
        ta: {
            tts_wageIntro: ({ month, days, earned }) =>
                `${month} மாதத்தில் ${days} நாட்கள் வேலை செய்தேன். மொத்தம் ${earned} ரூபாய் கிடைத்தது.`,
            tts_wageSummary: ({ days, earned }) =>
                `${days} நாட்கள். மொத்தம் ${earned} ரூபாய்.`,
            tts_moneyConfirm: ({ name, amount }) =>
                `${name} க்கு ₹${amount} அனுப்பவா? மேல் பொத்தானை அழுத்திப் பிடிக்கவும்.`,
            tts_moneyDone: ({ name, amount }) =>
                `${name} க்கு ₹${amount} வெற்றிகரமாக அனுப்பப்பட்டது.`,
            tts_grievanceReview: ({ tag }) =>
                `நீங்கள் தேர்ந்தெடுத்தது: ${tag}`,
            tts_grievanceDone: ({ id }) =>
                `புகார் எண் ${id} பதிவு செய்யப்பட்டது`,
            tts_option: ({ n, tag }) =>
                `விருப்பம் ${n}: ${tag}`,
        },
        bn: {
            tts_wageIntro: ({ month, days, earned }) =>
                `${month} মাসে ${days} দিন কাজ করেছি। মোট ${earned} টাকা পেয়েছি।`,
            tts_wageSummary: ({ days, earned }) =>
                `${days} দিন। মোট ${earned} টাকা।`,
            tts_moneyConfirm: ({ name, amount }) =>
                `${name} কে ₹${amount} পাঠাবেন? উপরের বোতামটি চেপে ধরুন।`,
            tts_moneyDone: ({ name, amount }) =>
                `${name} কে ₹${amount} সফলভাবে পাঠানো হয়েছে।`,
            tts_grievanceReview: ({ tag }) =>
                `আপনি বেছে নিয়েছেন: ${tag}`,
            tts_grievanceDone: ({ id }) =>
                `অভিযোগ নম্বর ${id} দায়ের হয়েছে`,
            tts_option: ({ n, tag }) =>
                `বিকল্প ${n}: ${tag}`,
        },
        mr: {
            tts_wageIntro: ({ month, days, earned }) =>
                `${month} महिन्यात ${days} दिवस काम केले. एकूण ${earned} रुपये मिळाले.`,
            tts_wageSummary: ({ days, earned }) =>
                `${days} दिवस. एकूण ${earned} रुपये.`,
            tts_moneyConfirm: ({ name, amount }) =>
                `${name} ला ₹${amount} पाठवायचे आहे? वरचे बटण दाबून ठेवा.`,
            tts_moneyDone: ({ name, amount }) =>
                `${name} ला ₹${amount} यशस्वीरित्या पाठवले.`,
            tts_grievanceReview: ({ tag }) =>
                `तुम्ही निवडले: ${tag}`,
            tts_grievanceDone: ({ id }) =>
                `तक्रार क्रमांक ${id} नोंदवली गेली`,
            tts_option: ({ n, tag }) =>
                `पर्याय ${n}: ${tag}`,
        },
    };

    const fn = templates[lang]?.[key];
    return fn ? fn(vars) : STRINGS[lang][key] ?? '';
};

// Voice command normalisation per language
export type VoiceCommand = '1' | '2' | '3' | 'yes' | 'no' | 'back' | 'unknown';

const PATTERNS: Record<Lang, Record<VoiceCommand, RegExp>> = {
    hi: {
        '1': /\b(1|ek|one|एक)\b/i,
        '2': /\b(2|do|two|दो)\b/i,
        '3': /\b(3|teen|three|तीन)\b/i,
        yes: /\b(ha|haan|yes|sahi|हाँ|हां|हो)\b/i,
        no: /\b(na|nahi|no|नहीं)\b/i,
        back: /\b(back|piche|wapas|वापस)\b/i,
        unknown: /(?!)/,
    },
    ta: {
        '1': /\b(1|ondru|one|ஒன்று)\b/i,
        '2': /\b(2|irandu|two|இரண்டு)\b/i,
        '3': /\b(3|moondru|three|மூன்று)\b/i,
        yes: /\b(aam|aama|yes|ஆம்|சரி)\b/i,
        no: /\b(illai|no|இல்லை|வேண்டாம்)\b/i,
        back: /\b(back|thirumbu|திரும்பு|பின்)\b/i,
        unknown: /(?!)/,
    },
    bn: {
        '1': /\b(1|ek|one|এক)\b/i,
        '2': /\b(2|dui|two|দুই)\b/i,
        '3': /\b(3|tin|three|তিন)\b/i,
        yes: /\b(hya|ha|yes|হ্যাঁ|হা)\b/i,
        no: /\b(na|naa|no|না)\b/i,
        back: /\b(back|phire|ফিরে|পিছে)\b/i,
        unknown: /(?!)/,
    },
    mr: {
        '1': /\b(1|ek|one|एक)\b/i,
        '2': /\b(2|don|two|दोन)\b/i,
        '3': /\b(3|teen|three|तीन)\b/i,
        yes: /\b(ho|hoy|yes|हो|होय)\b/i,
        no: /\b(nahi|na|no|नाही)\b/i,
        back: /\b(back|mage|मागे|परत)\b/i,
        unknown: /(?!)/,
    },
};

export const normaliseCommand = (transcript: string, lang: Lang): VoiceCommand => {
    const clean = transcript.toLowerCase().trim();
    const p = PATTERNS[lang];
    if (p['1'].test(clean)) return '1';
    if (p['2'].test(clean)) return '2';
    if (p['3'].test(clean)) return '3';
    if (p.yes.test(clean)) return 'yes';
    if (p.no.test(clean)) return 'no';
    if (p.back.test(clean)) return 'back';
    return 'unknown';
};
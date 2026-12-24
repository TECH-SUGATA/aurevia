/* Indian languages. Hindi covers most screens; the others cover menus, login and main headings and buttons. English text is the key; anything not listed stays English. */
(() => {
  // [English, Hindi]
  const T = [
    ['Home','होम'],['Sensors','सेंसर'],['Scan','स्कैन'],['Water','पानी'],['Ask','पूछें'],['Me','मैं'],
    ['Welcome back','वापसी पर स्वागत है'],['Log in to your Aurevia account.','अपने Aurevia खाते में लॉग इन करें।'],
    ['Create your account','अपना खाता बनाएँ'],['Email address','ईमेल पता'],['Password','पासवर्ड'],
    ['Keep me signed in for 30 days','मुझे 30 दिन तक लॉग इन रखें'],['Log in','लॉग इन'],['Create account','खाता बनाएँ'],['Create an account','नया खाता बनाएँ'],
    ['Continue with Google','Google से जारी रखें'],['or continue with','या इससे जारी रखें'],['Log out','लॉग आउट'],
    ['Soil moisture','मिट्टी की नमी'],['Temperature','तापमान'],['Soil pH','मिट्टी का pH'],['Water tank','पानी की टंकी'],['Moisture','नमी'],
    ['Care plan','देखभाल योजना'],['Plant type','पौधे का प्रकार'],['My garden','मेरा बगीचा'],
    ['This week','यह सप्ताह'],['Share','साझा करें'],['In healthy range','सही सीमा में'],['Avg moisture','औसत नमी'],['Waterings','पानी दिया'],
    ['Care reminders','देखभाल रिमाइंडर'],['Wipe the leaves','पत्तियाँ पोंछें'],['Turn the pot','गमला घुमाएँ'],['Feed the plant','पौधे को खाद दें'],['Check if it needs repotting','गमला बदलने की ज़रूरत जाँचें'],['Done','हो गया'],['Due today','आज करना है'],
    ['Growth timeline','बढ़त की तस्वीरें'],['Add a photo each week to see your plant grow.','पौधे की बढ़त देखने के लिए हर हफ़्ते एक फ़ोटो जोड़ें।'],['Add photo','फ़ोटो जोड़ें'],['Delete photo','फ़ोटो हटाएँ'],['Close','बंद करें'],
    ['Check a leaf','पत्ती की जाँच'],['Take or upload a photo to look for disease.','रोग देखने के लिए फ़ोटो लें या अपलोड करें।'],['Add a leaf photo','पत्ती की फ़ोटो जोड़ें'],['📷 Open camera','📷 कैमरा खोलें'],['Choose photo','फ़ोटो चुनें'],['Leaf journal','पत्ती डायरी'],['Clear all','सब हटाएँ'],['Analyzing your leaf…','आपकी पत्ती की जाँच हो रही है…'],['What to do','क्या करें'],['Disease library','रोग जानकारी'],
    ['Connect a Raspberry Pi','Raspberry Pi जोड़ें'],['Connect device','डिवाइस जोड़ें'],['Notifications','सूचनाएँ'],['Appearance','रूप-रंग'],['Your devices','आपके डिवाइस'],['About the project','प्रोजेक्ट के बारे में'],['Developer','डेवलपर'],
    ['Fill the frame with one leaf','एक पत्ती को पूरे फ़्रेम में रखें'],['No scans yet. Take your first leaf photo.','अभी कोई स्कैन नहीं। पत्ती की पहली फ़ोटो लें।'],
    ['⬇ Download app','⬇ ऐप डाउनलोड करें'],
    ['🌿 Live plant health','🌿 पौधे की सेहत लाइव'],['🍃 AI leaf scan','🍃 AI पत्ती जाँच'],['💧 Auto watering','💧 अपने-आप सिंचाई'],
    ['Language','भाषा'],['Install app','ऐप इंस्टॉल करें'],['Install Aurevia','Aurevia इंस्टॉल करें'],['Add Aurevia to your home screen and open it like any other app.','Aurevia को होम स्क्रीन पर जोड़ें और किसी भी ऐप की तरह खोलें।'],
    ['Account','खाता'],['Log out of all devices','सभी डिवाइस से लॉग आउट'],['Delete my account','मेरा खाता हटाएँ'],['This permanently removes your plants, readings, scans and devices. It cannot be undone.','इससे आपके पौधे, रीडिंग, स्कैन और डिवाइस हमेशा के लिए हट जाएँगे। इसे वापस नहीं लाया जा सकता।'],['Delete forever','हमेशा के लिए हटाएँ'],
  ];
  const tables = { hi: new Map(T.map((r) => [r[0], r[1]])) };
  const KEYS = "Home|Sensors|Scan|Water|Ask|Me|Welcome back|Log in to your Aurevia account.|Create your account|Email address|Password|Log in|Create account|Create an account|Continue with Google|Log out|Soil moisture|Temperature|Soil pH|Water tank|Care plan|My garden|This week|Share|Care reminders|Wipe the leaves|Turn the pot|Feed the plant|Done|Growth timeline|Add photo|Check a leaf|Choose photo|📷 Open camera|Leaf journal|What to do|Disease library|Your devices|Appearance|Language|Install app|Account|Close".split('|');
  const MORE = {
  "bn": "হোম|সেন্সর|স্ক্যান|জল|জিজ্ঞাসা|আমি|আবার স্বাগতম|আপনার Aurevia অ্যাকাউন্টে লগ ইন করুন।|আপনার অ্যাকাউন্ট তৈরি করুন|ইমেল ঠিকানা|পাসওয়ার্ড|লগ ইন|অ্যাকাউন্ট তৈরি করুন|নতুন অ্যাকাউন্ট তৈরি করুন|Google দিয়ে চালিয়ে যান|লগ আউট|মাটির আর্দ্রতা|তাপমাত্রা|মাটির pH|জলের ট্যাঙ্ক|পরিচর্যা পরিকল্পনা|আমার বাগান|এই সপ্তাহ|শেয়ার|পরিচর্যার রিমাইন্ডার|পাতা মুছুন|টব ঘোরান|গাছে সার দিন|হয়ে গেছে|বেড়ে ওঠার ছবি|ছবি যোগ করুন|পাতা পরীক্ষা|ছবি বাছুন|📷 ক্যামেরা খুলুন|পাতার ডায়েরি|কী করবেন|রোগের তথ্য|আপনার ডিভাইস|চেহারা|ভাষা|অ্যাপ ইনস্টল|অ্যাকাউন্ট|বন্ধ করুন",
  "mr": "होम|सेन्सर|स्कॅन|पाणी|विचारा|मी|पुन्हा स्वागत आहे|तुमच्या Aurevia खात्यात लॉग इन करा.|तुमचे खाते तयार करा|ईमेल पत्ता|पासवर्ड|लॉग इन|खाते तयार करा|नवीन खाते तयार करा|Google सह पुढे जा|लॉग आउट|मातीतील ओलावा|तापमान|मातीचा pH|पाण्याची टाकी|काळजी योजना|माझी बाग|हा आठवडा|शेअर करा|काळजी स्मरणपत्रे|पाने पुसा|कुंडी फिरवा|झाडाला खत द्या|झाले|वाढीचे फोटो|फोटो जोडा|पान तपासा|फोटो निवडा|📷 कॅमेरा उघडा|पानांची डायरी|काय करावे|रोग माहिती|तुमची उपकरणे|दिसणे|भाषा|ॲप इन्स्टॉल करा|खाते|बंद करा",
  "te": "హోమ్|సెన్సార్లు|స్కాన్|నీరు|అడగండి|నేను|మళ్ళీ స్వాగతం|మీ Aurevia ఖాతాలోకి లాగిన్ అవ్వండి.|మీ ఖాతాను సృష్టించండి|ఈమెయిల్ చిరునామా|పాస్‌వర్డ్|లాగిన్|ఖాతా సృష్టించండి|కొత్త ఖాతా సృష్టించండి|Google తో కొనసాగండి|లాగ్ అవుట్|నేల తేమ|ఉష్ణోగ్రత|నేల pH|నీటి ట్యాంక్|సంరక్షణ ప్రణాళిక|నా తోట|ఈ వారం|షేర్ చేయండి|సంరక్షణ రిమైండర్లు|ఆకులను తుడవండి|కుండీని తిప్పండి|మొక్కకు ఎరువు వేయండి|పూర్తయింది|పెరుగుదల ఫోటోలు|ఫోటో జోడించండి|ఆకును పరీక్షించండి|ఫోటో ఎంచుకోండి|📷 కెమెరా తెరవండి|ఆకుల డైరీ|ఏమి చేయాలి|తెగుళ్ల సమాచారం|మీ పరికరాలు|రూపం|భాష|యాప్ ఇన్‌స్టాల్|ఖాతా|మూసివేయండి",
  "ta": "முகப்பு|சென்சார்கள்|ஸ்கேன்|நீர்|கேளுங்கள்|நான்|மீண்டும் வருக|உங்கள் Aurevia கணக்கில் உள்நுழையவும்.|உங்கள் கணக்கை உருவாக்கவும்|மின்னஞ்சல் முகவரி|கடவுச்சொல்|உள்நுழை|கணக்கை உருவாக்கு|புதிய கணக்கை உருவாக்கு|Google மூலம் தொடரவும்|வெளியேறு|மண் ஈரப்பதம்|வெப்பநிலை|மண் pH|நீர்த் தொட்டி|பராமரிப்புத் திட்டம்|என் தோட்டம்|இந்த வாரம்|பகிர்|பராமரிப்பு நினைவூட்டல்கள்|இலைகளைத் துடைக்கவும்|தொட்டியைத் திருப்பவும்|செடிக்கு உரமிடவும்|முடிந்தது|வளர்ச்சிப் படங்கள்|படம் சேர்|இலையைச் சோதிக்கவும்|படத்தைத் தேர்வுசெய்|📷 கேமராவைத் திற|இலைக் குறிப்பேடு|என்ன செய்வது|நோய்த் தகவல்|உங்கள் சாதனங்கள்|தோற்றம்|மொழி|செயலியை நிறுவு|கணக்கு|மூடு",
  "gu": "હોમ|સેન્સર|સ્કેન|પાણી|પૂછો|હું|ફરી સ્વાગત છે|તમારા Aurevia ખાતામાં લૉગ ઇન કરો.|તમારું ખાતું બનાવો|ઈમેલ સરનામું|પાસવર્ડ|લૉગ ઇન|ખાતું બનાવો|નવું ખાતું બનાવો|Google વડે ચાલુ રાખો|લૉગ આઉટ|માટીનો ભેજ|તાપમાન|માટીનો pH|પાણીની ટાંકી|સંભાળ યોજના|મારો બગીચો|આ અઠવાડિયું|શેર કરો|સંભાળ રિમાઇન્ડર|પાંદડાં લૂછો|કૂંડું ફેરવો|છોડને ખાતર આપો|થઈ ગયું|વૃદ્ધિના ફોટા|ફોટો ઉમેરો|પાન તપાસો|ફોટો પસંદ કરો|📷 કૅમેરા ખોલો|પાન ડાયરી|શું કરવું|રોગ માહિતી|તમારા ઉપકરણો|દેખાવ|ભાષા|ઍપ ઇન્સ્ટોલ કરો|ખાતું|બંધ કરો",
  "kn": "ಮುಖಪುಟ|ಸೆನ್ಸರ್‌ಗಳು|ಸ್ಕ್ಯಾನ್|ನೀರು|ಕೇಳಿ|ನಾನು|ಮತ್ತೆ ಸ್ವಾಗತ|ನಿಮ್ಮ Aurevia ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ.|ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ|ಇಮೇಲ್ ವಿಳಾಸ|ಪಾಸ್‌ವರ್ಡ್|ಲಾಗಿನ್|ಖಾತೆ ರಚಿಸಿ|ಹೊಸ ಖಾತೆ ರಚಿಸಿ|Google ಮೂಲಕ ಮುಂದುವರಿಸಿ|ಲಾಗ್ ಔಟ್|ಮಣ್ಣಿನ ತೇವಾಂಶ|ತಾಪಮಾನ|ಮಣ್ಣಿನ pH|ನೀರಿನ ಟ್ಯಾಂಕ್|ಆರೈಕೆ ಯೋಜನೆ|ನನ್ನ ತೋಟ|ಈ ವಾರ|ಹಂಚಿಕೊಳ್ಳಿ|ಆರೈಕೆ ಜ್ಞಾಪನೆಗಳು|ಎಲೆಗಳನ್ನು ಒರೆಸಿ|ಕುಂಡ ತಿರುಗಿಸಿ|ಗಿಡಕ್ಕೆ ಗೊಬ್ಬರ ಹಾಕಿ|ಆಯಿತು|ಬೆಳವಣಿಗೆಯ ಚಿತ್ರಗಳು|ಫೋಟೋ ಸೇರಿಸಿ|ಎಲೆ ಪರೀಕ್ಷಿಸಿ|ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ|📷 ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ|ಎಲೆ ದಿನಚರಿ|ಏನು ಮಾಡಬೇಕು|ರೋಗ ಮಾಹಿತಿ|ನಿಮ್ಮ ಸಾಧನಗಳು|ರೂಪ|ಭಾಷೆ|ಆ್ಯಪ್ ಸ್ಥಾಪಿಸಿ|ಖಾತೆ|ಮುಚ್ಚಿ",
  "ml": "ഹോം|സെൻസറുകൾ|സ്കാൻ|വെള്ളം|ചോദിക്കൂ|ഞാൻ|വീണ്ടും സ്വാഗതം|നിങ്ങളുടെ Aurevia അക്കൗണ്ടിൽ ലോഗിൻ ചെയ്യുക.|നിങ്ങളുടെ അക്കൗണ്ട് സൃഷ്ടിക്കുക|ഇമെയിൽ വിലാസം|പാസ്‌വേഡ്|ലോഗിൻ|അക്കൗണ്ട് സൃഷ്ടിക്കുക|പുതിയ അക്കൗണ്ട് സൃഷ്ടിക്കുക|Google ഉപയോഗിച്ച് തുടരുക|ലോഗ് ഔട്ട്|മണ്ണിലെ ഈർപ്പം|താപനില|മണ്ണിന്റെ pH|വെള്ള ടാങ്ക്|പരിചരണ പദ്ധതി|എന്റെ തോട്ടം|ഈ ആഴ്ച|പങ്കിടുക|പരിചരണ ഓർമ്മപ്പെടുത്തലുകൾ|ഇലകൾ തുടയ്ക്കുക|ചട്ടി തിരിക്കുക|ചെടിക്ക് വളം നൽകുക|കഴിഞ്ഞു|വളർച്ചാ ചിത്രങ്ങൾ|ഫോട്ടോ ചേർക്കുക|ഇല പരിശോധിക്കുക|ഫോട്ടോ തിരഞ്ഞെടുക്കുക|📷 ക്യാമറ തുറക്കുക|ഇല ഡയറി|എന്ത് ചെയ്യണം|രോഗ വിവരങ്ങൾ|നിങ്ങളുടെ ഉപകരണങ്ങൾ|രൂപം|ഭാഷ|ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക|അക്കൗണ്ട്|അടയ്ക്കുക",
  "pa": "ਹੋਮ|ਸੈਂਸਰ|ਸਕੈਨ|ਪਾਣੀ|ਪੁੱਛੋ|ਮੈਂ|ਮੁੜ ਜੀ ਆਇਆਂ ਨੂੰ|ਆਪਣੇ Aurevia ਖਾਤੇ ਵਿੱਚ ਲੌਗ ਇਨ ਕਰੋ।|ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ|ਈਮੇਲ ਪਤਾ|ਪਾਸਵਰਡ|ਲੌਗ ਇਨ|ਖਾਤਾ ਬਣਾਓ|ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ|Google ਨਾਲ ਜਾਰੀ ਰੱਖੋ|ਲੌਗ ਆਉਟ|ਮਿੱਟੀ ਦੀ ਨਮੀ|ਤਾਪਮਾਨ|ਮਿੱਟੀ ਦਾ pH|ਪਾਣੀ ਦੀ ਟੈਂਕੀ|ਦੇਖਭਾਲ ਯੋਜਨਾ|ਮੇਰਾ ਬਗੀਚਾ|ਇਹ ਹਫ਼ਤਾ|ਸਾਂਝਾ ਕਰੋ|ਦੇਖਭਾਲ ਰੀਮਾਈਂਡਰ|ਪੱਤੇ ਪੂੰਝੋ|ਗਮਲਾ ਘੁਮਾਓ|ਪੌਦੇ ਨੂੰ ਖਾਦ ਦਿਓ|ਹੋ ਗਿਆ|ਵਾਧੇ ਦੀਆਂ ਫੋਟੋਆਂ|ਫੋਟੋ ਜੋੜੋ|ਪੱਤੇ ਦੀ ਜਾਂਚ|ਫੋਟੋ ਚੁਣੋ|📷 ਕੈਮਰਾ ਖੋਲ੍ਹੋ|ਪੱਤਾ ਡਾਇਰੀ|ਕੀ ਕਰੀਏ|ਰੋਗ ਜਾਣਕਾਰੀ|ਤੁਹਾਡੇ ਡਿਵਾਈਸ|ਦਿੱਖ|ਭਾਸ਼ਾ|ਐਪ ਇੰਸਟਾਲ ਕਰੋ|ਖਾਤਾ|ਬੰਦ ਕਰੋ",
  "or": "ମୂଳପୃଷ୍ଠା|ସେନ୍ସର|ସ୍କାନ୍|ପାଣି|ପଚାରନ୍ତୁ|ମୁଁ|ପୁଣି ସ୍ୱାଗତ|ଆପଣଙ୍କ Aurevia ଖାତାରେ ଲଗ୍ ଇନ୍ କରନ୍ତୁ।|ଆପଣଙ୍କ ଖାତା ତିଆରି କରନ୍ତୁ|ଇମେଲ୍ ଠିକଣା|ପାସୱାର୍ଡ|ଲଗ୍ ଇନ୍|ଖାତା ତିଆରି କରନ୍ତୁ|ନୂଆ ଖାତା ତିଆରି କରନ୍ତୁ|Google ସହିତ ଆଗକୁ ବଢନ୍ତୁ|ଲଗ୍ ଆଉଟ୍|ମାଟିର ଆର୍ଦ୍ରତା|ତାପମାତ୍ରା|ମାଟିର pH|ପାଣି ଟାଙ୍କି|ଯତ୍ନ ଯୋଜନା|ମୋ ବଗିଚା|ଏହି ସପ୍ତାହ|ସେୟାର କରନ୍ତୁ|ଯତ୍ନ ସ୍ମାରକ|ପତ୍ର ପୋଛନ୍ତୁ|କୁଣ୍ଡ ଘୁରାନ୍ତୁ|ଗଛକୁ ଖତ ଦିଅନ୍ତୁ|ହୋଇଗଲା|ବୃଦ୍ଧିର ଫଟୋ|ଫଟୋ ଯୋଡନ୍ତୁ|ପତ୍ର ଯାଞ୍ଚ|ଫଟୋ ବାଛନ୍ତୁ|📷 କ୍ୟାମେରା ଖୋଲନ୍ତୁ|ପତ୍ର ଡାଏରୀ|କଣ କରିବେ|ରୋଗ ସୂଚନା|ଆପଣଙ୍କ ଡିଭାଇସ୍|ରୂପ|ଭାଷା|ଆପ୍ ଇନଷ୍ଟଲ୍ କରନ୍ତୁ|ଖାତା|ବନ୍ଦ କରନ୍ତୁ"
};
  for (const [code, list] of Object.entries(MORE)) tables[code] = new Map(list.split('|').map((v, i) => [KEYS[i], v]));
  const NAMES = { en: 'English', hi: 'हिन्दी', bn: 'বাংলা', mr: 'मराठी', te: 'తెలుగు', ta: 'தமிழ்', gu: 'ગુજરાતી', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', pa: 'ਪੰਜਾਬੀ', or: 'ଓଡ଼ିଆ' };
  const original = new WeakMap();
  let lang = 'en';
  try { lang = localStorage.getItem('aurevia_lang') || 'en'; } catch (e) {}
  if (!tables[lang]) lang = 'en';
  // Never touch what people or the AI wrote.
  const skip = 'script,style,.msg,#pn,#glist b,pre';

  function text(node) {
    if (!node.parentElement || node.parentElement.closest(skip)) return;
    let o = original.get(node);
    if (!o || node.data !== o.out) o = { en: node.data };
    const key = o.en.trim(), found = tables[lang]?.get(key);
    const due = lang === 'hi' && key.match(/^In (\d+) d$/);
    const out = found || (due ? `${due[1]} दिन में` : null);
    o.out = out ? o.en.replace(key, () => out) : o.en;
    original.set(node, o);
    if (node.data !== o.out) node.data = o.out;
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) text(n);
  }
  const watch = new MutationObserver((list) => list.forEach((m) => (m.type === 'characterData' ? text(m.target) : m.addedNodes.forEach(walk))));

  const picker = () => `<select class="sel langs" aria-label="Choose language">${Object.entries(NAMES).map(([c, n]) => `<option value="${c}">${n}</option>`).join('')}</select>`;
  $('#theme').closest('.card').insertAdjacentHTML('afterend', `<div class="card"><h2>Language</h2>${picker()}</div>`);
  $('#aform').insertAdjacentHTML('beforebegin', `<div style="margin-top:14px">${picker()}</div>`);

  function set(next) {
    lang = next; document.documentElement.lang = next;
    try { localStorage.setItem('aurevia_lang', next); } catch (e) {}
    $$('.langs').forEach((x) => { x.value = next; });
    walk(document.body);
  }
  $$('.langs').forEach((x) => { x.onchange = () => set(x.value); });
  watch.observe(document.body, { childList: true, subtree: true, characterData: true });
  set(lang);
})();

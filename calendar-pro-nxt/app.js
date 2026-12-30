/* CALENDAR PRO 2027 — local-first calendar. Legacy storage key retained. */
"use strict";
const $ = id => document.getElementById(id);
const STORAGE_KEY = "newCalendar2028.items.v1";
const LANGUAGE_KEY = "newCalendar.language";
const translations = {
 en:{eyebrow:"PLAN • ORGANIZE • CELEBRATE",tagline:"Your year, beautifully organized.",happy:"Happy New Year",newhopes:"New year • New hopes • New beginnings",monthly:"Monthly Calendar",yearly:"Yearly Calendar",events:"Events & Reminders",notes:"Notes",language:"Language",offline:"Works offline on this device",year:"Year",month:"Month",yearView:"Year",today:"Today",selectedDate:"Selected Date",addEvent:"＋ Add Event / Note",upcoming:"Upcoming Events",quote:"Dream big. Plan better. Achieve more.",footer:"A smarter way to plan every day.",backup:"Backup Data",restore:"Restore Data",addItem:"Add Event or Note",editItem:"Edit Event or Note",date:"Date",title:"Title",type:"Type",event:"Event / Reminder",note:"Note",details:"Description / Details",delete:"Delete",save:"Save",selectDate:"Select a date",noItems:"No events or notes for this date.",noUpcoming:"No upcoming events yet.",allEvents:"Events & Reminders",allNotes:"Notes",noSaved:"Nothing saved yet.",edit:"Edit",noTitle:"Untitled",backupDone:"Backup file prepared.",restoreDone:"Backup merged safely. Existing entries were preserved.",restoreError:"Could not read this backup file.",saved:"Saved.",search:"Search events and notes...",allCategories:"All categories",allPriorities:"All priorities",conflict:"Time conflict: another event overlaps this time.",reminderPermission:"Allow notifications to receive reminders while this page is open?",reminderSet:"Reminder saved. Keep this page open for in-app reminders.",restoreConfirm:"Merge this backup with your existing calendar? Existing entries will not be overwritten.",deleted:"Item deleted.",invalidTime:"End time must be later than start time.",permissionDenied:"Notifications are blocked. In-app reminders will still appear while this page is open.",reminderDue:"Reminder",allDay:"All day",location:"Location",priority:"Priority",repeat:"Repeat"},
 or:{eyebrow:"ଯୋଜନା • ସଂଗଠନ • ଉତ୍ସବ",tagline:"ଆପଣଙ୍କ ପ୍ରତିଦିନର ସୁନ୍ଦର ଯୋଜନା।",happy:"ନୂତନ ବର୍ଷର ଶୁଭେଚ୍ଛା",newhopes:"ନୂଆ ବର୍ଷ • ନୂଆ ଆଶା • ନୂଆ ଆରମ୍ଭ",monthly:"ମାସିକ କ୍ୟାଲେଣ୍ଡର",yearly:"ବାର୍ଷିକ କ୍ୟାଲେଣ୍ଡର",events:"ଇଭେଣ୍ଟ ଓ ରିମାଇଣ୍ଡର",notes:"ନୋଟ୍ସ",language:"ଭାଷା",offline:"ଏହି ଡିଭାଇସରେ ଅଫଲାଇନ୍ ଚାଲିବ",year:"ବର୍ଷ",month:"ମାସ",yearView:"ବର୍ଷ",today:"ଆଜି",selectedDate:"ବାଛିଥିବା ତାରିଖ",addEvent:"＋ ଇଭେଣ୍ଟ / ନୋଟ୍ ଯୋଡ଼ନ୍ତୁ",upcoming:"ଆଗାମୀ ଇଭେଣ୍ଟ",quote:"ବଡ଼ ସ୍ୱପ୍ନ ଦେଖନ୍ତୁ। ଭଲ ଯୋଜନା କରନ୍ତୁ। ସଫଳ ହୁଅନ୍ତୁ।",footer:"ପ୍ରତିଦିନର ଯୋଜନା ପାଇଁ ସ୍ମାର୍ଟ କ୍ୟାଲେଣ୍ଡର।",backup:"ଡାଟା ବ୍ୟାକଅପ୍",restore:"ଡାଟା ରିଷ୍ଟୋର୍",addItem:"ଇଭେଣ୍ଟ କିମ୍ବା ନୋଟ୍ ଯୋଡ଼ନ୍ତୁ",editItem:"ଇଭେଣ୍ଟ କିମ୍ବା ନୋଟ୍ ସମ୍ପାଦନ",date:"ତାରିଖ",title:"ଶୀର୍ଷକ",type:"ପ୍ରକାର",event:"ଇଭେଣ୍ଟ / ରିମାଇଣ୍ଡର",note:"ନୋଟ୍",details:"ବିବରଣୀ",delete:"ଡିଲିଟ୍",save:"ସେଭ୍",selectDate:"ଏକ ତାରିଖ ବାଛନ୍ତୁ",noItems:"ଏହି ତାରିଖ ପାଇଁ କିଛି ନାହିଁ।",noUpcoming:"କୌଣସି ଆଗାମୀ ଇଭେଣ୍ଟ ନାହିଁ।",allEvents:"ଇଭେଣ୍ଟ ଓ ରିମାଇଣ୍ଡର",allNotes:"ନୋଟ୍ସ",noSaved:"କିଛି ସେଭ୍ ହୋଇନାହିଁ।",edit:"ଏଡିଟ୍",noTitle:"ଶୀର୍ଷକ ନାହିଁ",backupDone:"ବ୍ୟାକଅପ୍ ଫାଇଲ୍ ପ୍ରସ୍ତୁତ।",restoreDone:"ପୁରୁଣା ଡାଟା ରଖି ବ୍ୟାକଅପ୍ ଯୋଡ଼ାଗଲା।",restoreError:"ବ୍ୟାକଅପ୍ ପଢ଼ିହେଲା ନାହିଁ।",saved:"ସେଭ୍ ହେଲା।",search:"ଇଭେଣ୍ଟ ଓ ନୋଟ୍ ଖୋଜନ୍ତୁ...",allCategories:"ସମସ୍ତ ବର୍ଗ",allPriorities:"ସମସ୍ତ ପ୍ରାଥମିକତା",conflict:"ଏହି ସମୟରେ ଅନ୍ୟ ଇଭେଣ୍ଟ ରହିଛି।",reminderSet:"ରିମାଇଣ୍ଡର ସେଭ୍ ହେଲା। ପେଜ୍ ଖୋଲା ରଖନ୍ତୁ।",restoreConfirm:"ପୁରୁଣା ଡାଟା ନ ବଦଳାଇ ଏହି ବ୍ୟାକଅପ୍ ଯୋଡ଼ିବେ କି?",deleted:"ଡିଲିଟ୍ ହେଲା।",invalidTime:"ଶେଷ ସମୟ ଆରମ୍ଭ ସମୟଠାରୁ ପରେ ହେବା ଦରକାର।",permissionDenied:"ନୋଟିଫିକେସନ୍ ବନ୍ଦ ଅଛି। ପେଜ୍ ଖୋଲା ଥିଲେ ରିମାଇଣ୍ଡର ଦେଖାଯିବ।",reminderDue:"ରିମାଇଣ୍ଡର"},
 hi:{eyebrow:"योजना • व्यवस्थित करें • उत्सव मनाएँ",tagline:"आपका साल, खूबसूरती से व्यवस्थित।",happy:"नववर्ष की शुभकामनाएँ",newhopes:"नया साल • नई उम्मीदें • नई शुरुआत",monthly:"मासिक कैलेंडर",yearly:"वार्षिक कैलेंडर",events:"कार्यक्रम और रिमाइंडर",notes:"नोट्स",language:"भाषा",offline:"इस डिवाइस पर ऑफलाइन काम करता है",year:"वर्ष",month:"महीना",yearView:"वर्ष",today:"आज",selectedDate:"चुनी गई तारीख",addEvent:"＋ कार्यक्रम / नोट जोड़ें",upcoming:"आगामी कार्यक्रम",quote:"बड़े सपने देखें। बेहतर योजना बनाएँ। आगे बढ़ें।",footer:"हर दिन की योजना का स्मार्ट तरीका।",backup:"डेटा बैकअप",restore:"डेटा रीस्टोर",addItem:"कार्यक्रम या नोट जोड़ें",editItem:"कार्यक्रम या नोट संपादित करें",date:"तारीख",title:"शीर्षक",type:"प्रकार",event:"कार्यक्रम / रिमाइंडर",note:"नोट",details:"विवरण",delete:"हटाएँ",save:"सेव करें",selectDate:"तारीख चुनें",noItems:"इस तारीख के लिए कुछ नहीं है।",noUpcoming:"अभी कोई आगामी कार्यक्रम नहीं है।",allEvents:"कार्यक्रम और रिमाइंडर",allNotes:"नोट्स",noSaved:"अभी कुछ सेव नहीं है।",edit:"संपादित करें",noTitle:"बिना शीर्षक",backupDone:"बैकअप फ़ाइल तैयार है।",restoreDone:"पुराना डेटा सुरक्षित रखकर बैकअप जोड़ा गया।",restoreError:"बैकअप फ़ाइल पढ़ी नहीं जा सकी।",saved:"सेव हो गया।",search:"कार्यक्रम और नोट खोजें...",allCategories:"सभी श्रेणियाँ",allPriorities:"सभी प्राथमिकताएँ",conflict:"इस समय एक अन्य कार्यक्रम मौजूद है।",reminderSet:"रिमाइंडर सेव हुआ। पेज खुला रखें।",restoreConfirm:"मौजूदा प्रविष्टियाँ सुरक्षित रखते हुए बैकअप जोड़ें?",deleted:"हटा दिया गया।",invalidTime:"समाप्ति समय, प्रारंभ समय के बाद होना चाहिए।",permissionDenied:"नोटिफिकेशन बंद हैं। पेज खुला रहने पर रिमाइंडर दिखेंगे।",reminderDue:"रिमाइंडर"}
};
const months={en:["January","February","March","April","May","June","July","August","September","October","November","December"],or:["ଜାନୁଆରୀ","ଫେବୃଆରୀ","ମାର୍ଚ୍ଚ","ଏପ୍ରିଲ","ମେ","ଜୁନ","ଜୁଲାଇ","ଅଗଷ୍ଟ","ସେପ୍ଟେମ୍ବର","ଅକ୍ଟୋବର","ନଭେମ୍ବର","ଡିସେମ୍ବର"],hi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]};
const weekdays={en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],or:["ରବି","ସୋମ","ମଙ୍ଗଳ","ବୁଧ","ଗୁରୁ","ଶୁକ୍ର","ଶନି"],hi:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],bn:["রবি","সোম","মঙ্গল","বুধ","বৃহস্পতি","শুক্র","শনি"]};
const calendarProLocales = {
 bn:"bn-IN", as:"as-IN", mr:"mr-IN", gu:"gu-IN",
 pa:"pa-IN", ta:"ta-IN", ml:"ml-IN", kn:"kn-IN", te:"te-IN"
};

const calendarProExtraTranslations = {
 bn:{eyebrow:"পরিকল্পনা • সংগঠন • উদযাপন",tagline:"আপনার বছর, সুন্দরভাবে সাজানো।",happy:"শুভ নববর্ষ",newhopes:"নতুন বছর • নতুন আশা • নতুন শুরু",monthly:"মাসিক ক্যালেন্ডার",yearly:"বার্ষিক ক্যালেন্ডার",events:"ইভেন্ট ও অনুস্মারক",notes:"নোট",language:"ভাষা",offline:"এই ডিভাইসে অফলাইনে চলে",year:"বছর",month:"মাস",today:"আজ",selectedDate:"নির্বাচিত তারিখ",addEvent:"＋ ইভেন্ট / নোট যোগ করুন",upcoming:"আসন্ন ইভেন্ট",backup:"ডেটা ব্যাকআপ",restore:"ডেটা পুনরুদ্ধার",addItem:"ইভেন্ট বা নোট যোগ করুন",editItem:"ইভেন্ট বা নোট সম্পাদনা",date:"তারিখ",title:"শিরোনাম",type:"ধরন",event:"ইভেন্ট / অনুস্মারক",note:"নোট",details:"বিবরণ",delete:"মুছুন",save:"সংরক্ষণ",search:"ইভেন্ট ও নোট খুঁজুন...",allCategories:"সব বিভাগ",allPriorities:"সব অগ্রাধিকার"},
 as:{eyebrow:"পৰিকল্পনা • সংগঠন • উদযাপন",tagline:"আপোনাৰ বছৰটো সুন্দৰকৈ সজাওক।",happy:"নৱবৰ্ষৰ শুভেচ্ছা",newhopes:"নতুন বছৰ • নতুন আশা • নতুন আৰম্ভণি",monthly:"মাহেকীয়া কেলেণ্ডাৰ",yearly:"বাৰ্ষিক কেলেণ্ডাৰ",events:"অনুষ্ঠান আৰু সোঁৱৰাই দিয়া",notes:"টোকা",language:"ভাষা",offline:"এই ডিভাইচত অফলাইন চলে",year:"বছৰ",month:"মাহ",today:"আজি",selectedDate:"নিৰ্বাচিত তাৰিখ",addEvent:"＋ অনুষ্ঠান / টোকা যোগ কৰক",upcoming:"আগন্তুক অনুষ্ঠান",backup:"ডেটা বেকআপ",restore:"ডেটা পুনৰুদ্ধাৰ",addItem:"অনুষ্ঠান বা টোকা যোগ কৰক",editItem:"অনুষ্ঠান বা টোকা সম্পাদনা",date:"তাৰিখ",title:"শিৰোনাম",type:"প্ৰকাৰ",event:"অনুষ্ঠান / সোঁৱৰনি",note:"টোকা",details:"বিৱৰণ",delete:"মচক",save:"সংৰক্ষণ",search:"অনুষ্ঠান আৰু টোকা বিচাৰক...",allCategories:"সকলো শ্ৰেণী",allPriorities:"সকলো অগ্ৰাধিকাৰ"},
 mr:{eyebrow:"नियोजन • आयोजन • उत्सव",tagline:"तुमचे वर्ष सुंदरपणे नियोजित.",happy:"नववर्षाच्या शुभेच्छा",newhopes:"नवीन वर्ष • नवीन आशा • नवीन सुरुवात",monthly:"मासिक दिनदर्शिका",yearly:"वार्षिक दिनदर्शिका",events:"कार्यक्रम आणि स्मरणपत्रे",notes:"नोंदी",language:"भाषा",offline:"या डिव्हाइसवर ऑफलाइन चालते",year:"वर्ष",month:"महिना",today:"आज",selectedDate:"निवडलेली तारीख",addEvent:"＋ कार्यक्रम / नोंद जोडा",upcoming:"आगामी कार्यक्रम",backup:"डेटाचा बॅकअप",restore:"डेटा पुनर्संचयित करा",addItem:"कार्यक्रम किंवा नोंद जोडा",editItem:"कार्यक्रम किंवा नोंद संपादित करा",date:"तारीख",title:"शीर्षक",type:"प्रकार",event:"कार्यक्रम / स्मरणपत्र",note:"नोंद",details:"तपशील",delete:"हटवा",save:"जतन करा",search:"कार्यक्रम आणि नोंदी शोधा...",allCategories:"सर्व श्रेणी",allPriorities:"सर्व प्राधान्ये"},
 gu:{eyebrow:"આયોજન • વ્યવસ્થા • ઉજવણી",tagline:"તમારું વર્ષ સુંદર રીતે ગોઠવો.",happy:"નવા વર્ષની શુભેચ્છાઓ",newhopes:"નવું વર્ષ • નવી આશા • નવી શરૂઆત",monthly:"માસિક કેલેન્ડર",yearly:"વાર્ષિક કેલેન્ડર",events:"કાર્યક્રમો અને યાદ અપાવનાર",notes:"નોંધો",language:"ભાષા",offline:"આ ઉપકરણ પર ઑફલાઇન ચાલે છે",year:"વર્ષ",month:"મહિનો",today:"આજે",selectedDate:"પસંદ કરેલી તારીખ",addEvent:"＋ કાર્યક્રમ / નોંધ ઉમેરો",upcoming:"આગામી કાર્યક્રમો",backup:"ડેટાનો બેકઅપ",restore:"ડેટા પુનઃસ્થાપિત કરો",addItem:"કાર્યક્રમ અથવા નોંધ ઉમેરો",editItem:"કાર્યક્રમ અથવા નોંધ સંપાદિત કરો",date:"તારીખ",title:"શીર્ષક",type:"પ્રકાર",event:"કાર્યક્રમ / યાદ અપાવનાર",note:"નોંધ",details:"વિગતો",delete:"કાઢી નાખો",save:"સાચવો",search:"કાર્યક્રમો અને નોંધો શોધો...",allCategories:"બધી શ્રેણીઓ",allPriorities:"બધી પ્રાથમિકતાઓ"},
 pa:{eyebrow:"ਯੋਜਨਾ • ਪ੍ਰਬੰਧ • ਜਸ਼ਨ",tagline:"ਤੁਹਾਡਾ ਸਾਲ, ਸੁੰਦਰ ਢੰਗ ਨਾਲ ਵਿਵਸਥਿਤ।",happy:"ਨਵੇਂ ਸਾਲ ਦੀਆਂ ਮੁਬਾਰਕਾਂ",newhopes:"ਨਵਾਂ ਸਾਲ • ਨਵੀਆਂ ਉਮੀਦਾਂ • ਨਵੀਂ ਸ਼ੁਰੂਆਤ",monthly:"ਮਹੀਨਾਵਾਰ ਕੈਲੰਡਰ",yearly:"ਸਾਲਾਨਾ ਕੈਲੰਡਰ",events:"ਸਮਾਗਮ ਅਤੇ ਯਾਦ-ਦਿਹਾਨੀਆਂ",notes:"ਨੋਟਸ",language:"ਭਾਸ਼ਾ",offline:"ਇਸ ਡਿਵਾਈਸ ਤੇ ਆਫਲਾਈਨ ਚੱਲਦਾ ਹੈ",year:"ਸਾਲ",month:"ਮਹੀਨਾ",today:"ਅੱਜ",selectedDate:"ਚੁਣੀ ਤਾਰੀਖ",addEvent:"＋ ਸਮਾਗਮ / ਨੋਟ ਜੋੜੋ",upcoming:"ਆਉਣ ਵਾਲੇ ਸਮਾਗਮ",backup:"ਡਾਟਾ ਬੈਕਅੱਪ",restore:"ਡਾਟਾ ਮੁੜ ਪ੍ਰਾਪਤ ਕਰੋ",addItem:"ਸਮਾਗਮ ਜਾਂ ਨੋਟ ਜੋੜੋ",editItem:"ਸਮਾਗਮ ਜਾਂ ਨੋਟ ਸੋਧੋ",date:"ਤਾਰੀਖ",title:"ਸਿਰਲੇਖ",type:"ਕਿਸਮ",event:"ਸਮਾਗਮ / ਯਾਦ-ਦਿਹਾਨੀ",note:"ਨੋਟ",details:"ਵੇਰਵਾ",delete:"ਮਿਟਾਓ",save:"ਸੰਭਾਲੋ",search:"ਸਮਾਗਮ ਅਤੇ ਨੋਟ ਖੋਜੋ...",allCategories:"ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ",allPriorities:"ਸਾਰੀਆਂ ਤਰਜੀਹਾਂ"},
 ta:{eyebrow:"திட்டமிடு • ஒழுங்குபடுத்து • கொண்டாடு",tagline:"உங்கள் ஆண்டை அழகாகத் திட்டமிடுங்கள்.",happy:"இனிய புத்தாண்டு வாழ்த்துகள்",newhopes:"புதிய ஆண்டு • புதிய நம்பிக்கைகள் • புதிய தொடக்கம்",monthly:"மாத காலண்டர்",yearly:"ஆண்டு காலண்டர்",events:"நிகழ்வுகள் மற்றும் நினைவூட்டல்கள்",notes:"குறிப்புகள்",language:"மொழி",offline:"இந்த சாதனத்தில் இணையமின்றி இயங்கும்",year:"ஆண்டு",month:"மாதம்",today:"இன்று",selectedDate:"தேர்ந்தெடுத்த தேதி",addEvent:"＋ நிகழ்வு / குறிப்பைச் சேர்க்கவும்",upcoming:"வரவிருக்கும் நிகழ்வுகள்",backup:"தரவு காப்புப்பிரதி",restore:"தரவை மீட்டமை",addItem:"நிகழ்வு அல்லது குறிப்பைச் சேர்க்கவும்",editItem:"நிகழ்வு அல்லது குறிப்பைத் திருத்தவும்",date:"தேதி",title:"தலைப்பு",type:"வகை",event:"நிகழ்வு / நினைவூட்டல்",note:"குறிப்பு",details:"விவரங்கள்",delete:"நீக்கு",save:"சேமி",search:"நிகழ்வுகள் மற்றும் குறிப்புகளைத் தேடுங்கள்...",allCategories:"அனைத்து வகைகள்",allPriorities:"அனைத்து முன்னுரிமைகள்"},
 ml:{eyebrow:"ആസൂത്രണം • ക്രമീകരണം • ആഘോഷം",tagline:"നിങ്ങളുടെ വർഷം മനോഹരമായി ക്രമീകരിക്കാം.",happy:"പുതുവത്സരാശംസകൾ",newhopes:"പുതുവർഷം • പുതിയ പ്രതീക്ഷകൾ • പുതിയ തുടക്കം",monthly:"മാസ കലണ്ടർ",yearly:"വാർഷിക കലണ്ടർ",events:"പരിപാടികളും ഓർമ്മപ്പെടുത്തലുകളും",notes:"കുറിപ്പുകൾ",language:"ഭാഷ",offline:"ഈ ഉപകരണത്തിൽ ഓഫ്‌ലൈനായി പ്രവർത്തിക്കും",year:"വർഷം",month:"മാസം",today:"ഇന്ന്",selectedDate:"തിരഞ്ഞെടുത്ത തീയതി",addEvent:"＋ പരിപാടി / കുറിപ്പ് ചേർക്കുക",upcoming:"വരാനിരിക്കുന്ന പരിപാടികൾ",backup:"ഡാറ്റ ബാക്കപ്പ്",restore:"ഡാറ്റ പുനഃസ്ഥാപിക്കുക",addItem:"പരിപാടി അല്ലെങ്കിൽ കുറിപ്പ് ചേർക്കുക",editItem:"പരിപാടി അല്ലെങ്കിൽ കുറിപ്പ് തിരുത്തുക",date:"തീയതി",title:"തലക്കെട്ട്",type:"തരം",event:"പരിപാടി / ഓർമ്മപ്പെടുത്തൽ",note:"കുറിപ്പ്",details:"വിശദാംശങ്ങൾ",delete:"ഇല്ലാതാക്കുക",save:"സേവ് ചെയ്യുക",search:"പരിപാടികളും കുറിപ്പുകളും തിരയുക...",allCategories:"എല്ലാ വിഭാഗങ്ങളും",allPriorities:"എല്ലാ മുൻഗണനകളും"},
 kn:{eyebrow:"ಯೋಜನೆ • ಸಂಘಟನೆ • ಆಚರಣೆ",tagline:"ನಿಮ್ಮ ವರ್ಷವನ್ನು ಸುಂದರವಾಗಿ ಯೋಜಿಸಿ.",happy:"ಹೊಸ ವರ್ಷದ ಶುಭಾಶಯಗಳು",newhopes:"ಹೊಸ ವರ್ಷ • ಹೊಸ ಆಶಯಗಳು • ಹೊಸ ಆರಂಭ",monthly:"ಮಾಸಿಕ ಕ್ಯಾಲೆಂಡರ್",yearly:"ವಾರ್ಷಿಕ ಕ್ಯಾಲೆಂಡರ್",events:"ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಜ್ಞಾಪನೆಗಳು",notes:"ಟಿಪ್ಪಣಿಗಳು",language:"ಭಾಷೆ",offline:"ಈ ಸಾಧನದಲ್ಲಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",year:"ವರ್ಷ",month:"ತಿಂಗಳು",today:"ಇಂದು",selectedDate:"ಆಯ್ಕೆ ಮಾಡಿದ ದಿನಾಂಕ",addEvent:"＋ ಕಾರ್ಯಕ್ರಮ / ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ",upcoming:"ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು",backup:"ಡೇಟಾ ಬ್ಯಾಕಪ್",restore:"ಡೇಟಾ ಮರುಸ್ಥಾಪಿಸಿ",addItem:"ಕಾರ್ಯಕ್ರಮ ಅಥವಾ ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ",editItem:"ಕಾರ್ಯಕ್ರಮ ಅಥವಾ ಟಿಪ್ಪಣಿ ಸಂಪಾದಿಸಿ",date:"ದಿನಾಂಕ",title:"ಶೀರ್ಷಿಕೆ",type:"ವಿಧ",event:"ಕಾರ್ಯಕ್ರಮ / ಜ್ಞಾಪನೆ",note:"ಟಿಪ್ಪಣಿ",details:"ವಿವರಗಳು",delete:"ಅಳಿಸಿ",save:"ಉಳಿಸಿ",search:"ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಟಿಪ್ಪಣಿಗಳನ್ನು ಹುಡುಕಿ...",allCategories:"ಎಲ್ಲಾ ವರ್ಗಗಳು",allPriorities:"ಎಲ್ಲಾ ಆದ್ಯತೆಗಳು"},
 te:{eyebrow:"ప్రణాళిక • నిర్వహణ • వేడుక",tagline:"మీ సంవత్సరాన్ని అందంగా నిర్వహించండి.",happy:"నూతన సంవత్సర శుభాకాంక్షలు",newhopes:"కొత్త సంవత్సరం • కొత్త ఆశలు • కొత్త ప్రారంభం",monthly:"నెలవారీ క్యాలెండర్",yearly:"వార్షిక క్యాలెండర్",events:"కార్యక్రమాలు మరియు రిమైండర్లు",notes:"గమనికలు",language:"భాష",offline:"ఈ పరికరంలో ఆఫ్‌లైన్‌లో పనిచేస్తుంది",year:"సంవత్సరం",month:"నెల",today:"ఈ రోజు",selectedDate:"ఎంచుకున్న తేదీ",addEvent:"＋ కార్యక్రమం / గమనిక జోడించండి",upcoming:"రాబోయే కార్యక్రమాలు",backup:"డేటా బ్యాకప్",restore:"డేటాను పునరుద్ధరించండి",addItem:"కార్యక్రమం లేదా గమనిక జోడించండి",editItem:"కార్యక్రమం లేదా గమనికను సవరించండి",date:"తేదీ",title:"శీర్షిక",type:"రకం",event:"కార్యక్రమం / రిమైండర్",note:"గమనిక",details:"వివరాలు",delete:"తొలగించు",save:"సేవ్ చేయండి",search:"కార్యక్రమాలు మరియు గమనికలను వెతకండి...",allCategories:"అన్ని వర్గాలు",allPriorities:"అన్ని ప్రాధాన్యతలు"}
};

Object.keys(calendarProExtraTranslations).forEach(function(code) {
  translations[code] = Object.assign({}, translations.en, calendarProExtraTranslations[code]);
});

Object.keys(calendarProLocales).forEach(function(code) {
  const locale = calendarProLocales[code];
  months[code] = Array.from({length:12}, (_,i) =>
    new Intl.DateTimeFormat(locale,{month:"long"}).format(new Date(2027,i,1))
  );
  weekdays[code] = Array.from({length:7}, (_,i) =>
    new Intl.DateTimeFormat(locale,{weekday:"short"}).format(new Date(2027,0,3+i))
  );
});
/* CALENDAR_PRO_12_LANGUAGE_UI_PATCH */
const calendarProUiText = {
bn:{close:"বন্ধ করুন",date:"তারিখ",type:"ধরন",title:"শিরোনাম",category:"বিভাগ",priority:"অগ্রাধিকার",startTime:"শুরুর সময়",endTime:"শেষের সময়",repeat:"পুনরাবৃত্তি",reminder:"অনুস্মারক",location:"স্থান",description:"বিবরণ",delete:"মুছুন",save:"সংরক্ষণ",personal:"ব্যক্তিগত",office:"অফিস",birthday:"জন্মদিন",meeting:"সভা",travel:"ভ্রমণ",health:"স্বাস্থ্য",other:"অন্যান্য",daily:"প্রতিদিন",weekly:"প্রতি সপ্তাহে",monthly:"প্রতি মাসে",yearly:"প্রতি বছর",noRepeat:"পুনরাবৃত্তি নয়",noReminder:"কোনো অনুস্মারক নেই",optionalLocation:"ঐচ্ছিক স্থান",addDetails:"প্রয়োজনীয় বিবরণ লিখুন",deleteConfirm:"এই এন্ট্রিটি মুছে ফেলবেন?",saveAnyway:"তবুও সংরক্ষণ করবেন?",profile:"প্রোফাইল",developerProfile:"ডেভেলপার প্রোফাইল",developer:"ডেভেলপার",photo:"ছবি",developerDetails:"ডেভেলপারের তথ্য পরে যোগ করা হবে।",profileInfo:"ডেভেলপারের ছবি ও তথ্য এখানে দেখানো হবে।",festivalRegion:"উৎসবের অঞ্চল",holidayCategory:"ছুটির বিভাগ",notificationsUnsupported:"এই ব্রাউজারে বিজ্ঞপ্তি সমর্থিত নয়।",allDay:"সারাদিন"},
as:{close:"বন্ধ কৰক",date:"তাৰিখ",type:"প্ৰকাৰ",title:"শিৰোনাম",category:"শ্ৰেণী",priority:"অগ্ৰাধিকাৰ",startTime:"আৰম্ভণিৰ সময়",endTime:"শেষৰ সময়",repeat:"পুনৰাবৃত্তি",reminder:"সোঁৱৰনি",location:"স্থান",description:"বিৱৰণ",delete:"মচক",save:"সংৰক্ষণ",personal:"ব্যক্তিগত",office:"কাৰ্যালয়",birthday:"জন্মদিন",meeting:"সভা",travel:"ভ্ৰমণ",health:"স্বাস্থ্য",other:"অন্যান্য",daily:"দৈনিক",weekly:"সাপ্তাহিক",monthly:"মাহেকীয়া",yearly:"বাৰ্ষিক",noRepeat:"পুনৰাবৃত্তি নহয়",noReminder:"সোঁৱৰনি নাই",optionalLocation:"ঐচ্ছিক স্থান",addDetails:"প্ৰয়োজনীয় বিৱৰণ লিখক",deleteConfirm:"এই তথ্যটো মচি পেলাবনে?",saveAnyway:"তথাপিও সংৰক্ষণ কৰিবনে?",profile:"প্ৰফাইল",developerProfile:"ডেভেলপাৰ প্ৰফাইল",developer:"ডেভেলপাৰ",photo:"ফটো",developerDetails:"ডেভেলপাৰৰ তথ্য পিছত যোগ কৰা হ’ব।",profileInfo:"ডেভেলপাৰৰ ফটো আৰু তথ্য ইয়াত দেখুওৱা হ’ব।",festivalRegion:"উৎসৱৰ অঞ্চল",holidayCategory:"বন্ধৰ শ্ৰেণী",notificationsUnsupported:"এই ব্ৰাউজাৰত জাননী সমৰ্থিত নহয়।",allDay:"গোটেই দিন"},
mr:{close:"बंद करा",date:"तारीख",type:"प्रकार",title:"शीर्षक",category:"श्रेणी",priority:"प्राधान्य",startTime:"सुरुवातीची वेळ",endTime:"समाप्तीची वेळ",repeat:"पुनरावृत्ती",reminder:"स्मरणपत्र",location:"ठिकाण",description:"वर्णन",delete:"हटवा",save:"जतन करा",personal:"वैयक्तिक",office:"कार्यालय",birthday:"वाढदिवस",meeting:"बैठक",travel:"प्रवास",health:"आरोग्य",other:"इतर",daily:"दररोज",weekly:"दर आठवड्याला",monthly:"दर महिन्याला",yearly:"दरवर्षी",noRepeat:"पुनरावृत्ती नाही",noReminder:"स्मरणपत्र नाही",optionalLocation:"ऐच्छिक ठिकाण",addDetails:"उपयुक्त तपशील लिहा",deleteConfirm:"ही नोंद हटवायची आहे का?",saveAnyway:"तरीही जतन करायचे?",profile:"प्रोफाइल",developerProfile:"डेव्हलपर प्रोफाइल",developer:"डेव्हलपर",photo:"फोटो",developerDetails:"डेव्हलपरची माहिती नंतर जोडली जाईल.",profileInfo:"डेव्हलपरचा फोटो आणि माहिती येथे दिसेल.",festivalRegion:"सणाचा प्रदेश",holidayCategory:"सुट्टीचा प्रकार",notificationsUnsupported:"या ब्राउझरमध्ये सूचना समर्थित नाहीत.",allDay:"संपूर्ण दिवस"},
gu:{close:"બંધ કરો",date:"તારીખ",type:"પ્રકાર",title:"શીર્ષક",category:"શ્રેણી",priority:"પ્રાથમિકતા",startTime:"શરૂ થવાનો સમય",endTime:"સમાપ્ત થવાનો સમય",repeat:"પુનરાવર્તન",reminder:"યાદ અપાવનાર",location:"સ્થળ",description:"વર્ણન",delete:"કાઢી નાખો",save:"સાચવો",personal:"વ્યક્તિગત",office:"ઓફિસ",birthday:"જન્મદિવસ",meeting:"બેઠક",travel:"પ્રવાસ",health:"આરોગ્ય",other:"અન્ય",daily:"દરરોજ",weekly:"દર અઠવાડિયે",monthly:"દર મહિને",yearly:"દર વર્ષે",noRepeat:"પુનરાવર્તન નહીં",noReminder:"યાદ અપાવનાર નહીં",optionalLocation:"વૈકલ્પિક સ્થળ",addDetails:"ઉપયોગી વિગતો ઉમેરો",deleteConfirm:"આ એન્ટ્રી કાઢી નાખવી છે?",saveAnyway:"તેમ છતાં સાચવવું છે?",profile:"પ્રોફાઇલ",developerProfile:"ડેવલપર પ્રોફાઇલ",developer:"ડેવલપર",photo:"ફોટો",developerDetails:"ડેવલપરની વિગતો પછી ઉમેરવામાં આવશે.",profileInfo:"ડેવલપરનો ફોટો અને માહિતી અહીં દેખાશે.",festivalRegion:"ઉત્સવનો પ્રદેશ",holidayCategory:"રજાનો પ્રકાર",notificationsUnsupported:"આ બ્રાઉઝરમાં સૂચનાઓ ઉપલબ્ધ નથી.",allDay:"આખો દિવસ"},
pa:{close:"ਬੰਦ ਕਰੋ",date:"ਤਾਰੀਖ",type:"ਕਿਸਮ",title:"ਸਿਰਲੇਖ",category:"ਸ਼੍ਰੇਣੀ",priority:"ਤਰਜੀਹ",startTime:"ਸ਼ੁਰੂ ਹੋਣ ਦਾ ਸਮਾਂ",endTime:"ਖਤਮ ਹੋਣ ਦਾ ਸਮਾਂ",repeat:"ਦੁਹਰਾਓ",reminder:"ਯਾਦ-ਦਿਹਾਨੀ",location:"ਥਾਂ",description:"ਵੇਰਵਾ",delete:"ਮਿਟਾਓ",save:"ਸੰਭਾਲੋ",personal:"ਨਿੱਜੀ",office:"ਦਫ਼ਤਰ",birthday:"ਜਨਮਦਿਨ",meeting:"ਮੀਟਿੰਗ",travel:"ਯਾਤਰਾ",health:"ਸਿਹਤ",other:"ਹੋਰ",daily:"ਰੋਜ਼ਾਨਾ",weekly:"ਹਫ਼ਤਾਵਾਰੀ",monthly:"ਮਹੀਨਾਵਾਰ",yearly:"ਸਾਲਾਨਾ",noRepeat:"ਦੁਹਰਾਓ ਨਾ",noReminder:"ਕੋਈ ਯਾਦ-ਦਿਹਾਨੀ ਨਹੀਂ",optionalLocation:"ਵਿਕਲਪਿਕ ਥਾਂ",addDetails:"ਲਾਭਦਾਇਕ ਵੇਰਵੇ ਲਿਖੋ",deleteConfirm:"ਕੀ ਇਹ ਐਂਟਰੀ ਮਿਟਾਉਣੀ ਹੈ?",saveAnyway:"ਫਿਰ ਵੀ ਸੰਭਾਲਣਾ ਹੈ?",profile:"ਪ੍ਰੋਫ਼ਾਈਲ",developerProfile:"ਡਿਵੈਲਪਰ ਪ੍ਰੋਫ਼ਾਈਲ",developer:"ਡਿਵੈਲਪਰ",photo:"ਫੋਟੋ",developerDetails:"ਡਿਵੈਲਪਰ ਦੇ ਵੇਰਵੇ ਬਾਅਦ ਵਿੱਚ ਜੋੜੇ ਜਾਣਗੇ।",profileInfo:"ਡਿਵੈਲਪਰ ਦੀ ਫੋਟੋ ਅਤੇ ਜਾਣਕਾਰੀ ਇੱਥੇ ਦਿਖਾਈ ਜਾਵੇਗੀ।",festivalRegion:"ਤਿਉਹਾਰ ਖੇਤਰ",holidayCategory:"ਛੁੱਟੀ ਸ਼੍ਰੇਣੀ",notificationsUnsupported:"ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੂਚਨਾਵਾਂ ਸਮਰਥਿਤ ਨਹੀਂ ਹਨ।",allDay:"ਸਾਰਾ ਦਿਨ"},
ta:{close:"மூடு",date:"தேதி",type:"வகை",title:"தலைப்பு",category:"வகை",priority:"முன்னுரிமை",startTime:"தொடக்க நேரம்",endTime:"முடிவு நேரம்",repeat:"மீண்டும்",reminder:"நினைவூட்டல்",location:"இடம்",description:"விளக்கம்",delete:"நீக்கு",save:"சேமி",personal:"தனிப்பட்டது",office:"அலுவலகம்",birthday:"பிறந்தநாள்",meeting:"கூட்டம்",travel:"பயணம்",health:"உடல்நலம்",other:"மற்றவை",daily:"தினமும்",weekly:"வாரந்தோறும்",monthly:"மாதந்தோறும்",yearly:"ஆண்டுதோறும்",noRepeat:"மீண்டும் வேண்டாம்",noReminder:"நினைவூட்டல் இல்லை",optionalLocation:"விருப்ப இடம்",addDetails:"விவரங்களைச் சேர்க்கவும்",deleteConfirm:"இந்த பதிவை நீக்க வேண்டுமா?",saveAnyway:"இருந்தாலும் சேமிக்கவா?",profile:"சுயவிவரம்",developerProfile:"உருவாக்குநர் சுயவிவரம்",developer:"உருவாக்குநர்",photo:"புகைப்படம்",developerDetails:"உருவாக்குநர் விவரங்கள் பின்னர் சேர்க்கப்படும்.",profileInfo:"உருவாக்குநரின் புகைப்படமும் தகவலும் இங்கே காட்டப்படும்.",festivalRegion:"திருவிழா பகுதி",holidayCategory:"விடுமுறை வகை",notificationsUnsupported:"இந்த உலாவியில் அறிவிப்புகள் ஆதரிக்கப்படவில்லை.",allDay:"முழு நாள்"},
ml:{close:"അടയ്ക്കുക",date:"തീയതി",type:"തരം",title:"തലക്കെട്ട്",category:"വിഭാഗം",priority:"മുൻഗണന",startTime:"ആരംഭ സമയം",endTime:"അവസാന സമയം",repeat:"ആവർത്തനം",reminder:"ഓർമ്മപ്പെടുത്തൽ",location:"സ്ഥലം",description:"വിവരണം",delete:"ഇല്ലാതാക്കുക",save:"സേവ് ചെയ്യുക",personal:"വ്യക്തിഗതം",office:"ഓഫീസ്",birthday:"ജന്മദിനം",meeting:"യോഗം",travel:"യാത്ര",health:"ആരോഗ്യം",other:"മറ്റുള്ളവ",daily:"ദിവസേന",weekly:"ആഴ്ചതോറും",monthly:"മാസംതോറും",yearly:"വർഷംതോറും",noRepeat:"ആവർത്തിക്കരുത്",noReminder:"ഓർമ്മപ്പെടുത്തൽ ഇല്ല",optionalLocation:"ഐച്ഛിക സ്ഥലം",addDetails:"വിശദാംശങ്ങൾ ചേർക്കുക",deleteConfirm:"ഈ എൻട്രി ഇല്ലാതാക്കണോ?",saveAnyway:"എന്നിട്ടും സേവ് ചെയ്യണോ?",profile:"പ്രൊഫൈൽ",developerProfile:"ഡെവലപ്പർ പ്രൊഫൈൽ",developer:"ഡെവലപ്പർ",photo:"ഫോട്ടോ",developerDetails:"ഡെവലപ്പറുടെ വിവരങ്ങൾ പിന്നീട് ചേർക്കും.",profileInfo:"ഡെവലപ്പറുടെ ഫോട്ടോയും വിവരങ്ങളും ഇവിടെ കാണിക്കും.",festivalRegion:"ഉത്സവ മേഖല",holidayCategory:"അവധി വിഭാഗം",notificationsUnsupported:"ഈ ബ്രൗസറിൽ അറിയിപ്പുകൾ ലഭ്യമല്ല.",allDay:"മുഴുവൻ ദിവസം"},
kn:{close:"ಮುಚ್ಚಿ",date:"ದಿನಾಂಕ",type:"ವಿಧ",title:"ಶೀರ್ಷಿಕೆ",category:"ವರ್ಗ",priority:"ಆದ್ಯತೆ",startTime:"ಪ್ರಾರಂಭ ಸಮಯ",endTime:"ಮುಕ್ತಾಯ ಸಮಯ",repeat:"ಪುನರಾವರ್ತನೆ",reminder:"ಜ್ಞಾಪನೆ",location:"ಸ್ಥಳ",description:"ವಿವರಣೆ",delete:"ಅಳಿಸಿ",save:"ಉಳಿಸಿ",personal:"ವೈಯಕ್ತಿಕ",office:"ಕಚೇರಿ",birthday:"ಜನ್ಮದಿನ",meeting:"ಸಭೆ",travel:"ಪ್ರಯಾಣ",health:"ಆರೋಗ್ಯ",other:"ಇತರೆ",daily:"ಪ್ರತಿದಿನ",weekly:"ವಾರಕ್ಕೊಮ್ಮೆ",monthly:"ತಿಂಗಳಿಗೊಮ್ಮೆ",yearly:"ವರ್ಷಕ್ಕೊಮ್ಮೆ",noRepeat:"ಪುನರಾವರ್ತನೆ ಬೇಡ",noReminder:"ಜ್ಞಾಪನೆ ಇಲ್ಲ",optionalLocation:"ಐಚ್ಛಿಕ ಸ್ಥಳ",addDetails:"ವಿವರಗಳನ್ನು ಸೇರಿಸಿ",deleteConfirm:"ಈ ದಾಖಲೆಯನ್ನು ಅಳಿಸಬೇಕೇ?",saveAnyway:"ಆದರೂ ಉಳಿಸಬೇಕೇ?",profile:"ಪ್ರೊಫೈಲ್",developerProfile:"ಡೆವಲಪರ್ ಪ್ರೊಫೈಲ್",developer:"ಡೆವಲಪರ್",photo:"ಫೋಟೋ",developerDetails:"ಡೆವಲಪರ್ ವಿವರಗಳನ್ನು ನಂತರ ಸೇರಿಸಲಾಗುತ್ತದೆ.",profileInfo:"ಡೆವಲಪರ್ ಫೋಟೋ ಮತ್ತು ಮಾಹಿತಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",festivalRegion:"ಹಬ್ಬದ ಪ್ರದೇಶ",holidayCategory:"ರಜಾ ವರ್ಗ",notificationsUnsupported:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಅಧಿಸೂಚನೆಗಳು ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.",allDay:"ಪೂರ್ಣ ದಿನ"},
te:{close:"మూసివేయి",date:"తేదీ",type:"రకం",title:"శీర్షిక",category:"వర్గం",priority:"ప్రాధాన్యత",startTime:"ప్రారంభ సమయం",endTime:"ముగింపు సమయం",repeat:"పునరావృతం",reminder:"రిమైండర్",location:"ప్రదేశం",description:"వివరణ",delete:"తొలగించు",save:"సేవ్ చేయండి",personal:"వ్యక్తిగతం",office:"కార్యాలయం",birthday:"పుట్టినరోజు",meeting:"సమావేశం",travel:"ప్రయాణం",health:"ఆరోగ్యం",other:"ఇతర",daily:"ప్రతిరోజూ",weekly:"ప్రతి వారం",monthly:"ప్రతి నెల",yearly:"ప్రతి సంవత్సరం",noRepeat:"పునరావృతం వద్దు",noReminder:"రిమైండర్ లేదు",optionalLocation:"ఐచ్ఛిక ప్రదేశం",addDetails:"వివరాలను జోడించండి",deleteConfirm:"ఈ నమోదును తొలగించాలా?",saveAnyway:"అయినా సేవ్ చేయాలా?",profile:"ప్రొఫైల్",developerProfile:"డెవలపర్ ప్రొఫైల్",developer:"డెవలపర్",photo:"ఫోటో",developerDetails:"డెవలపర్ వివరాలు తర్వాత జోడించబడతాయి.",profileInfo:"డెవలపర్ ఫోటో మరియు సమాచారం ఇక్కడ చూపబడతాయి.",festivalRegion:"పండుగ ప్రాంతం",holidayCategory:"సెలవు వర్గం",notificationsUnsupported:"ఈ బ్రౌజర్‌లో నోటిఫికేషన్‌లు అందుబాటులో లేవు.",allDay:"రోజంతా"}
};

function calendarProUi(key) {
  const pack = calendarProUiText[language];
  return pack && pack[key] ? pack[key] : t(key);
}
let language=localStorage.getItem(LANGUAGE_KEY)||"en";
let currentYear=2027,currentMonth=0,selectedDate="2027-01-01",currentView="month",activeList="event",editingId=null,items=loadItems();
const t=k=>(translations[language]||translations.en)[k]||translations.en[k]||k;
const pad=n=>String(n).padStart(2,"0");
const keyDate=(y,m,d)=>`${y}-${pad(m+1)}-${pad(d)}`;
const parseDate=s=>{const [y,m,d]=String(s).split("-").map(Number);return new Date(y,m-1,d,12);};
const todayKey=()=>{const d=new Date();return keyDate(d.getFullYear(),d.getMonth(),d.getDate());};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtDate=s=>new Intl.DateTimeFormat(({or:"or-IN",hi:"hi-IN",en:"en-IN",bn:"bn-IN",as:"as-IN",mr:"mr-IN",gu:"gu-IN",pa:"pa-IN",ta:"ta-IN",ml:"ml-IN",kn:"kn-IN",te:"te-IN"})[language]||"en-IN",{day:"numeric",month:"short",year:"numeric"}).format(parseDate(s));
function loadItems(){try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");return Array.isArray(v)?v.filter(x=>x&&x.date&&x.title).map(normalize):[];}catch{return [];}}
function normalize(x){return {id:String(x.id||makeId()),date:String(x.date),title:String(x.title||"").slice(0,100),type:x.type==="note"?"note":"event",details:String(x.details||""),category:x.category||"Other",priority:x.priority||"medium",start:x.start||"",end:x.end||"",repeat:x.repeat||"none",reminder:Number(x.reminder)||0,location:String(x.location||""),reminded:!!x.reminded};}
function makeId(){return crypto.randomUUID?crypto.randomUUID():`cp-${Date.now()}-${Math.random().toString(36).slice(2)}`;}
function saveItems(){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
/* CALENDAR_PRO_FORM_TRANSLATION_PATCH */
function applyLanguage(){
  document.documentElement.lang=language;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const k=el.dataset.i18n;
    const translated=calendarProUi(k);
    if(translated && translated!==k) el.textContent=translated;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const k=el.dataset.i18nPlaceholder;
    const translated=calendarProUi(k);
    if(translated && translated!==k) el.placeholder=translated;
  });
  $("language").value=language;
  $("searchInput").placeholder=t("search");
  render();
}
function render(){const brandMark=document.querySelector(".brand-mark");if(brandMark)brandMark.textContent=new Date().getDate(); $("heroYear").textContent=currentYear;$("greetingYear").textContent=currentYear;$("yearInput").value=currentYear;$("periodTitle").textContent=`${(months[language]||months.en)[currentMonth]} ${currentYear}`;const heroMonth=document.getElementById("heroMonth");if(heroMonth)heroMonth.textContent=(months[language]||months.en)[currentMonth];$("monthViewBtn").classList.toggle("selected",currentView==="month");$("yearViewBtn").classList.toggle("selected",currentView==="year");$("calendarView").innerHTML=currentView==="month"?renderMonth():renderYear();$("selectedDateText").textContent=selectedDate?fmtDate(selectedDate):t("selectDate");renderSelected();renderUpcoming(); }
function itemsOn(date){return items.filter(x=>x.date===date);}
function renderMonth(){const first=new Date(currentYear,currentMonth,1).getDay(),days=new Date(currentYear,currentMonth+1,0).getDate(),prevDays=new Date(currentYear,currentMonth,0).getDate();let h='<div class="weekdays">'+(weekdays[language]||weekdays.en).map(d=>`<div class="weekday">${d}</div>`).join("")+'</div><div class="calendar-grid">';for(let i=0;i<42;i++){let day,mo=currentMonth,yr=currentYear,muted=false;if(i<first){day=prevDays-first+i+1;mo--;muted=true;if(mo<0){mo=11;yr--;}}else if(i>=first+days){day=i-first-days+1;mo++;muted=true;if(mo>11){mo=0;yr++;}}else day=i-first+1;const k=keyDate(yr,mo,day),arr=itemsOn(k);h+=`<button type="button" class="day-cell ${muted?"muted":""} ${i%7===0?"sunday":""} ${i%7===6?"saturday":""} ${k===todayKey()?"today":""} ${k===selectedDate?"selected":""}" data-date="${k}"><span class="day-number">${day}</span>${arr.slice(0,2).map(x=>`<span class="day-event ${x.type==="note"?"note":""}">${esc(x.title)}</span>`).join("")}${arr.length>2?`<span class="day-event more">+${arr.length-2}</span>`:""}</button>`;}return h+"</div>";}
function renderYear(){let h='<div class="year-grid">';for(let m=0;m<12;m++){const first=new Date(currentYear,m,1).getDay(),days=new Date(currentYear,m+1,0).getDate();h+=`<div class="mini-month"><h3>${months[language][m]}</h3><div class="mini-days">${(weekdays[language]||weekdays.en).map(x=>`<b>${x.slice(0,1)}</b>`).join("")}`;for(let i=0;i<first;i++)h+="<span></span>";for(let d=1;d<=days;d++){const k=keyDate(currentYear,m,d),has=itemsOn(k).length>0;h+=`<button type="button" class="${has?"has-items":""} ${k===selectedDate?"picked":""}" data-date="${k}">${d}</button>`;}h+="</div></div>";}return h+"</div>";}
function itemMarkup(x){return `<div class="item-row"><div class="item-main"><strong>${esc(x.title)}</strong><small>${fmtDate(x.date)} · ${esc(x.category||"Other")} · ${esc(x.priority||"medium")}${x.start?" · "+esc(x.start):""}${x.location?" · "+esc(x.location):""}</small>${x.details?`<p>${esc(x.details)}</p>`:""}</div><button type="button" class="text-button edit-item" data-id="${esc(x.id)}">${t("edit")}</button></div>`;}
function renderSelected(){const arr=itemsOn(selectedDate).sort((a,b)=>(a.start||"").localeCompare(b.start||""));$("selectedDateItems").innerHTML=arr.length?arr.map(itemMarkup).join(""):`<div class="empty-hint">${t("noItems")}</div>`;}
function renderUpcoming(){const arr=items.filter(x=>x.type==="event"&&x.date>=todayKey()).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)).slice(0,6);$("upcomingList").innerHTML=arr.length?arr.map(x=>`<button class="upcoming-item" data-date="${esc(x.date)}"><strong>${esc(x.title)}</strong><small>${fmtDate(x.date)} ${x.start?`· ${esc(x.start)}`:""}</small></button>`).join(""):`<div class="empty-hint">${t("noUpcoming")}</div>`;}
function showList(type){activeList=type;$("contentGrid").classList.add("hidden");$("listView").classList.remove("hidden");$("listHeading").textContent=type==="note"?t("allNotes"):t("allEvents");document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===(type==="note"?"notes":"events")));renderList();}
function renderList(){const q=$("searchInput").value.trim().toLowerCase(),cat=$("categoryFilter").value,pri=$("priorityFilter").value;const arr=items.filter(x=>x.type===activeList&&(!q||[x.title,x.details,x.location,x.category].join(" ").toLowerCase().includes(q))&&(!cat||x.category===cat)&&(!pri||x.priority===pri)).sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));$("listResults").innerHTML=arr.length?arr.map(itemMarkup).join(""):`<p class="empty-hint">${t("noSaved")}</p>`;}
function conflictFor(data){if(data.type!=="event"||!data.start||!data.end)return "";const a=data.start,b=data.end;return items.some(x=>x.id!==data.id&&x.type==="event"&&x.date===data.date&&x.start&&x.end&&a<x.end&&b>x.start)?t("conflict"):"";}
function openDialog(date=selectedDate,item=null){editingId=item?.id||null;$("dialogTitle").textContent=item?t("editItem"):t("addItem");$("eventDate").value=date;$("eventTitle").value=item?.title||"";$("eventType").value=item?.type||"event";$("eventCategory").value=item?.category||"Personal";$("eventPriority").value=item?.priority||"medium";$("eventStart").value=item?.start||"";$("eventEnd").value=item?.end||"";$("eventRepeat").value=item?.repeat||"none";$("eventReminder").value=String(item?.reminder||0);$("eventLocation").value=item?.location||"";$("eventDetails").value=item?.details||"";$("editingId").value=editingId||"";$("deleteItemBtn").classList.toggle("hidden",!item);$("conflictMessage").textContent="";$("eventDialog").showModal();}
function saveForm(e){e.preventDefault();const data=normalize({id:editingId||makeId(),date:$("eventDate").value,title:$("eventTitle").value.trim(),type:$("eventType").value,category:$("eventCategory").value,priority:$("eventPriority").value,start:$("eventStart").value,end:$("eventEnd").value,repeat:$("eventRepeat").value,reminder:Number($("eventReminder").value),location:$("eventLocation").value.trim(),details:$("eventDetails").value.trim()});if(!data.title||!data.date)return;if(data.start&&data.end&&data.end<=data.start){$("conflictMessage").textContent=t("invalidTime");return;}const warning=conflictFor(data);if(warning&&!confirm(warning+"\nSave anyway?"))return;if(editingId)items=items.map(x=>x.id===editingId?data:x);else items.push(data);selectedDate=data.date;const d=parseDate(data.date);currentYear=d.getFullYear();currentMonth=d.getMonth();saveItems();$("eventDialog").close();render();toast(data.reminder?t("reminderSet"):t("saved"));if(data.reminder&&"Notification"in window&&Notification.permission==="default")Notification.requestPermission().catch(()=>{});}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),3200);}
function backup(){const payload={app:"CALENDAR PRO 2027",version:2,exportedAt:new Date().toISOString(),items};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`CALENDAR-PRO-backup-${todayKey()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(t("backupDone"));}
async function restore(file){try{const data=JSON.parse(await file.text());if(!data||!Array.isArray(data.items))throw Error("Invalid backup");if(!confirm(t("restoreConfirm")))return;const incoming=data.items.filter(x=>x&&x.date&&x.title).map(normalize),seen=new Set(items.map(x=>x.id));let added=0;for(const x of incoming){if(!seen.has(x.id)){items.push(x);seen.add(x.id);added++;}}saveItems();render();toast(`${t("restoreDone")} (${added})`);}catch{alert(t("restoreError"));}finally{$("restoreFile").value="";}}
function occurrenceDate(item,now){if(item.date===todayKey())return true;if(item.repeat==="none")return false;const base=parseDate(item.date),d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),start=new Date(base.getFullYear(),base.getMonth(),base.getDate(),12);if(d<start)return false;if(item.repeat==="daily")return true;if(item.repeat==="weekly")return d.getDay()===start.getDay();if(item.repeat==="monthly")return d.getDate()===start.getDate();if(item.repeat==="yearly")return d.getMonth()===start.getMonth()&&d.getDate()===start.getDate();return false;}
function checkReminders(){const now=new Date();for(const x of items){if(!x.reminder||!x.start||!occurrenceDate(x,now))continue;const [hh,mm]=x.start.split(":").map(Number),eventAt=new Date(now.getFullYear(),now.getMonth(),now.getDate(),hh,mm),dueAt=new Date(eventAt.getTime()-x.reminder*60000),key=`${x.id}:${todayKey()}`;if(now>=dueAt&&now<new Date(eventAt.getTime()+60000)&&!sessionStorage.getItem(key)){sessionStorage.setItem(key,"1");toast(`${t("reminderDue")}: ${x.title}`);if("Notification"in window&&Notification.permission==="granted")new Notification(t("reminderDue"),{body:x.title});}}}
function askNotification(){if(!("Notification"in window)){toast(calendarProUi("notificationsUnsupported"));return;}Notification.requestPermission().then(p=>toast(p==="granted"?t("reminderSet"):t("permissionDenied")));}
document.addEventListener("click",e=>{const cell=e.target.closest("[data-date]");if(cell){selectedDate=cell.dataset.date;const d=parseDate(selectedDate);currentYear=d.getFullYear();currentMonth=d.getMonth();if(currentView==="year")currentView="month";$("listView").classList.add("hidden");$("contentGrid").classList.remove("hidden");document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view==="month"));render();return;}const edit=e.target.closest(".edit-item");if(edit){const x=items.find(v=>v.id===edit.dataset.id);if(x)openDialog(x.date,x);}});
$("language").addEventListener("change",e=>{language=translations[e.target.value]?e.target.value:"en";localStorage.setItem(LANGUAGE_KEY,language);applyLanguage();});
$("prevMonth").addEventListener("click",()=>{if(--currentMonth<0){currentMonth=11;currentYear--;}currentView="month";render();});
$("nextMonth").addEventListener("click",()=>{if(++currentMonth>11){currentMonth=0;currentYear++;}currentView="month";render();});
$("yearInput").addEventListener("change",e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1900&&n<=2200){currentYear=n;selectedDate=keyDate(n,currentMonth,1);render();}else e.target.value=currentYear;});
$("monthViewBtn").addEventListener("click",()=>{currentView="month";render();});
$("yearViewBtn").addEventListener("click",()=>{currentView="year";render();});
$("todayBtn").addEventListener("click",()=>{const d=new Date();currentYear=d.getFullYear();currentMonth=d.getMonth();selectedDate=todayKey();currentView="month";render();});
$("addEventBtn").addEventListener("click",()=>openDialog());
$("closeDialog").addEventListener("click",()=>$("eventDialog").close());
$("eventForm").addEventListener("submit",saveForm);
$("deleteItemBtn").addEventListener("click",()=>{if(!editingId)return;if(!confirm(language==="en"?"Delete this entry?":(calendarProUi("deleteConfirm")||"Delete this entry?")))return;items=items.filter(x=>x.id!==editingId);saveItems();$("eventDialog").close();render();toast(t("deleted"));});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{const v=btn.dataset.view;if(v==="month"||v==="year"){$("listView").classList.add("hidden");$("contentGrid").classList.remove("hidden");currentView=v;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b===btn));render();}else showList(v==="notes"?"note":"event");}));
["searchInput","categoryFilter","priorityFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderList));
$("backupBtn").addEventListener("click",backup);
$("restoreBtn").addEventListener("click",()=>$("restoreFile").click());
$("restoreFile").addEventListener("change",e=>{const f=e.target.files?.[0];if(f)restore(f);});
$("eventStart").addEventListener("change",()=>{$("conflictMessage").textContent=conflictFor({id:editingId,date:$("eventDate").value,type:$("eventType").value,start:$("eventStart").value,end:$("eventEnd").value});});
$("eventEnd").addEventListener("change",()=>{$("conflictMessage").textContent=conflictFor({id:editingId,date:$("eventDate").value,type:$("eventType").value,start:$("eventStart").value,end:$("eventEnd").value});});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkReminders();});
applyLanguage();
checkReminders();
setInterval(checkReminders,15000);

// ================================================
// CALENDAR-PRO-2027-FEATURE-BATCH-01
// Recurring events + Date details popup + Odisha holidays
// Existing localStorage key and saved records preserved.
// ================================================

(function () {
  "use strict";

  // 2027 Odisha Government general holidays
  const calendarPro2027Holidays = [
    ["2027-01-14", "Makar Sankranti"],
    ["2027-01-26", "Republic Day"],
    ["2027-02-11", "Basanta Panchami"],
    ["2027-03-06", "Maha Shivaratri"],
    ["2027-03-10", "Id-ul-Fitre"],
    ["2027-03-22", "Dola Purnima"],
    ["2027-03-23", "Holi"],
    ["2027-03-26", "Good Friday"],
    ["2027-04-01", "Utkal Divas"],
    ["2027-04-14", "Dr. B. R. Ambedkar Jayanti / Maha Visuva Sankranti"],
    ["2027-04-15", "Shree Rama Navami"],
    ["2027-05-17", "Id-ul-Zuha"],
    ["2027-05-20", "Budhadev Jayanti / Baisakha Purnima"],
    ["2027-06-04", "Sabitri Amabasya"],
    ["2027-06-14", "Pahili Raja"],
    ["2027-06-15", "Raja Sankranti"],
    ["2027-06-16", "Muharram"],
    ["2027-07-05", "Rath Yatra"],
    ["2027-08-17", "Jhulana Purnima"],
    ["2027-08-24", "Janmasthami"],
    ["2027-09-04", "Ganesh Puja"],
    ["2027-09-06", "Day following Nuakhai"],
    ["2027-09-30", "Mahalaya"],
    ["2027-10-02", "Gandhi Jayanti"],
    ["2027-10-06", "Maha Saptami"],
    ["2027-10-07", "Maha Asthami"],
    ["2027-10-08", "Maha Navami"],
    ["2027-10-15", "Kumar Purnima"],
    ["2027-10-29", "Diwali"]
  ];

  // Important observances/festivals shown separately from the
  // Odisha Government general-holiday notification.
  const calendarPro2027Festivals = [
    ["2027-01-23", "Subash Chandra Bose Jayanti / Vir Surendrasai Jayanti"],
    ["2027-05-09", "Akshaya Tritiya / Chandan Yatra begins"],
    ["2027-06-18", "Snana Purnima (festival date)"],
    ["2027-07-13", "Bahuda Yatra"],
    ["2027-07-14", "Suna Besha"],
    ["2027-07-16", "Niladri Bije"],
    ["2027-08-15", "Independence Day"],
    ["2027-09-05", "Nuakhai"],
    ["2027-10-10", "Vijaya Dasami"],
    ["2027-11-14", "Kartika Purnima / Boita Bandana"],
    ["2027-12-01", "Konark Dance Festival begins"],
    ["2027-12-25", "Christmas"]
  ];

  function calendarProParseDate(value) {
    const parts = String(value || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
  }

  function calendarProOccursOn(item, dateString) {
    if (!item || !item.date || !dateString) return false;
    if (item.date === dateString) return true;

    const start = calendarProParseDate(item.date);
    const target = calendarProParseDate(dateString);
    if (!start || !target || target < start) return false;

    const repeat = String(item.repeat || "none").toLowerCase();
    if (repeat === "none" || repeat === "") return false;

    if (repeat === "daily") return true;
    if (repeat === "weekly") return start.getDay() === target.getDay();

    if (repeat === "monthly") {
      return start.getDate() === target.getDate();
    }

    if (repeat === "yearly") {
      return start.getMonth() === target.getMonth() &&
             start.getDate() === target.getDate();
    }

    return false;
  }

  // Extend the existing date lookup without changing saved records.
  const calendarProOriginalItemsOn = itemsOn;

  itemsOn = function (dateString) {
    const original = calendarProOriginalItemsOn(dateString) || [];
    const extra = (items || []).filter(function (item) {
      return item.date !== dateString && calendarProOccursOn(item, dateString);
    });

    const seen = new Set();
    return original.concat(extra).filter(function (item) {
      if (!item || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  };

  function calendarProGetDateEntries(dateString) {
    const government = calendarPro2027Holidays
      .filter(row => row[0] === dateString)
      .map(row => ({ name: row[1], kind: "Odisha Government Holiday" }));

    const festivals = calendarPro2027Festivals
      .filter(row => row[0] === dateString)
      .map(row => ({ name: row[1], kind: "Festival / Observance" }));

    return government.concat(festivals);
  }

  function calendarProOpenDatePopup(dateString) {
  const calendarProPopupText = {
    en:{date:"Date",events:"Events and Notes",empty:"No events or notes for this date.",untitled:"Untitled event",event:"Event",note:"Note",reminder:"Reminder",festival:"Festival",holiday:"Government Holiday",add:"Add Event / Note"},
    or:{date:"ତାରିଖ",events:"ଇଭେଣ୍ଟ ଓ ନୋଟ୍",empty:"ଏହି ତାରିଖ ପାଇଁ କୌଣସି ଇଭେଣ୍ଟ କିମ୍ବା ନୋଟ୍ ନାହିଁ।",untitled:"ଶୀର୍ଷକହୀନ ଇଭେଣ୍ଟ",event:"ଇଭେଣ୍ଟ",note:"ନୋଟ୍",reminder:"ରିମାଇଣ୍ଡର",festival:"ପର୍ବ",holiday:"ସରକାରୀ ଛୁଟି",add:"ଇଭେଣ୍ଟ / ନୋଟ୍ ଯୋଡ଼ନ୍ତୁ"},
    hi:{date:"तारीख",events:"कार्यक्रम और नोट्स",empty:"इस तारीख के लिए कोई कार्यक्रम या नोट नहीं है।",untitled:"बिना शीर्षक का कार्यक्रम",event:"कार्यक्रम",note:"नोट",reminder:"रिमाइंडर",festival:"त्योहार",holiday:"सरकारी अवकाश",add:"कार्यक्रम / नोट जोड़ें"},
    bn:{date:"তারিখ",events:"ইভেন্ট ও নোট",empty:"এই তারিখে কোনো ইভেন্ট বা নোট নেই।",untitled:"শিরোনামহীন ইভেন্ট",event:"ইভেন্ট",note:"নোট",reminder:"অনুস্মারক",festival:"উৎসব",holiday:"সরকারি ছুটি",add:"ইভেন্ট / নোট যোগ করুন"},
    as:{date:"তাৰিখ",events:"অনুষ্ঠান আৰু টোকা",empty:"এই তাৰিখত কোনো অনুষ্ঠান বা টোকা নাই।",untitled:"শিৰোনামহীন অনুষ্ঠান",event:"অনুষ্ঠান",note:"টোকা",reminder:"সোঁৱৰনি",festival:"উৎসৱ",holiday:"চৰকাৰী বন্ধ",add:"অনুষ্ঠান / টোকা যোগ কৰক"},
    mr:{date:"तारीख",events:"कार्यक्रम आणि नोंदी",empty:"या तारखेसाठी कोणताही कार्यक्रम किंवा नोंद नाही.",untitled:"शीर्षक नसलेला कार्यक्रम",event:"कार्यक्रम",note:"नोंद",reminder:"स्मरणपत्र",festival:"सण",holiday:"शासकीय सुट्टी",add:"कार्यक्रम / नोंद जोडा"},
    gu:{date:"તારીખ",events:"કાર્યક્રમો અને નોંધો",empty:"આ તારીખ માટે કોઈ કાર્યક્રમ અથવા નોંધ નથી.",untitled:"શીર્ષક વિનાનો કાર્યક્રમ",event:"કાર્યક્રમ",note:"નોંધ",reminder:"યાદ અપાવનાર",festival:"તહેવાર",holiday:"સરકારી રજા",add:"કાર્યક્રમ / નોંધ ઉમેરો"},
    pa:{date:"ਤਾਰੀਖ",events:"ਸਮਾਗਮ ਅਤੇ ਨੋਟਸ",empty:"ਇਸ ਤਾਰੀਖ ਲਈ ਕੋਈ ਸਮਾਗਮ ਜਾਂ ਨੋਟ ਨਹੀਂ ਹੈ।",untitled:"ਬਿਨਾਂ ਸਿਰਲੇਖ ਵਾਲਾ ਸਮਾਗਮ",event:"ਸਮਾਗਮ",note:"ਨੋਟ",reminder:"ਯਾਦ-ਦਿਹਾਨੀ",festival:"ਤਿਉਹਾਰ",holiday:"ਸਰਕਾਰੀ ਛੁੱਟੀ",add:"ਸਮਾਗਮ / ਨੋਟ ਜੋੜੋ"},
    ta:{date:"தேதி",events:"நிகழ்வுகள் மற்றும் குறிப்புகள்",empty:"இந்தத் தேதிக்கு நிகழ்வுகள் அல்லது குறிப்புகள் இல்லை.",untitled:"தலைப்பில்லா நிகழ்வு",event:"நிகழ்வு",note:"குறிப்பு",reminder:"நினைவூட்டல்",festival:"திருவிழா",holiday:"அரசு விடுமுறை",add:"நிகழ்வு / குறிப்பைச் சேர்க்கவும்"},
    ml:{date:"തീയതി",events:"പരിപാടികളും കുറിപ്പുകളും",empty:"ഈ തീയതിയിൽ പരിപാടികളോ കുറിപ്പുകളോ ഇല്ല.",untitled:"തലക്കെട്ടില്ലാത്ത പരിപാടി",event:"പരിപാടി",note:"കുറിപ്പ്",reminder:"ഓർമ്മപ്പെടുത്തൽ",festival:"ഉത്സവം",holiday:"സർക്കാർ അവധി",add:"പരിപാടി / കുറിപ്പ് ചേർക്കുക"},
    kn:{date:"ದಿನಾಂಕ",events:"ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಟಿಪ್ಪಣಿಗಳು",empty:"ಈ ದಿನಾಂಕಕ್ಕೆ ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮ ಅಥವಾ ಟಿಪ್ಪಣಿ ಇಲ್ಲ.",untitled:"ಶೀರ್ಷಿಕೆಯಿಲ್ಲದ ಕಾರ್ಯಕ್ರಮ",event:"ಕಾರ್ಯಕ್ರಮ",note:"ಟಿಪ್ಪಣಿ",reminder:"ಜ್ಞಾಪನೆ",festival:"ಹಬ್ಬ",holiday:"ಸರ್ಕಾರಿ ರಜೆ",add:"ಕಾರ್ಯಕ್ರಮ / ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ"},
    te:{date:"తేదీ",events:"కార్యక్రమాలు మరియు గమనికలు",empty:"ఈ తేదీకి కార్యక్రమాలు లేదా గమనికలు లేవు.",untitled:"శీర్షిక లేని కార్యక్రమం",event:"కార్యక్రమం",note:"గమనిక",reminder:"రిమైండర్",festival:"పండుగ",holiday:"ప్రభుత్వ సెలవు",add:"కార్యక్రమం / గమనిక జోడించండి"}
  };
  function calendarProPopupUi(key, code) {
    const pack = calendarProPopupText[code] || calendarProPopupText.en;
    return pack[key] || calendarProPopupText.en[key] || key;
  }

    let popup = document.getElementById("calendarProDatePopup");

    if (!popup) {
      popup = document.createElement("div");
      popup.id = "calendarProDatePopup";
      popup.className = "cp-date-popup";
      popup.setAttribute("role", "dialog");
      popup.setAttribute("aria-modal", "true");
      document.body.appendChild(popup);
    }

    popup.replaceChildren();

    const panel = document.createElement("div");
    panel.className = "cp-date-popup-panel";

    const heading = document.createElement("div");
    heading.className = "cp-date-popup-heading";

    const title = document.createElement("h2");
    const parsed = calendarProParseDate(dateString);
    const calendarProLanguage = localStorage.getItem("newCalendar.language") || "en";
    const calendarProLocale = ({en:"en-IN",or:"or-IN",hi:"hi-IN",bn:"bn-IN",as:"as-IN",mr:"mr-IN",gu:"gu-IN",pa:"pa-IN",ta:"ta-IN",ml:"ml-IN",kn:"kn-IN",te:"te-IN"})[calendarProLanguage] || "en-IN";

    title.textContent = parsed
      ? parsed.toLocaleDateString(calendarProLocale, {
          weekday: "long", day: "numeric", month: "long", year: "numeric"
        })
      : dateString;

    const close = document.createElement("button");
    close.type = "button";
    close.className = "cp-date-popup-close";
    close.textContent = calendarProUi("close") || "Close";
    close.addEventListener("click", () => popup.classList.remove("is-open"));

    heading.append(title, close);
    panel.appendChild(heading);

    const holidayEntries = calendarProGetDateEntries(dateString);
    holidayEntries.forEach(entry => {
      const block = document.createElement("div");
      block.className = "cp-popup-holiday";

      const kind = document.createElement("small");
      kind.textContent = entry.kind === "Festival" ? calendarProPopupUi("festival", calendarProLanguage) : (entry.kind === "Government Holiday" ? calendarProPopupUi("holiday", calendarProLanguage) : entry.kind);
      const name = document.createElement("strong");
            const odiaNames = {
        "Makar Sankranti":"ମକର ସଂକ୍ରାନ୍ତି",
        "Republic Day":"ଗଣତନ୍ତ୍ର ଦିବସ",
        "Basanta Panchami":"ବସନ୍ତ ପଞ୍ଚମୀ",
        "Maha Shivaratri":"ମହା ଶିବରାତ୍ରି",
        "Id-ul-Fitre":"ଇଦ୍-ଉଲ୍-ଫିତର",
        "Dola Purnima":"ଦୋଳ ପୂର୍ଣ୍ଣିମା",
        "Holi":"ହୋଲି",
        "Good Friday":"ଗୁଡ୍ ଫ୍ରାଇଡେ",
        "Utkal Divas":"ଉତ୍କଳ ଦିବସ",
        "Dr. B. R. Ambedkar Jayanti / Maha Visuva Sankranti":"ଡ. ବି. ଆର୍. ଆମ୍ବେଦକର ଜୟନ୍ତୀ / ମହା ବିଷୁବ ସଂକ୍ରାନ୍ତି",
        "Shree Rama Navami":"ଶ୍ରୀରାମ ନବମୀ",
        "Id-ul-Zuha":"ଇଦ୍-ଉଲ୍-ଜୁହା",
        "Budhadev Jayanti / Baisakha Purnima":"ବୁଦ୍ଧ ଜୟନ୍ତୀ / ବୈଶାଖ ପୂର୍ଣ୍ଣିମା",
        "Sabitri Amabasya":"ସାବିତ୍ରୀ ଅମାବାସ୍ୟା",
        "Pahili Raja":"ପହିଲି ରଜ",
        "Raja Sankranti":"ରଜ ସଂକ୍ରାନ୍ତି",
        "Muharram":"ମହରମ୍",
        "Rath Yatra":"ରଥଯାତ୍ରା",
        "Jhulana Purnima":"ଝୁଲଣ ପୂର୍ଣ୍ଣିମା",
        "Janmasthami":"ଜନ୍ମାଷ୍ଟମୀ",
        "Ganesh Puja":"ଗଣେଶ ପୂଜା",
        "Day following Nuakhai":"ନୂଆଖାଇ ପରବର୍ତ୍ତୀ ଦିନ",
        "Mahalaya":"ମହାଳୟା",
        "Gandhi Jayanti":"ଗାନ୍ଧୀ ଜୟନ୍ତୀ",
        "Maha Saptami":"ମହା ସପ୍ତମୀ",
        "Maha Asthami":"ମହା ଅଷ୍ଟମୀ",
        "Maha Navami":"ମହା ନବମୀ",
        "Kumar Purnima":"କୁମାର ପୂର୍ଣ୍ଣିମା",
        "Diwali":"ଦୀପାବଳି",
        "Subash Chandra Bose Jayanti / Vir Surendrasai Jayanti":"ସୁଭାଷ ଚନ୍ଦ୍ର ବୋଷ ଜୟନ୍ତୀ / ବୀର ସୁରେନ୍ଦ୍ର ସାଏ ଜୟନ୍ତୀ",
        "Akshaya Tritiya / Chandan Yatra begins":"ଅକ୍ଷୟ ତୃତୀୟା / ଚନ୍ଦନ ଯାତ୍ରା ଆରମ୍ଭ",
        "Snana Purnima (festival date)":"ସ୍ନାନ ପୂର୍ଣ୍ଣିମା",
        "Bahuda Yatra":"ବାହୁଡ଼ା ଯାତ୍ରା",
        "Suna Besha":"ସୁନାବେଶ",
        "Niladri Bije":"ନୀଳାଦ୍ରି ବିଜେ",
        "Independence Day":"ସ୍ୱାଧୀନତା ଦିବସ",
        "Nuakhai":"ନୂଆଖାଇ",
        "Vijaya Dasami":"ବିଜୟା ଦଶମୀ",
        "Kartika Purnima / Boita Bandana":"କାର୍ତ୍ତିକ ପୂର୍ଣ୍ଣିମା / ବୋଇତ ବନ୍ଦାଣ",
        "Konark Dance Festival begins":"କୋଣାର୍କ ନୃତ୍ୟ ଉତ୍ସବ ଆରମ୍ଭ",
        "Christmas":"ବଡ଼ଦିନ"
      };
      name.textContent = entry.displayName || (calendarProLanguage === "or" ? (odiaNames[entry.name] || entry.name) : entry.name);

      block.append(kind, name);
      panel.appendChild(block);
    });

    const eventHeading = document.createElement("h3");
    eventHeading.textContent = calendarProPopupUi("events", calendarProLanguage);
    panel.appendChild(eventHeading);

    const dayItems = itemsOn(dateString) || [];

    if (!dayItems.length) {
      const empty = document.createElement("p");
      empty.className = "cp-popup-empty";
      empty.textContent = calendarProPopupUi("empty", calendarProLanguage);
      panel.appendChild(empty);
    } else {
      dayItems.forEach(item => {
        const block = document.createElement("div");
        block.className = "cp-popup-event";

        const name = document.createElement("strong");
        name.textContent = item.title || calendarProPopupUi("untitled", calendarProLanguage);
        block.appendChild(name);

        if (item.type || item.category) {
          const meta = document.createElement("small");
          const popupType = String(item.type || "").toLowerCase();
          const translatedType = popupType === "event" ? calendarProPopupUi("event", calendarProLanguage) : (popupType === "note" ? calendarProPopupUi("note", calendarProLanguage) : (popupType === "reminder" ? calendarProPopupUi("reminder", calendarProLanguage) : item.type));
          meta.textContent = [translatedType, item.category].filter(Boolean).join(" • ");
          block.appendChild(meta);
        }

        if (item.start || item.end) {
          const time = document.createElement("small");
          time.textContent = [item.start, item.end].filter(Boolean).join(" – ");
          block.appendChild(time);
        }

        if (item.details) {
          const details = document.createElement("p");
          details.textContent = item.details;
          block.appendChild(details);
        }

        panel.appendChild(block);
      });
    }

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "cp-popup-add";
    addButton.textContent = calendarProPopupUi("add", calendarProLanguage);
    addButton.addEventListener("click", function () {
      popup.classList.remove("is-open");
      if (typeof openDialog === "function") openDialog(dateString);
    });

    panel.appendChild(addButton);
    popup.appendChild(panel);
    popup.classList.add("is-open");
  }

  // Capture date clicks before the existing calendar click handler.
  document.addEventListener("click", function (event) {
    const cell = event.target.closest("[data-date]");
    if (!cell) return;

    const dateString = cell.getAttribute("data-date");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString || "")) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    const parsed = calendarProParseDate(dateString);
    if (parsed) {
      selectedDate = dateString;
      currentYear = parsed.getFullYear();
      currentMonth = parsed.getMonth();

      if (typeof render === "function") render();
      calendarProOpenDatePopup(dateString);
    }
  }, true);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      const popup = document.getElementById("calendarProDatePopup");
      if (popup) popup.classList.remove("is-open");
    }
  });




// CALENDAR-PRO-2027-ALL-INDIA-FESTIVALS
(function () {
  const indiaFestivals2027 = [];

  function addIndiaFestival(date, en, or, hi, region, note) {
    indiaFestivals2027.push({
      id: "india-2027-" + date + "-" +
          en.replace(/[^a-z0-9]/gi, "").toLowerCase(),
      date: date,
      name: en,
      nameOr: or,
      nameHi: hi,
      region: region,
      note: note || "",
      type: "festival",
      category: "India Festival"
    });
  }

  // JANUARY - North, South, East and North-East India
  addIndiaFestival("2027-01-06", "Si Donyi Hilo", "ସି ଦୋନ୍ୟି ହିଲୋ", "सी दोनी हिलो", "Arunachal Pradesh");
  addIndiaFestival("2027-01-13", "Lohri", "ଲୋହଡ଼ି", "लोहड़ी", "Punjab, Haryana, North India");
  addIndiaFestival("2027-01-14", "Makar Sankranti / Magha Bihu", "ମକର ସଂକ୍ରାନ୍ତି / ମାଘ ବିହୁ", "मकर संक्रांति / माघ बिहू", "Pan India / Assam");
  addIndiaFestival("2027-01-15", "Pongal / Magh Bihu / Tusu Puja", "ପୋଙ୍ଗଲ / ମାଘ ବିହୁ / ଟୁସୁ ପୂଜା", "पोंगल / माघ बिहू / टुसू पूजा", "Tamil Nadu / Assam / Jharkhand");
  addIndiaFestival("2027-01-16", "Mattu Pongal / Kanuma", "ମାଟ୍ଟୁ ପୋଙ୍ଗଲ / କାନୁମା", "मट्टू पोंगल / कनुमा", "Tamil Nadu / Andhra Pradesh");
  addIndiaFestival("2027-01-22", "Tai Poosam", "ଥାଇ ପୂସମ", "थाई पूसम", "Tamil Nadu / Kerala");
  addIndiaFestival("2027-01-24", "Shab-e-Barat", "ଶବ-ଏ-ବରାତ", "शब-ए-बारात", "Pan India", "Tentative lunar-calendar date.");
  addIndiaFestival("2027-01-31", "Me-Dam-Me-Phi", "ମେ-ଡାମ-ମେ-ଫି", "मे-डाम-मे-फी", "Assam");

  // FEBRUARY
  addIndiaFestival("2027-02-11", "Basant Panchami / Saraswati Puja", "ବସନ୍ତ ପଞ୍ଚମୀ / ସରସ୍ୱତୀ ପୂଜା", "बसंत पंचमी / सरस्वती पूजा", "North, East and Central India");
  addIndiaFestival("2027-02-17", "Ali Aye Ligang", "ଆଲି ଆୟେ ଲିଗାଙ୍ଗ", "अली आय लिगांग", "Assam");
  addIndiaFestival("2027-02-19", "Chhatrapati Shivaji Maharaj Jayanti", "ଛତ୍ରପତି ଶିବାଜୀ ମହାରାଜ ଜୟନ୍ତୀ", "छत्रपति शिवाजी महाराज जयंती", "Maharashtra");
  addIndiaFestival("2027-02-20", "Guru Ravidas Jayanti", "ଗୁରୁ ରବିଦାସ ଜୟନ୍ତୀ", "गुरु रविदास जयंती", "North India");
  addIndiaFestival("2027-02-26", "Nyokum", "ନ୍ୟୋକୁମ", "न्योकुम", "Arunachal Pradesh");

  // MARCH
  addIndiaFestival("2027-03-02", "Swami Dayananda Saraswati Jayanti", "ସ୍ୱାମୀ ଦୟାନନ୍ଦ ସରସ୍ୱତୀ ଜୟନ୍ତୀ", "स्वामी दयानंद सरस्वती जयंती", "Pan India");
  addIndiaFestival("2027-03-05", "Jamat-ul-Vida", "ଜମାତ-ଉଲ-ବିଦା", "जमात-उल-विदा", "Pan India", "Islamic date subject to moon sighting.");
  addIndiaFestival("2027-03-06", "Maha Shivaratri", "ମହାଶିବରାତ୍ରି", "महाशिवरात्रि", "Pan India");
  addIndiaFestival("2027-03-10", "Eid al-Fitr", "ଇଦ୍-ଉଲ୍-ଫିତର", "ईद-उल-फितर", "Pan India", "Tentative; final date depends on moon sighting.");
  addIndiaFestival("2027-03-22", "Holika Dahan / Dol Jatra", "ହୋଲିକା ଦହନ / ଦୋଳ ଯାତ୍ରା", "होलिका दहन / डोल जात्रा", "North and East India");
  addIndiaFestival("2027-03-23", "Holi / Dhulandi", "ହୋଲି / ଧୁଳେଣ୍ଡି", "होली / धुलेंडी", "Pan India");
  addIndiaFestival("2027-03-26", "Good Friday", "ଗୁଡ୍ ଫ୍ରାଇଡେ", "गुड फ्राइडे", "Pan India");
  addIndiaFestival("2027-03-28", "Easter Sunday", "ଇଷ୍ଟର ରବିବାର", "ईस्टर रविवार", "Pan India");

  // APRIL - New Year festivals and regional celebrations
  addIndiaFestival("2027-04-05", "Mopin", "ମୋପିନ", "मोपिन", "Arunachal Pradesh");
  addIndiaFestival("2027-04-07", "Gudi Padwa / Ugadi / Cheti Chand", "ଗୁଡ଼ି ପଡ଼ୱା / ଉଗାଦି / ଚେଟି ଚାନ୍ଦ", "गुड़ी पड़वा / उगादी / चेटी चंड", "Maharashtra / Karnataka / Andhra Pradesh / Sindhi community");
  addIndiaFestival("2027-04-07", "Chaitra Navratri Begins", "ଚୈତ୍ର ନବରାତ୍ରି ଆରମ୍ଭ", "चैत्र नवरात्रि प्रारंभ", "Pan India");
  addIndiaFestival("2027-04-14", "Vaisakhi / Vishu / Puthandu", "ବୈଶାଖୀ / ବିଷୁ / ପୁଥାଣ୍ଡୁ", "बैसाखी / विशु / पुथांडु", "Punjab / Kerala / Tamil Nadu");
  addIndiaFestival("2027-04-14", "Bohag Bihu Begins", "ବ'হାଗ ବିହୁ ଆରମ୍ଭ", "बोहाग बिहू प्रारंभ", "Assam");
  addIndiaFestival("2027-04-15", "Ram Navami", "ରାମ ନବମୀ", "राम नवमी", "Pan India");
  addIndiaFestival("2027-04-15", "Pohela Boishakh / Bengali New Year", "ପହିଲା ବୈଶାଖ / ବଙ୍ଗଳା ନବବର୍ଷ", "पोइला बोइशाख / बंगाली नववर्ष", "West Bengal / Tripura");
  addIndiaFestival("2027-04-15", "Bohag Bihu", "ବ'হାଗ ବିହୁ", "बोहाग बिहू", "Assam");
  addIndiaFestival("2027-04-16", "Bohag Bihu", "ବ'হାଗ ବିହୁ", "बोहाग बिहू", "Assam");
  addIndiaFestival("2027-04-19", "Mahavir Jayanti", "ମହାବୀର ଜୟନ୍ତୀ", "महावीर जयंती", "Pan India / Jain community");
  addIndiaFestival("2027-04-20", "Hanuman Jayanti", "ହନୁମାନ ଜୟନ୍ତୀ", "हनुमान जयंती", "Pan India");

  // MAY
  addIndiaFestival("2027-05-01", "May Day", "ମେ ଦିବସ", "मई दिवस", "Pan India");
  addIndiaFestival("2027-05-09", "Rabindranath Tagore Jayanti", "ରବୀନ୍ଦ୍ରନାଥ ଟାଗୋର ଜୟନ୍ତୀ", "रवींद्रनाथ टैगोर जयंती", "West Bengal");
  addIndiaFestival("2027-05-17", "Eid al-Adha / Bakrid", "ଇଦ୍-ଉଲ୍-ଅଜହା / ବକ୍ରିଦ୍", "ईद-उल-अजहा / बकरीद", "Pan India", "Tentative; final date depends on moon sighting.");
  addIndiaFestival("2027-05-20", "Buddha Purnima", "ବୁଦ୍ଧ ପୂର୍ଣ୍ଣିମା", "बुद्ध पूर्णिमा", "Pan India / Buddhist communities");

  // JUNE
  addIndiaFestival("2027-06-16", "Muharram / Ashura", "ମୁହରମ / ଆଶୁରା", "मुहर्रम / आशूरा", "Pan India", "Tentative; final date depends on moon sighting.");

  // JULY
  addIndiaFestival("2027-07-05", "Rath Yatra", "ରଥଯାତ୍ରା", "रथ यात्रा", "Odisha and other Jagannath communities");
  addIndiaFestival("2027-07-05", "Dree Festival", "ଡ୍ରି ଉତ୍ସବ", "ड्री उत्सव", "Arunachal Pradesh");
  addIndiaFestival("2027-07-12", "Beh Deinkhlam", "ବେହ ଦେଇନଖଲାମ", "बेह देइनखलाम", "Meghalaya");

  // AUGUST
  addIndiaFestival("2027-08-15", "Independence Day", "ସ୍ୱାଧୀନତା ଦିବସ", "स्वतंत्रता दिवस", "Pan India");
  addIndiaFestival("2027-08-15", "Parsi New Year / Navroz", "ପାର୍ସୀ ନବବର୍ଷ / ନଉରୋଜ", "पारसी नववर्ष / नवरोज", "Parsi community");
  addIndiaFestival("2027-08-15", "Eid-e-Milad / Milad-un-Nabi", "ଇଦ୍-ଏ-ମିଲାଦ", "ईद-ए-मिलाद", "Pan India", "Tentative; regional dates may vary with moon sighting.");
  addIndiaFestival("2027-08-17", "Raksha Bandhan / Avani Avittam", "ରକ୍ଷା ବନ୍ଧନ / ଅବନୀ ଅବିତ୍ତମ", "रक्षाबंधन / अवनि अवित्तम", "North India / South India");
  addIndiaFestival("2027-08-24", "Sreekrishna Jayanthi", "ଶ୍ରୀକୃଷ୍ଣ ଜୟନ୍ତୀ", "श्रीकृष्ण जयंती", "Kerala");
  addIndiaFestival("2027-08-25", "Krishna Janmashtami", "ଶ୍ରୀକୃଷ୍ଣ ଜନ୍ମାଷ୍ଟମୀ", "श्रीकृष्ण जन्माष्टमी", "Pan India");
  addIndiaFestival("2027-08-28", "Ayyankali Jayanthi", "ଅୟ୍ୟନକାଳି ଜୟନ୍ତୀ", "अय्यंकाली जयंती", "Kerala");

  // SEPTEMBER
  addIndiaFestival("2027-09-01", "Solung Festival", "ସୋଲୁଙ୍ଗ ଉତ୍ସବ", "सोलुंग उत्सव", "Arunachal Pradesh");
  addIndiaFestival("2027-09-04", "Ganesh Chaturthi / Vinayaka Chaturthi", "ଗଣେଶ ଚତୁର୍ଥୀ / ବିନାୟକ ଚତୁର୍ଥୀ", "गणेश चतुर्थी / विनायक चतुर्थी", "Maharashtra / Karnataka / Pan India");
  addIndiaFestival("2027-09-11", "First Onam", "ପ୍ରଥମ ଓଣମ", "प्रथम ओणम", "Kerala");
  addIndiaFestival("2027-09-12", "Thiruvonam / Onam", "ଥିରୁଓଣମ / ଓଣମ", "थिरुवोनम / ओणम", "Kerala");
  addIndiaFestival("2027-09-13", "Third Onam", "ତୃତୀୟ ଓଣମ", "तीसरा ओणम", "Kerala");
  addIndiaFestival("2027-09-14", "Fourth Onam", "ଚତୁର୍ଥ ଓଣମ", "चौथा ओणम", "Kerala");
  addIndiaFestival("2027-09-15", "Sree Narayana Guru Jayanti", "ଶ୍ରୀ ନାରାୟଣ ଗୁରୁ ଜୟନ୍ତୀ", "श्री नारायण गुरु जयंती", "Kerala");
  addIndiaFestival("2027-09-17", "Vishwakarma Puja", "ବିଶ୍ୱକର୍ମା ପୂଜା", "विश्वकर्मा पूजा", "East and North India");

  // OCTOBER - Navratri, Durga Puja and Diwali season
  addIndiaFestival("2027-10-02", "Mahatma Gandhi Jayanti", "ମହାତ୍ମା ଗାନ୍ଧୀ ଜୟନ୍ତୀ", "महात्मा गांधी जयंती", "Pan India");
  addIndiaFestival("2027-10-06", "Durga Puja / Navratri - Saptami", "ଦୁର୍ଗାପୂଜା / ନବରାତ୍ରି - ସପ୍ତମୀ", "दुर्गा पूजा / नवरात्रि - सप्तमी", "East and North India");
  addIndiaFestival("2027-10-07", "Durga Puja - Maha Ashtami", "ଦୁର୍ଗାପୂଜା - ମହାଷ୍ଟମୀ", "दुर्गा पूजा - महाष्टमी", "East and North India");
  addIndiaFestival("2027-10-08", "Durga Puja - Maha Navami", "ଦୁର୍ଗାପୂଜା - ମହାନବମୀ", "दुर्गा पूजा - महानवमी", "East and North India");
  addIndiaFestival("2027-10-09", "Dussehra / Vijayadashami", "ଦଶହରା / ବିଜୟାଦଶମୀ", "दशहरा / विजयादशमी", "Pan India", "Some regional calendars observe Vijayadashami on October 10.");
  addIndiaFestival("2027-10-10", "Vijaya Dashami - Regional Observance", "ବିଜୟା ଦଶମୀ - ଆଞ୍ଚଳିକ ପାଳନ", "विजया दशमी - क्षेत्रीय आयोजन", "Odisha / Assam and regional communities");
  addIndiaFestival("2027-10-15", "Maharishi Valmiki Jayanti", "ମହର୍ଷି ବାଲ୍ମୀକି ଜୟନ୍ତୀ", "महर्षि वाल्मीकि जयंती", "North India");
  addIndiaFestival("2027-10-18", "Karwa Chauth", "କରୱା ଚଉଥ", "करवा चौथ", "North India");
  addIndiaFestival("2027-10-18", "Kati Bihu", "କାତି ବିହୁ", "काती बिहू", "Assam");
  addIndiaFestival("2027-10-28", "Naraka Chaturdashi / Kali Puja", "ନରକ ଚତୁର୍ଦ୍ଦଶୀ / କାଳୀପୂଜା", "नरक चतुर्दशी / काली पूजा", "South and East India");
  addIndiaFestival("2027-10-29", "Diwali / Deepavali", "ଦୀପାବଳି", "दीपावली", "Pan India");
  addIndiaFestival("2027-10-30", "Govardhan Puja / Annakut", "ଗୋବର୍ଦ୍ଧନ ପୂଜା / ଅନ୍ନକୂଟ", "गोवर्धन पूजा / अन्नकूट", "North and West India");
  addIndiaFestival("2027-10-31", "Bhai Dooj / Bhai Tika", "ଭାଇ ଦୂଜ / ଭାଇ ଟିକା", "भाई दूज / भाई टीका", "North and West India");

  // NOVEMBER
  addIndiaFestival("2027-11-04", "Chhath Puja / Surya Shashthi", "ଛଟ୍ ପୂଜା / ସୂର୍ଯ୍ୟ ଷଷ୍ଠୀ", "छठ पूजा / सूर्य षष्ठी", "Bihar / Jharkhand / Uttar Pradesh");
  addIndiaFestival("2027-11-14", "Guru Nanak Jayanti / Gurpurab", "ଗୁରୁ ନାନକ ଜୟନ୍ତୀ / ଗୁରୁପର୍ବ", "गुरु नानक जयंती / गुरुपर्व", "Punjab / Sikh communities");
  addIndiaFestival("2027-11-14", "Kartik Purnima", "କାର୍ତ୍ତିକ ପୂର୍ଣ୍ଣିମା", "कार्तिक पूर्णिमा", "Pan India");
  addIndiaFestival("2027-11-24", "Guru Tegh Bahadur Martyrdom Day", "ଗୁରୁ ତେଗ ବାହାଦୁର ସହିଦ ଦିବସ", "गुरु तेग बहादुर शहीदी दिवस", "Sikh communities");
  addIndiaFestival("2027-11-25", "Chalo Loku", "ଚାଲୋ ଲୋକୁ", "चलो लोकु", "Nagaland");

  // DECEMBER
  addIndiaFestival("2027-12-01", "Indigenous Faith Day", "ଆଦିବାସୀ ଆସ୍ଥା ଦିବସ", "स्वदेशी आस्था दिवस", "Arunachal Pradesh");
  addIndiaFestival("2027-12-25", "Christmas Day", "ବଡ଼ଦିନ / ଖ୍ରୀଷ୍ଟମାସ", "क्रिसमस", "Pan India");

  const originalIndiaGetDateEntries = calendarProGetDateEntries;

  calendarProGetDateEntries = function (dateString) {
    const existing = originalIndiaGetDateEntries(dateString) || [];
    const language = localStorage.getItem("newCalendar.language") || "en";

    const existingNames = new Set(
      existing.map(entry => String(entry.name || "").trim().toLowerCase())
    );

    const extra = indiaFestivals2027
      .filter(entry =>
        entry.date === dateString &&
        !existingNames.has(entry.name.toLowerCase())
      )
      .map(entry => ({
        ...entry,
        name: language === "or"
          ? entry.nameOr
          : language === "hi"
            ? entry.nameHi
            : entry.name
      }));

    return existing.concat(extra);
  };

  console.info(
    "CALENDAR PRO 2027 All India Festivals loaded:",
    indiaFestivals2027.length,
    "festival entries."
  );
})();
// CALENDAR-PRO-2027-WESTERN-ODISHA-FESTIVALS
(function () {
  const westernOdishaFestivals = [];

  function addWesternFestival(startDate, endDate, names, region, note) {
    const start = new Date(startDate + "T12:00:00");
    const end = new Date(endDate + "T12:00:00");

    for (let day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
      const date = [
        day.getFullYear(),
        String(day.getMonth() + 1).padStart(2, "0"),
        String(day.getDate()).padStart(2, "0")
      ].join("-");

      westernOdishaFestivals.push({
        id: "western-" + date + "-" + names.en.replace(/[^a-z0-9]/gi, "").toLowerCase(),
        date: date,
        name: names.en,
        nameOr: names.or,
        nameHi: names.hi,
        region: region,
        note: note,
        type: "festival",
        category: "Western Odisha Festival"
      });
    }
  }

  addWesternFestival(
    "2027-01-12", "2027-01-22",
    {
      en: "Bargarh Dhanu Jatra",
      or: "ବରଗଡ଼ ଧନୁଯାତ୍ରା",
      hi: "बरगढ़ धनु यात्रा"
    },
    "Bargarh",
    "11-day open-air theatre festival."
  );

  addWesternFestival(
    "2027-01-22", "2027-01-22",
    {
      en: "Puspuni",
      or: "ପୁଷପୁନି",
      hi: "पुसपुनी"
    },
    "Western Odisha",
    "Harvest celebration observed around Pausha Purnima."
  );

  addWesternFestival(
    "2027-05-18", "2027-05-18",
    {
      en: "Harishankar Nrusimha Chaturdashi",
      or: "ହରିଶଙ୍କର ନୃସିଂହ ଚତୁର୍ଦ୍ଦଶୀ",
      hi: "हरिशंकर नृसिंह चतुर्दशी"
    },
    "Harishankar, Balangir",
    "Regional pilgrimage and festival; verify local jatra programme."
  );

  addWesternFestival(
    "2027-06-09", "2027-06-09",
    {
      en: "Sambalpur Sital Sasthi",
      or: "ସମ୍ବଲପୁର ଶୀତଳଷଷ୍ଠୀ",
      hi: "संबलपुर शीतल षष्ठी"
    },
    "Sambalpur",
    "2027 panchang date; local procession schedule may span several days."
  );

  addWesternFestival(
    "2027-09-05", "2027-09-05",
    {
      en: "Nuakhai - Sambalpuri / Kosli",
      or: "ସମ୍ବଲପୁରୀ / କୋଶଳୀ ନୂଆଖାଇ",
      hi: "संबलपुरी / कोसली नुआखाई"
    },
    "Western Odisha",
    "2027 Odisha Government holiday notification date."
  );

  addWesternFestival(
    "2027-09-06", "2027-09-06",
    {
      en: "Nuakhai Juhar",
      or: "ନୂଆଖାଇ ଜୁହାର",
      hi: "नुआखाई जुहार"
    },
    "Western Odisha",
    "Day following Nuakhai; regional family greetings and visits."
  );

  const originalGetDateEntries = calendarProGetDateEntries;

  calendarProGetDateEntries = function (dateString) {
    const existing = originalGetDateEntries(dateString) || [];
    const language = localStorage.getItem("newCalendar.language") || "en";

    const extra = westernOdishaFestivals
      .filter(entry => entry.date === dateString)
      .map(entry => ({
        ...entry,
        name: language === "or"
          ? entry.nameOr
          : language === "hi"
            ? entry.nameHi
            : entry.name
      }));

    return existing.concat(extra);
  };

  console.info(
    "CALENDAR PRO 2027 Western Odisha Festivals loaded:",
    westernOdishaFestivals.length,
    "festival dates."
  );
})();

// CALENDAR-PRO-2027-REGION-FILTER-AND-HOLIDAY-CATEGORIES
(function () {
  const regionKey = "calendarPro.regionFilter.v1";

  const regionOptions = [
    ["all", "All India"],
    ["andhra-pradesh", "Andhra Pradesh"],
    ["arunachal-pradesh", "Arunachal Pradesh"],
    ["assam", "Assam"],
    ["bihar", "Bihar"],
    ["chhattisgarh", "Chhattisgarh"],
    ["goa", "Goa"],
    ["gujarat", "Gujarat"],
    ["haryana", "Haryana"],
    ["himachal-pradesh", "Himachal Pradesh"],
    ["jharkhand", "Jharkhand"],
    ["karnataka", "Karnataka"],
    ["kerala", "Kerala"],
    ["madhya-pradesh", "Madhya Pradesh"],
    ["maharashtra", "Maharashtra"],
    ["manipur", "Manipur"],
    ["meghalaya", "Meghalaya"],
    ["mizoram", "Mizoram"],
    ["nagaland", "Nagaland"],
    ["odisha", "Odisha"],
    ["punjab", "Punjab"],
    ["rajasthan", "Rajasthan"],
    ["sikkim", "Sikkim"],
    ["tamil-nadu", "Tamil Nadu"],
    ["telangana", "Telangana"],
    ["tripura", "Tripura"],
    ["uttar-pradesh", "Uttar Pradesh"],
    ["uttarakhand", "Uttarakhand"],
    ["west-bengal-kolkata", "West Bengal / Kolkata"],
    ["western-odisha", "Western Odisha"],
    ["andaman-nicobar", "Andaman and Nicobar Islands"],
    ["chandigarh", "Chandigarh"],
    ["dadra-nagar-haveli-daman-diu", "Dadra and Nagar Haveli and Daman and Diu"],
    ["delhi", "Delhi"],
    ["jammu-kashmir", "Jammu and Kashmir"],
    ["ladakh", "Ladakh"],
    ["lakshadweep", "Lakshadweep"],
    ["puducherry", "Puducherry"]
  ];

  let selectedRegion = localStorage.getItem(regionKey) || "all";

  if (!regionOptions.some(option => option[0] === selectedRegion)) {
    selectedRegion = "all";
  }

  // Add a separate region selector below the existing language selector.
  const languageSelect = document.getElementById("language");
  const sideBottom = document.querySelector(".side-bottom");

  if (languageSelect && sideBottom &&
      !document.getElementById("calendarProRegionFilter")) {
    const label = document.createElement("label");
    label.htmlFor = "calendarProRegionFilter";
    label.textContent = "Festival Region";

    const select = document.createElement("select");
    select.id = "calendarProRegionFilter";
    select.setAttribute("aria-label", label.textContent);
    select.style.width = "100%";

    regionOptions.forEach(function (option) {
      const item = document.createElement("option");
      item.value = option[0];
      item.textContent = option[1];
      select.appendChild(item);
    });

    select.value = selectedRegion;

    languageSelect.insertAdjacentElement("afterend", label);
    label.insertAdjacentElement("afterend", select);

    select.addEventListener("change", function () {
      selectedRegion = select.value;
      localStorage.setItem(regionKey, selectedRegion);

      if (typeof render === "function") {
        render();
      }
    });
  }

  // CALENDAR PRO 2027 - AI TRANSLATE REGION SELECTOR
  if (languageSelect && sideBottom &&
      !document.getElementById("calendarProAiTranslateRegion")) {

    const aiLabel = document.createElement("label");
    aiLabel.htmlFor = "calendarProAiTranslateRegion";
    aiLabel.textContent = "AI Translate Language / Region";

    const aiSelect = document.createElement("select");
    aiSelect.id = "calendarProAiTranslateRegion";
    aiSelect.setAttribute("aria-label", aiLabel.textContent);
    aiSelect.style.width = "100%";

    const regionLanguageMap = {
      "all": ["en", "English / App Language"],
      "andhra-pradesh": ["te", "Telugu"],
      "arunachal-pradesh": ["hi", "Hindi fallback"],
      "assam": ["as", "Assamese"],
      "bihar": ["hi", "Hindi"],
      "chhattisgarh": ["hi", "Hindi"],
      "goa": ["hi", "Hindi fallback"],
      "gujarat": ["gu", "Gujarati"],
      "haryana": ["hi", "Hindi"],
      "himachal-pradesh": ["hi", "Hindi"],
      "jharkhand": ["hi", "Hindi"],
      "karnataka": ["kn", "Kannada"],
      "kerala": ["ml", "Malayalam"],
      "madhya-pradesh": ["hi", "Hindi"],
      "maharashtra": ["mr", "Marathi"],
      "manipur": ["hi", "Hindi fallback"],
      "meghalaya": ["hi", "Hindi fallback"],
      "mizoram": ["hi", "Hindi fallback"],
      "nagaland": ["hi", "Hindi fallback"],
      "odisha": ["or", "Odia"],
      "punjab": ["pa", "Punjabi"],
      "rajasthan": ["hi", "Hindi"],
      "sikkim": ["hi", "Hindi fallback"],
      "tamil-nadu": ["ta", "Tamil"],
      "telangana": ["te", "Telugu"],
      "tripura": ["hi", "Hindi fallback"],
      "uttar-pradesh": ["hi", "Hindi"],
      "uttarakhand": ["hi", "Hindi"],
      "west-bengal-kolkata": ["bn", "Bengali"],
      "western-odisha": ["or", "Odia"],
      "andaman-nicobar": ["hi", "Hindi fallback"],
      "chandigarh": ["pa", "Punjabi"],
      "dadra-nagar-haveli-daman-diu": ["hi", "Hindi fallback"],
      "delhi": ["hi", "Hindi"],
      "jammu-kashmir": ["hi", "Hindi fallback"],
      "ladakh": ["hi", "Hindi fallback"],
      "lakshadweep": ["ml", "Malayalam"],
      "puducherry": ["ta", "Tamil"]
    };

    regionOptions.forEach(function (option) {
      const languageInfo = regionLanguageMap[option[0]] || ["hi", "Hindi fallback"];
      const item = document.createElement("option");
      item.value = option[0];
      item.textContent = option[1] + " — " + languageInfo[1];
      aiSelect.appendChild(item);
    });

    const savedAiRegion = localStorage.getItem("calendarPro.aiTranslateRegion.v1") || selectedRegion;
    aiSelect.value = regionOptions.some(option => option[0] === savedAiRegion)
      ? savedAiRegion : selectedRegion;
    localStorage.setItem("calendarPro.aiTranslateRegion.v1", aiSelect.value);

    const existingRegionSelect = document.getElementById("calendarProRegionFilter");
    if (existingRegionSelect) {
      existingRegionSelect.insertAdjacentElement("afterend", aiLabel);
      aiLabel.insertAdjacentElement("afterend", aiSelect);

    } else {
      languageSelect.insertAdjacentElement("afterend", aiLabel);
      aiLabel.insertAdjacentElement("afterend", aiSelect);
    }

    aiSelect.addEventListener("change", function () {
      const chosenRegion = aiSelect.value;
      localStorage.setItem("calendarPro.aiTranslateRegion.v1", chosenRegion);

      if (typeof render === "function") {
        render();
      }
    });
  }
  const nationalPublicNames = new Set([
    "republic day",
    "independence day",
    "gandhi jayanti"
  ]);

  function regionMatches(entry, region) {
    const name = String(entry.name || "").toLowerCase();
    const location = String(entry.region || "").toLowerCase();
    const kind = String(entry.kind || "").toLowerCase();

    if (region === "all") return true;

    // National public holidays remain visible in every region.
    if (nationalPublicNames.has(name)) return true;

    // Existing Odisha government holidays are shown for Odisha
    // and All India, not as holidays of other states.
    if (kind === "odisha government holiday") {
      return region === "odisha" || region === "western-odisha";
    }

    const matches = {
      "odisha": ["odisha", "western odisha", "bargarh", "sambalpur", "balangir", "harishankar"],
      "western-odisha": ["odisha", "western odisha", "bargarh", "sambalpur", "balangir", "harishankar"],
      "andhra-pradesh": ["andhra pradesh", "andhra-pradesh"],
      "arunachal-pradesh": ["arunachal"],
      "assam": ["assam"],
      "bihar": ["bihar"],
      "chhattisgarh": ["chhattisgarh"],
      "goa": ["goa"],
      "gujarat": ["gujarat"],
      "haryana": ["haryana"],
      "himachal-pradesh": ["himachal"],
      "jharkhand": ["jharkhand"],
      "karnataka": ["karnataka"],
      "kerala": ["kerala"],
      "madhya-pradesh": ["madhya pradesh", "madhya-pradesh"],
      "maharashtra": ["maharashtra"],
      "manipur": ["manipur"],
      "meghalaya": ["meghalaya"],
      "mizoram": ["mizoram"],
      "nagaland": ["nagaland"],
      "punjab": ["punjab"],
      "rajasthan": ["rajasthan"],
      "sikkim": ["sikkim"],
      "tamil-nadu": ["tamil nadu", "tamil-nadu"],
      "telangana": ["telangana"],
      "tripura": ["tripura"],
      "uttar-pradesh": ["uttar pradesh", "uttar-pradesh"],
      "uttarakhand": ["uttarakhand", "uttaranchal"],
      "west-bengal-kolkata": ["west bengal", "west-bengal", "kolkata"],
      "andaman-nicobar": ["andaman", "nicobar"],
      "chandigarh": ["chandigarh"],
      "dadra-nagar-haveli-daman-diu": ["dadra", "nagar haveli", "daman", "diu"],
      "delhi": ["delhi", "new delhi"],
      "jammu-kashmir": ["jammu", "kashmir"],
      "ladakh": ["ladakh"],
      "lakshadweep": ["lakshadweep"],
      "puducherry": ["puducherry", "pondicherry"]
    };

    // CALENDAR-PRO-2027-PAN-INDIA-REGION-FIX
    // Pan-India festivals must remain visible in every selected State/UT.
    if (location.includes("pan india")) return true;

    const terms = matches[region] || [];

    // Older Odisha festival records do not have region metadata.
    if (!location && kind === "festival / observance") {
      return region === "odisha" || region === "western-odisha";
    }

    // Include Odisha-wide festivals in the Western Odisha view too.
    if (region === "western-odisha" &&
        !location &&
        kind === "festival / observance") {
      return true;
    }

    // CALENDAR-PRO-2027-REGIONAL-GROUP-MAPPING
    // Map broad regional festival tags to the relevant States and UTs.
    const regionalGroups = [
      {
        tag: "north india",
        regions: [
          "punjab", "haryana", "himachal-pradesh",
          "jammu-kashmir", "ladakh", "delhi",
          "uttar-pradesh", "uttarakhand", "rajasthan",
          "chandigarh"
        ]
      },
      {
        tag: "south india",
        regions: [
          "andhra-pradesh", "karnataka", "kerala",
          "tamil-nadu", "telangana", "puducherry"
        ]
      },
      {
        tag: "east india",
        regions: [
          "bihar", "jharkhand", "odisha",
          "western-odisha", "west-bengal-kolkata"
        ]
      },
      {
        tag: "central india",
        regions: ["madhya-pradesh", "chhattisgarh"]
      },
      {
        tag: "north and east india",
        regions: [
          "punjab", "haryana", "himachal-pradesh",
          "jammu-kashmir", "ladakh", "delhi",
          "uttar-pradesh", "uttarakhand", "rajasthan",
          "chandigarh", "bihar", "jharkhand",
          "odisha", "western-odisha", "west-bengal-kolkata"
        ]
      },
      {
        tag: "east and north india",
        regions: [
          "punjab", "haryana", "himachal-pradesh",
          "jammu-kashmir", "ladakh", "delhi",
          "uttar-pradesh", "uttarakhand", "rajasthan",
          "chandigarh", "bihar", "jharkhand",
          "odisha", "western-odisha", "west-bengal-kolkata"
        ]
      },
      {
        tag: "north, east and central india",
        regions: [
          "punjab", "haryana", "himachal-pradesh",
          "jammu-kashmir", "ladakh", "delhi",
          "uttar-pradesh", "uttarakhand", "rajasthan",
          "chandigarh", "bihar", "jharkhand",
          "odisha", "western-odisha", "west-bengal-kolkata",
          "madhya-pradesh", "chhattisgarh"
        ]
      },
      {
        tag: "south and east india",
        regions: [
          "andhra-pradesh", "karnataka", "kerala",
          "tamil-nadu", "telangana", "puducherry",
          "bihar", "jharkhand", "odisha",
          "western-odisha", "west-bengal-kolkata"
        ]
      },
      {
        tag: "north and west india",
        regions: [
          "punjab", "haryana", "himachal-pradesh",
          "jammu-kashmir", "ladakh", "delhi",
          "uttar-pradesh", "uttarakhand", "rajasthan",
          "chandigarh", "gujarat", "maharashtra", "goa"
        ]
      },
      {
        tag: "north and south india",
        regions: [
          "punjab", "haryana", "himachal-pradesh",
          "jammu-kashmir", "ladakh", "delhi",
          "uttar-pradesh", "uttarakhand", "rajasthan",
          "chandigarh", "andhra-pradesh", "karnataka",
          "kerala", "tamil-nadu", "telangana", "puducherry"
        ]
      }
    ];

    if (regionalGroups.some(group =>
      location.includes(group.tag) &&
      group.regions.includes(region)
    )) {
      return true;
    }

    return terms.some(term => location.includes(term));
  }

  const originalRegionGetDateEntries = calendarProGetDateEntries;

  calendarProGetDateEntries = function (dateString) {
    const entries = originalRegionGetDateEntries(dateString) || [];

    return entries
      .filter(entry => regionMatches(entry, selectedRegion))
      .map(entry => {
        const copy = { ...entry };
        const normalizedName = String(copy.name || "").trim().toLowerCase();

        if (nationalPublicNames.has(normalizedName)) {
          copy.kind = "India Public / National Holiday";
        }

        return copy;
      });
  };

  console.info(
    "CALENDAR PRO 2027 Region Filter loaded:",
    selectedRegion
  );
})();

// CALENDAR-PRO-2027-INDIA-CENTRAL-GOVT-HOLIDAYS
(function () {
  const centralGovernmentHolidays2027 = [
    ["2027-01-26", "Republic Day"],
    ["2027-03-10", "Id-ul-Fitr"],
    ["2027-03-26", "Good Friday"],
    ["2027-04-19", "Mahavir Jayanti"],
    ["2027-05-17", "Id-ul-Zuha (Bakrid)"],
    ["2027-05-20", "Buddha Purnima"],
    ["2027-06-16", "Muharram"],
    ["2027-08-15", "Independence Day"],
    ["2027-08-15", "Milad-un-Nabi (Id-e-Milad)"],
    ["2027-10-02", "Mahatma Gandhi's Birthday"],
    ["2027-10-09", "Dussehra (Vijaya Dashami)"],
    ["2027-10-29", "Diwali (Deepavali)"],
    ["2027-11-14", "Guru Nanak's Birthday"],
    ["2027-12-25", "Christmas Day"]
  ];

  const originalCentralHolidayEntries = calendarProGetDateEntries;

  calendarProGetDateEntries = function (dateString) {
    const existing = originalCentralHolidayEntries(dateString) || [];

    const centralEntries = centralGovernmentHolidays2027
      .filter(row => row[0] === dateString)
      .map(row => ({
        name: row[1],
        kind: "India Central Government Holiday",
        region: "India"
      }));

    return existing.concat(centralEntries);
  };

  console.info(
    "CALENDAR PRO 2027 Central Government Holidays loaded:",
    centralGovernmentHolidays2027.length
  );
})();

// CALENDAR-PRO-2027-HOLIDAY-CATEGORY-SELECTOR
(function () {
  const categoryKey = "calendarPro.holidayCategory.v1";

  const categoryOptions = [
    ["all", "All Holiday Categories"],
    ["central", "India Central Government Holidays"],
    ["public", "India Public / National Holidays"],
    ["odisha", "Odisha Government Holidays"],
    ["festival", "State / City Festivals & Fairs"]
  ];

  let selectedCategory = localStorage.getItem(categoryKey) || "all";

  if (!categoryOptions.some(option => option[0] === selectedCategory)) {
    selectedCategory = "all";
  }

  const regionSelect = document.getElementById("calendarProRegionFilter");

  if (regionSelect && !document.getElementById("calendarProCategoryFilter")) {
    const label = document.createElement("label");
    label.htmlFor = "calendarProCategoryFilter";
    label.textContent = "Holiday Category";

    const select = document.createElement("select");
    select.id = "calendarProCategoryFilter";
    select.setAttribute("aria-label", label.textContent);
    select.style.width = "100%";

    categoryOptions.forEach(function (option) {
      const item = document.createElement("option");
      item.value = option[0];
      item.textContent = option[1];
      select.appendChild(item);
    });

    select.value = selectedCategory;

    regionSelect.insertAdjacentElement("afterend", label);
    label.insertAdjacentElement("afterend", select);

    select.addEventListener("change", function () {
      selectedCategory = select.value;
      localStorage.setItem(categoryKey, selectedCategory);

      if (typeof render === "function") {
        render();
      }
    });
  }

  function classifyHoliday(entry) {
    const kind = String(entry.kind || "").toLowerCase();
    const name = String(entry.name || "").toLowerCase();

    if (kind.includes("central government")) return "central";
    if (kind.includes("odisha government")) return "odisha";
    if (kind.includes("public / national")) return "public";

    if (
      name.includes("republic day") ||
      name.includes("independence day") ||
      name.includes("gandhi jayanti") ||
      name.includes("mahatma gandhi")
    ) {
      return "public";
    }

    return "festival";
  }

  const originalCategoryGetDateEntries = calendarProGetDateEntries;

  calendarProGetDateEntries = function (dateString) {
    const entries = originalCategoryGetDateEntries(dateString) || [];

    if (selectedCategory === "all") return entries;

    return entries.filter(function (entry) {
      return classifyHoliday(entry) === selectedCategory;
    });
  };

  console.info(
    "CALENDAR PRO 2027 Holiday Category Selector loaded:",
    selectedCategory
  );
})();
// CALENDAR-PRO-2027-HOLIDAY-GRID-EXTENSION
// Add holiday indicators without changing existing data, language or popup code.
(function () {
  const calendarProOriginalRenderMonth = renderMonth;
  const calendarProOriginalRenderYear = renderYear;

  renderMonth = function () {
    const container = document.createElement("div");
    container.innerHTML = calendarProOriginalRenderMonth();

    container.querySelectorAll(".day-cell[data-date]").forEach(function (cell) {
      const dateString = cell.getAttribute("data-date");
      const entries = calendarProGetDateEntries(dateString);

      if (!entries.length) return;

      cell.classList.add("has-calendar-holiday");
      const label = document.createElement("span");
      label.className = "day-event";
      label.textContent = entries[0].displayName || entries[0].name;

      cell.appendChild(label);

      if (entries.length > 1) {
        const more = document.createElement("span");
        more.className = "day-event more";
        more.textContent = "+" + (entries.length - 1);
        cell.appendChild(more);
      }
    });

    return container.innerHTML;
  };

  renderYear = function () {
    const container = document.createElement("div");
    container.innerHTML = calendarProOriginalRenderYear();

    container.querySelectorAll(".mini-month button[data-date]").forEach(function (cell) {
      const dateString = cell.getAttribute("data-date");
      const entries = calendarProGetDateEntries(dateString);

      if (!entries.length) return;

      cell.classList.add("has-items", "has-calendar-holiday");
      cell.title = entries.map(entry => entry.name).join(" / ");
      cell.setAttribute("aria-label", dateString + ": " + cell.title);
    });

    return container.innerHTML;
  };

  console.info("CALENDAR PRO 2027 Holiday Grid Extension loaded.");
})();
  console.info("CALENDAR PRO 2027 Feature Batch 01 loaded.");
})();


// CALENDAR-PRO-2027-DEVELOPER-PROFILE-FINAL
(function () {
  "use strict";

  function mountDeveloperProfile() {
    const hero = document.querySelector(".hero");

    if (!hero || document.getElementById("calendarProDeveloperProfile")) {
      return;
    }

    const profile = document.createElement("div");
    profile.id = "calendarProDeveloperProfile";
    profile.className = "calendar-pro-developer";


    const details = document.createElement("div");
    details.className = "calendar-pro-developer-details";

    const name = document.createElement("strong");
    name.textContent = "GANESWAR SINGH";

    const caption = document.createElement("small");
    caption.textContent = "DEVELOPER · CALENDAR PRO 2027";

    details.append(name, caption);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-pro-profile-button";
    button.textContent = "View Profile";
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "calendarProDeveloperDialog");

    profile.append(details, button);

    const developerPhoto = hero.querySelector(".calendar-pro-developer-photo");
    if (!developerPhoto) {
      console.warn("Developer photo not found.");
      return;
    }

    const developerColumn = document.createElement("div");
    developerColumn.className = "calendar-pro-developer-column";
    developerColumn.style.cssText =
      "display:flex;flex-direction:column;align-items:center;gap:8px;flex:0 0 auto;text-align:center;";

    profile.style.cssText =
      "display:flex;flex-direction:column;align-items:center;gap:6px;margin:0;text-align:center;";

    details.style.cssText =
      "display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;";

// Keep the original developer photo visible in the header.
    developerPhoto.hidden = false;
    developerPhoto.removeAttribute("aria-hidden");
    developerPhoto.style.display = "";

    // Place photo and profile between the title and New Year greeting.
    developerColumn.append(developerPhoto, profile);
    const greeting = hero.querySelector(".hero-greeting");
    if (!greeting) {
      throw new Error("New Year greeting element not found.");
    }
    hero.insertBefore(developerColumn, greeting);

    const dialog = document.createElement("div");
    dialog.id = "calendarProDeveloperDialog";
    dialog.className = "calendar-pro-profile-overlay";
    dialog.hidden = true;

    dialog.innerHTML = `
      <section class="calendar-pro-profile-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendarProProfileTitle">

        <button type="button"
          class="calendar-pro-profile-close"
          aria-label="Close profile">&times;</button>


        <div class="calendar-pro-profile-large-photo">
          <img
            src="assets/design-originals-20261228/developer-original-photo.webp"
            alt="Original developer photo of GANESWAR SINGH">
        </div>

        <p class="calendar-pro-profile-eyebrow">
          CALENDAR PRO 2027
        </p>

        <h2 id="calendarProProfileTitle">Developer Profile</h2>

        <p class="calendar-pro-profile-name">
          GANESWAR SINGH
        </p>

        <p class="calendar-pro-profile-role">
          Creator & Developer
        </p>

        <div class="calendar-pro-profile-address">
          <span>ADDRESS</span>
          <p>At-Mahammad pur, Po-Tyendakura,<br>
          Dist-Cuttack, Pin-754134</p>
        </div>

        <p class="calendar-pro-profile-note">
          Thank you for using CALENDAR PRO 2027.
        </p>

        <small class="calendar-pro-profile-viewonly">
          PUBLIC PROFILE · VIEW ONLY
        </small>
      </section>
    `;

    document.body.appendChild(dialog);

    const closeButton = dialog.querySelector(
      ".calendar-pro-profile-close"
    );

    function closeDialog() {
      dialog.hidden = true;
      button.focus();
    }

    button.addEventListener("click", function () {
      dialog.hidden = false;
      closeButton.focus();
    });

    closeButton.addEventListener("click", closeDialog);

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeDialog();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !dialog.hidden) {
        closeDialog();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      mountDeveloperProfile,
      { once: true }
    );
  } else {
    mountDeveloperProfile();
  }

  console.info("CALENDAR PRO 2027 Developer Profile loaded.");
})();

// CALENDAR-PRO-2027-ALL-28-STATES-8-UT


// CALENDAR-PRO-2027-REGIONAL-FESTIVAL-LANGUAGE-LAYER
(function () {
  const originalRegionalLanguageEntries = calendarProGetDateEntries;

  const regionLanguages = [
    { match: ["western-odisha", "odisha"], lang: "or" },
    { match: ["west-bengal", "kolkata"], lang: "bn" },
    { match: ["assam"], lang: "as" },
    { match: ["maharashtra"], lang: "mr" },
    { match: ["gujarat"], lang: "gu" },
    { match: ["punjab", "chandigarh"], lang: "pa" },
    { match: ["tamil-nadu", "puducherry"], lang: "ta" },
    { match: ["kerala"], lang: "ml" },
    { match: ["karnataka"], lang: "kn" },
    { match: ["andhra-pradesh", "telangana"], lang: "te" },
    { match: ["bihar", "uttar-pradesh", "madhya-pradesh", "chhattisgarh",
              "haryana", "himachal-pradesh", "rajasthan", "uttarakhand",
              "jharkhand", "delhi"], lang: "hi" },
    { match: ["goa", "arunachal-pradesh", "manipur", "meghalaya",
              "mizoram", "nagaland", "sikkim", "tripura",
              "andaman-nicobar", "dadra-nagar-haveli-daman-diu",
              "jammu-kashmir", "ladakh", "lakshadweep"], lang: "hi" }
  ];

  // Curated common festival names. Unlisted names keep their existing display.
  const regionalNames = {
    or: {
      makarsankranti: "ମକର ସଂକ୍ରାନ୍ତି",
      makar_sankranti: "ମକର ସଂକ୍ରାନ୍ତି",
      holi: "ହୋଲି",
      mahashivratri: "ମହାଶିବରାତ୍ରି",
      maha_shivaratri: "ମହାଶିବରାତ୍ରି",
      rathyatra: "ରଥଯାତ୍ରା",
      rath_yatra: "ରଥଯାତ୍ରା",
      diwali: "ଦୀପାବଳି",
      dipawali: "ଦୀପାବଳି",
      durgapuja: "ଦୁର୍ଗାପୂଜା",
      nuakhai: "ନୂଆଖାଇ",
      dussehra: "ଦଶହରା",
      vijayadashami: "ବିଜୟାଦଶମୀ",
      ganeshchaturthi: "ଗଣେଶ ଚତୁର୍ଥୀ",
      janmashtami: "ଜନ୍ମାଷ୍ଟମୀ",
      rakshabandhan: "ରକ୍ଷାବନ୍ଧନ",
      christmas: "ବଡ଼ଦିନ",
      "independenceday": "ସ୍ୱାଧୀନତା ଦିବସ",
      "republicday": "ଗଣତନ୍ତ୍ର ଦିବସ"
    },
    bn: {
      makarsankranti: "মকর সংক্রান্তি",
      holi: "দোলযাত্রা",
      mahashivratri: "মহাশিবরাত্রি",
      rathyatra: "রথযাত্রা",
      rath_yatra: "রথযাত্রা",
      durgapuja: "দুর্গাপূজা",
      diwali: "দীপাবলি",
      kali_puja: "কালীপূজা",
      pohela_boishakh: "পহেলা বৈশাখ",
      jamai_shashti: "জামাই ষষ্ঠী",
      saraswati_puja: "সরস্বতী পূজা",
      christmas: "বড়দিন",
      christmasday: "বড়দিন",
      narakachaturdashikalipuja: "নরক চতুর্দশী / কালীপূজা",
      durgapujamahanavami: "দুর্গাপূজা - মহানবমী",
      durgapujamahaashtami: "দুর্গাপূজা - মহাষ্টমী",
      durgapujanavratrisaptami: "দুর্গাপূজা - সপ্তমী",
      rabindranathtagorejayanti: "রবীন্দ্রনাথ ঠাকুরের জন্মজয়ন্তী",
      pohelaboishakhbengalinewyear: "পহেলা বৈশাখ / বাংলা নববর্ষ",
      holidhulandi: "দোলযাত্রা / হোলি",
      holikadahandoljatra: "হোলিকা দহন / দোলযাত্রা",
      basantpanchamisaraswatipuja: "বসন্ত পঞ্চমী / সরস্বতী পূজা",
      makarsankrantimaghabihu: "মকর সংক্রান্তি / মাঘ বিহু"
    },
    as: {
      maghabihu: "মাঘ বিহু",
      magha_bihu: "মাঘ বিহু",
      bohag_bihu: "বহাগ বিহু",
      rongali_bihu: "ৰঙালী বিহু",
      holi: "ফাকুৱা",
      durgapuja: "দুৰ্গা পূজা",
      diwali: "দীপাৱলী",
      rathyatra: "ৰথযাত্ৰা",
      christmas: "বৰদিন",
      christmasday: "বৰদিন",
      katibihu: "কাতি বিহু",
      holidhulandi: "ফাকুৱা",
      bohagbihu: "ব'হাগ বিহু",
      bohagbihubegins: "ব'হাগ বিহু আৰম্ভ",
      aliayeligang: "আলি-আয়ে-লৃগাং",
      medammephi: "মে-ডাম-মে-ফী",
      pongalmaghbihutusupuja: "পোঙল / মাঘ বিহু / টুচু পূজা",
      makarsankrantimaghabihu: "মকৰ সংক্ৰান্তি / মাঘ বিহু"
    },
    mr: {
      makarsankranti: "मकर संक्रांत",
      holi: "होळी",
      gudipadwa: "गुढीपाडवा",
      ganeshchaturthi: "गणेश चतुर्थी",
      ganeshotsav: "गणेशोत्सव",
      diwali: "दिवाळी",
      dussehra: "दसरा",
      vijayadashami: "विजयादशमी",
      rakshabandhan: "रक्षाबंधन",
      janmashtami: "जन्माष्टमी",
      christmasday: "नाताळ",
      diwalideepavali: "दिवाळी",
      dussehravijayadashami: "दसरा / विजयादशमी",
      ganeshchaturthivinayakachaturthi: "गणेश चतुर्थी / विनायक चतुर्थी",
      holidhulandi: "होळी / धुळवड",
      gudipadwaugadichetichand: "गुढीपाडवा / उगादी / चेटीचंड",
      chhatrapatishivajimaharajjayanti: "छत्रपती शिवाजी महाराज जयंती",
      makarsankrantimaghabihu: "मकर संक्रांत / माघ बिहू"
    },
    gu: {
      makarsankranti: "મકર સંક્રાંતિ",
      uttarayan: "ઉત્તરાયણ",
      holi: "હોળી",
      navratri: "નવરાત્રી",
      diwali: "દિવાળી",
      janmashtami: "જન્માષ્ટમી",
      ganeshchaturthi: "ગણેશ ચતુર્થી",
      rathyatra: "રથયાત્રા",
      christmasday: "નાતાલ",
      diwalideepavali: "દિવાળી",
      dussehravijayadashami: "દશેરા / વિજયાદશમી",
      ganeshchaturthivinayakachaturthi: "ગણેશ ચતુર્થી / વિનાયક ચતુર્થી",
      vaisakhivishuputhandu: "વૈશાખી / વિશુ / પુથાંડુ",
      gudipadwaugadichetichand: "ગુડી પડવો / ઉગાદી / ચેટીચાંદ",
      holidhulandi: "હોળી / ધુળેટી",
      makarsankrantimaghabihu: "મકર સંક્રાંતિ / માઘ બિહુ"
    },
    pa: {
      lohri: "ਲੋਹੜੀ",
      vaisakhi: "ਵਿਸਾਖੀ",
      baisakhi: "ਵਿਸਾਖੀ",
      gurunanakjayanti: "ਗੁਰੂ ਨਾਨਕ ਜਯੰਤੀ",
      gurpurab: "ਗੁਰਪੁਰਬ",
      holi: "ਹੋਲੀ",
      diwali: "ਦੀਵਾਲੀ",
      rakshabandhan: "ਰੱਖੜੀ",
      christmasday: "ਕ੍ਰਿਸਮਸ",
      chhathpujasuryashashthi: "ਛੱਠ ਪੂਜਾ / ਸੂਰਜ ਛੱਠੀ",
      rakshabandhanavaniavittam: "ਰੱਖੜੀ / ਅਵਨੀ ਅਵਿੱਤਮ",
      holidhulandi: "ਹੋਲੀ / ਧੁਲੰਦੀ",
      gurunanakjayantigurpurab: "ਗੁਰੂ ਨਾਨਕ ਜਯੰਤੀ / ਗੁਰਪੁਰਬ",
      vaisakhivishuputhandu: "ਵਿਸਾਖੀ / ਵਿਸ਼ੂ / ਪੁਥਾਂਡੂ"
    },
    ta: {
      pongal: "பொங்கல்",
      tamilnewyear: "தமிழ்ப் புத்தாண்டு",
      puthandu: "புத்தாண்டு",
      deepavali: "தீபாவளி",
      diwali: "தீபாவளி",
      thaipusam: "தைப்பூசம்",
      ganeshchaturthi: "விநாயகர் சதுர்த்தி",
      navratri: "நவராத்திரி",
      christmasday: "கிறிஸ்துமஸ்",
      diwalideepavali: "தீபாவளி",
      ganeshchaturthivinayakachaturthi: "விநாயகர் சதுர்த்தி",
      krishnajanmashtami: "கிருஷ்ண ஜெயந்தி",
      rakshabandhanavaniavittam: "ரக்ஷா பந்தன் / அவணி அவிட்டம்",
      vaisakhivishuputhandu: "வைகாசி / விஷு / புத்தாண்டு",
      gudipadwaugadichetichand: "குடி பாட்வா / உகாதி / சேட்டி சந்த்",
      taipoosam: "தைப்பூசம்",
      mattupongalkanuma: "மாட்டுப் பொங்கல் / கனுமா",
      pongalmaghbihutusupuja: "பொங்கல் / மாக் பிஹு / தூசு பூஜை"
    },
    ml: {
      onam: "ഓണം",
      vishu: "വിഷു",
      thiruvonam: "തിരുവോണം",
      makarsankranti: "മകരസംക്രാന്തി",
      deepavali: "ദീപാവലി",
      diwali: "ദീപാവലി",
      christmas: "ക്രിസ്മസ്",
      easter: "ഈസ്റ്റർ",
      christmasday: "ക്രിസ്മസ്",
      diwalideepavali: "ദീപാവലി",
      ganeshchaturthivinayakachaturthi: "വിനായക ചതുർത്ഥി",
      fourthonam: "നാലാം ഓണം",
      thirdonam: "മൂന്നാം ഓണം",
      firstonam: "ആദ്യ ഓണം",
      thiruvonamonam: "തിരുവോണം / ഓണം",
      sreekrishnajayanthi: "ശ്രീകൃഷ്ണ ജയന്തി",
      vaisakhivishuputhandu: "വിഷു / പുത്താണ്ട്",
      taipoosam: "തൈപ്പൂയം"
    },
    kn: {
      ugadi: "ಯುಗಾದಿ",
      makarsankranti: "ಮಕರ ಸಂಕ್ರಾಂತಿ",
      ganeshchaturthi: "ಗಣೇಶ ಚತುರ್ಥಿ",
      deepavali: "ದೀಪಾವಳಿ",
      diwali: "ದೀಪಾವಳಿ",
      dasara: "ದಸರಾ",
      vijayadashami: "ವಿಜಯದಶಮಿ",
      kannada_rajyotsava: "ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ",
      christmasday: "ಕ್ರಿಸ್ಮಸ್",
      diwalideepavali: "ದೀಪಾವಳಿ",
      dussehravijayadashami: "ದಸರಾ / ವಿಜಯದಶಮಿ",
      ganeshchaturthivinayakachaturthi: "ಗಣೇಶ ಚತುರ್ಥಿ / ವಿನಾಯಕ ಚತುರ್ಥಿ",
      vaisakhivishuputhandu: "ವೈಶಾಖಿ / ವಿಷು / ಪುತ್ತಾಂಡು",
      gudipadwaugadichetichand: "ಯುಗಾದಿ / ಗುಡಿ ಪಾಡ್ವಾ / ಚೇಟಿ ಚಾಂದ್",
      mattupongalkanuma: "ಮಟ್ಟು ಪೊಂಗಲ್ / ಕನుమ",
      makarsankrantimaghabihu: "ಮಕರ ಸಂಕ್ರಾಂತಿ / ಮಾಘ ಬಿಹು"
    },
    te: {
      ugadi: "ఉగాది",
      sankranti: "సంక్రాంతి",
      makarsankranti: "మకర సంక్రాంతి",
      pongal: "పొంగల్",
      bonalu: "బోనాలు",
      bathukamma: "బతుకమ్మ",
      ganeshchaturthi: "వినాయక చవితి",
      diwali: "దీపావళి",
      dussehra: "దసరా",
      christmasday: "క్రిస్మస్",
      diwalideepavali: "దీపావళి",
      dussehravijayadashami: "దసరా / విజయదశమి",
      krishnajanmashtami: "శ్రీకృష్ణ జన్మాష్టమి",
      ganeshchaturthivinayakachaturthi: "వినాయక చవితి",
      vaisakhivishuputhandu: "వైశాఖి / విషు / పుత్తాండు",
      gudipadwaugadichetichand: "ఉగాది / గుడి పడ్వా / చేటీ చంద్",
      mattupongalkanuma: "మట్టు పొంగల్ / కనుమ",
      makarsankrantimaghabihu: "మకర సంక్రాంతి / మాఘ బిహు"
    },
    hi: {
      makarsankranti: "मकर संक्रांति",
      holi: "होली",
      mahashivratri: "महाशिवरात्रि",
      ramnavami: "राम नवमी",
      janmashtami: "जन्माष्टमी",
      rakshabandhan: "रक्षाबंधन",
      dussehra: "दशहरा",
      vijayadashami: "विजयादशमी",
      diwali: "दीपावली",
      chhathpuja: "छठ पूजा",
      chhath: "छठ पूजा",
      guru_nanak_jayanti: "गुरु नानक जयंती",
      christmas: "क्रिसमस",
      "republicday": "गणतंत्र दिवस",
      "independenceday": "स्वतंत्रता दिवस"
    }
  };

    // CALENDAR PRO 2027 - ADDITIONAL REGIONAL FESTIVAL TRANSLATIONS
  // Existing curated translations are preserved.
  const additionalRegionalNames = {
    bn: {
      sidonyihilo:"সি দোনি হিলো",
      lohri:"লোহরি",
      makarsankrantimaghabihu:"মকর সংক্রান্তি / মাঘ বিহু",
      pongalmaghbihutusupuja:"পোঙ্গল / মাঘ বিহু / টুসু পূজা",
      mattupongalkanuma:"মাট্টু পোঙ্গল / কানুমা",
      taipoosam:"থাই পুসাম",
      shabebarat:"শবে বরাত",
      aliayeligang:"আলি আয়ে লিগাং",
      nyokum:"ন্যোকুম",
      jamatulvida:"জুমাতুল বিদা",
      eidalfitr:"ঈদ-উল-ফিতর",
      holikadahandoldoljatra:"হোলিকা দহন / দোলযাত্রা",
      holidhulandi:"দোল / হোলি",
      goodfriday:"গুড ফ্রাইডে",
      eastersunday:"ইস্টার রবিবার",
      mopin:"মোপিন",
      ramnavami:"রাম নবমী",
      pohelaboishakhbengalinewyear:"পহেলা বৈশাখ / বাংলা নববর্ষ",
      bohagbihu:"বহাগ বিহু",
      mahavirjayanti:"মহাবীর জয়ন্তী",
      hanumanjayanti:"হনুমান জয়ন্তী",
      buddhapurnima:"বুদ্ধ পূর্ণিমা",
      muharramashura:"মহরম / আশুরা",
      dreefestival:"ড্রি উৎসব",
      behdeinkhlam:"বেহ ডেইনখলাম",
      parsinewyearnavroz:"পারসি নববর্ষ / নওরোজ",
      eidemiladmiladunnabi:"ঈদ-এ-মিলাদ",
      sreekrishnajayanthi:"শ্রীকৃষ্ণ জয়ন্তী",
      firstonam:"প্রথম ওনাম",
      thiruvonamonam:"থিরুওনাম / ওনাম",
      thirdonam:"তৃতীয় ওনাম",
      fourthonam:"চতুর্থ ওনাম",
      vishwakarmapuja:"বিশ্বকর্মা পূজা",
      mahatmagandhijayanti:"মহাত্মা গান্ধী জয়ন্তী",
      durgapujamahaashtami:"দুর্গাপূজা - মহাষ্টমী",
      durgapujamahanavami:"দুর্গাপূজা - মহানবমী",
      dussehravijayadashami:"দশেরা / বিজয়া দশমী",
      katibihu:"কাতি বিহু",
      narakachaturdashikalipuja:"নরক চতুর্দশী / কালী পূজা",
      diwalideepavali:"দীপাবলি",
      govardhanpujaannakut:"গোবর্ধন পূজা / অন্নকূট",
      bhaidoojbhaitika:"ভাই দুজ / ভাই ফোঁটা",
      chhathpujasuryashashthi:"ছট পূজা / সূর্য ষষ্ঠী",
      gurunanakjayantigurpurab:"গুরু নানক জয়ন্তী / গুরুপরব",
      kartikpurnima:"কার্তিক পূর্ণিমা",
      christmasday:"বড়দিন"
    },

    as: {
      sidonyihilo:"ছি দোনি হিলো",
      lohri:"লহৰী",
      makarsankrantimaghabihu:"মকৰ সংক্ৰান্তি / মাঘ বিহু",
      pongalmaghbihutusupuja:"পোঙল / মাঘ বিহু / টুচু পূজা",
      mattupongalkanuma:"মাট্টু পোঙল / কানুমা",
      taipoosam:"থাই পূচম",
      shabebarat:"শ্ববে বৰাত",
      aliayeligang:"আলি-আয়ে-লৃগাং",
      nyokum:"ন্যোকুম",
      jamatulvida:"জমাত-উল-বিদা",
      eidalfitr:"ঈদ-উল-ফিতৰ",
      holikadahandoldoljatra:"হোলিকা দহন / দৌল যাত্ৰা",
      holidhulandi:"ফাকুৱা",
      goodfriday:"গুড ফ্ৰাইডে",
      eastersunday:"ইষ্টাৰ দেওবাৰ",
      mopin:"মোপিন",
      ramnavami:"ৰাম নৱমী",
      pohelaboishakhbengalinewyear:"পহেলা বৈশাখ / বাংলা নৱবৰ্ষ",
      bohagbihu:"ব'হাগ বিহু",
      mahavirjayanti:"মহাবীৰ জয়ন্তী",
      hanumanjayanti:"হনুমান জয়ন্তী",
      buddhapurnima:"বুদ্ধ পূৰ্ণিমা",
      muharramashura:"মহৰম / আশুৰা",
      dreefestival:"ড্ৰী উৎসৱ",
      behdeinkhlam:"বেহ ডেইনখলাম",
      parsinewyearnavroz:"পাৰ্চী নৱবৰ্ষ / নওৰোজ",
      eidemiladmiladunnabi:"ঈদ-এ-মিলাদ",
      sreekrishnajayanthi:"শ্ৰীকৃষ্ণ জয়ন্তী",
      firstonam:"প্ৰথম ওণম",
      thiruvonamonam:"থিৰুৱোণম / ওণম",
      thirdonam:"তৃতীয় ওণম",
      fourthonam:"চতুৰ্থ ওণম",
      vishwakarmapuja:"বিশ্বকৰ্মা পূজা",
      mahatmagandhijayanti:"মহাত্মা গান্ধী জয়ন্তী",
      durgapujamahaashtami:"দুৰ্গা পূজা - মহাষ্টমী",
      durgapujamahanavami:"দুৰ্গা পূজা - মহানৱমী",
      dussehravijayadashami:"দশেৰা / বিজয়া দশমী",
      katibihu:"কাতি বিহু",
      narakachaturdashikalipuja:"নৰক চতুৰ্দশী / কালী পূজা",
      diwalideepavali:"দীপাৱলী",
      govardhanpujaannakut:"গোৱৰ্ধন পূজা / অন্নকূট",
      bhaidoojbhaitika:"ভাই দুজ / ভাই ফোঁটা",
      chhathpujasuryashashthi:"ছট পূজা / সূৰ্য ষষ্ঠী",
      gurunanakjayantigurpurab:"গুৰু নানক জয়ন্তী / গুৰুপৰ্ব",
      kartikpurnima:"কাৰ্তিক পূৰ্ণিমা",
      christmasday:"বৰদিন"
    },

    mr: {
      sidonyihilo:"सी दोनी हिलो",
      lohri:"लोहरी",
      makarsankrantimaghabihu:"मकर संक्रांत / माघ बिहू",
      pongalmaghbihutusupuja:"पोंगल / माघ बिहू / टुसू पूजा",
      mattupongalkanuma:"मट्टू पोंगल / कनुमा",
      taipoosam:"थाई पूसम",
      shabebarat:"शब-ए-बारात",
      aliayeligang:"अली आय लिगांग",
      nyokum:"न्योकुम",
      jamatulvida:"जमात-उल-विदा",
      eidalfitr:"ईद-उल-फितर",
      holikadahandoldoljatra:"होलिका दहन / डोल यात्रा",
      holidhulandi:"होली / धुलवड",
      goodfriday:"गुड फ्रायडे",
      eastersunday:"ईस्टर रविवार",
      mopin:"मोपिन",
      ramnavami:"राम नवमी",
      pohelaboishakhbengalinewyear:"पोइला बोइशाख / बंगाली नववर्ष",
      bohagbihu:"बोहाग बिहू",
      mahavirjayanti:"महावीर जयंती",
      hanumanjayanti:"हनुमान जयंती",
      buddhapurnima:"बुद्ध पौर्णिमा",
      muharramashura:"मोहरम / आशुरा",
      dreefestival:"ड्री उत्सव",
      behdeinkhlam:"बेह देइनखलाम",
      parsinewyearnavroz:"पारशी नववर्ष / नवरोज",
      eidemiladmiladunnabi:"ईद-ए-मिलाद",
      sreekrishnajayanthi:"श्रीकृष्ण जयंती",
      firstonam:"पहिला ओणम",
      thiruvonamonam:"थिरुवोणम / ओणम",
      thirdonam:"तिसरा ओणम",
      fourthonam:"चौथा ओणम",
      vishwakarmapuja:"विश्वकर्मा पूजा",
      mahatmagandhijayanti:"महात्मा गांधी जयंती",
      durgapujamahaashtami:"दुर्गापूजा - महाष्टमी",
      durgapujamahanavami:"दुर्गापूजा - महानवमी",
      dussehravijayadashami:"दसरा / विजयादशमी",
      katibihu:"काती बिहू",
      narakachaturdashikalipuja:"नरक चतुर्दशी / काली पूजा",
      diwalideepavali:"दिवाळी",
      govardhanpujaannakut:"गोवर्धन पूजा / अन्नकूट",
      bhaidoojbhaitika:"भाऊबीज / भाई टीका",
      chhathpujasuryashashthi:"छठ पूजा / सूर्य षष्ठी",
      gurunanakjayantigurpurab:"गुरुनानक जयंती / गुरुपुरब",
      kartikpurnima:"कार्तिक पौर्णिमा",
      christmasday:"नाताळ"
    },

    gu: {
      sidonyihilo:"સી દોની હિલો",
      lohri:"લોહડી",
      makarsankrantimaghabihu:"મકર સંક્રાંતિ / માઘ બિહુ",
      pongalmaghbihutusupuja:"પોંગલ / માઘ બિહુ / ટુસુ પૂજા",
      mattupongalkanuma:"મટ્ટુ પોંગલ / કાનુમા",
      taipoosam:"થાઈ પૂસમ",
      shabebarat:"શબે બરાત",
      aliayeligang:"અલી આયે લિગાંગ",
      nyokum:"ન્યોકુમ",
      jamatulvida:"જમાત-ઉલ-વિદા",
      eidalfitr:"ઈદ-ઉલ-ફિતર",
      holikadahandoldoljatra:"હોલિકા દહન / ડોલ યાત્રા",
      holidhulandi:"હોળી / ધુળેટી",
      goodfriday:"ગુડ ફ્રાઇડે",
      eastersunday:"ઈસ્ટર રવિવાર",
      mopin:"મોપિન",
      ramnavami:"રામ નવમી",
      pohelaboishakhbengalinewyear:"પહેલા વૈશાખ / બંગાળી નવું વર્ષ",
      bohagbihu:"બોહાગ બિહુ",
      mahavirjayanti:"મહાવીર જયંતિ",
      hanumanjayanti:"હનુમાન જયંતિ",
      buddhapurnima:"બુદ્ધ પૂર્ણિમા",
      muharramashura:"મુહર્રમ / આશુરા",
      dreefestival:"ડ્રી ઉત્સવ",
      behdeinkhlam:"બેહ દેઇનખલામ",
      parsinewyearnavroz:"પારસી નવું વર્ષ / નવરોઝ",
      eidemiladmiladunnabi:"ઈદ-એ-મિલાદ",
      sreekrishnajayanthi:"શ્રીકૃષ્ણ જયંતિ",
      firstonam:"પ્રથમ ઓણમ",
      thiruvonamonam:"થિરુઓણમ / ઓણમ",
      thirdonam:"ત્રીજું ઓણમ",
      fourthonam:"ચોથું ઓણમ",
      vishwakarmapuja:"વિશ્વકર્મા પૂજા",
      mahatmagandhijayanti:"મહાત્મા ગાંધી જયંતિ",
      durgapujamahaashtami:"દુર્ગા પૂજા - મહાષ્ટમી",
      durgapujamahanavami:"દુર્ગા પૂજા - મહાનવમી",
      dussehravijayadashami:"દશેરા / વિજયાદશમી",
      katibihu:"કાતિ બિહુ",
      narakachaturdashikalipuja:"નરક ચતુર્દશી / કાળી પૂજા",
      diwalideepavali:"દિવાળી",
      govardhanpujaannakut:"ગોવર્ધન પૂજા / અન્નકૂટ",
      bhaidoojbhaitika:"ભાઈબીજ / ભાઈ ટીકા",
      chhathpujasuryashashthi:"છઠ પૂજા / સૂર્ય ષષ્ઠી",
      gurunanakjayantigurpurab:"ગુરુ નાનક જયંતિ / ગુરુપર્વ",
      kartikpurnima:"કાર્તિક પૂર્ણિમા",
      christmasday:"નાતાલ"
    },

    pa: {
      sidonyihilo:"ਸੀ ਦੋਨੀ ਹਿਲੋ",
      lohri:"ਲੋਹੜੀ",
      makarsankrantimaghabihu:"ਮਕਰ ਸੰਕ੍ਰਾਂਤੀ / ਮਾਘ ਬਿਹੂ",
      pongalmaghbihutusupuja:"ਪੋਂਗਲ / ਮਾਘ ਬਿਹੂ / ਟੁਸੂ ਪੂਜਾ",
      mattupongalkanuma:"ਮੱਟੂ ਪੋਂਗਲ / ਕਨੂਮਾ",
      taipoosam:"ਥਾਈ ਪੂਸਮ",
      shabebarat:"ਸ਼ਬ-ਏ-ਬਰਾਤ",
      aliayeligang:"ਅਲੀ ਆਏ ਲਿਗਾਂਗ",
      nyokum:"ਨਿਓਕੁਮ",
      jamatulvida:"ਜਮਾਤ-ਉਲ-ਵਿਦਾ",
      eidalfitr:"ਈਦ-ਉਲ-ਫਿਤਰ",
      holikadahandoldoljatra:"ਹੋਲਿਕਾ ਦਹਨ / ਡੋਲ ਯਾਤਰਾ",
      holidhulandi:"ਹੋਲੀ",
      goodfriday:"ਗੁੱਡ ਫਰਾਈਡੇ",
      eastersunday:"ਈਸਟਰ ਐਤਵਾਰ",
      mopin:"ਮੋਪਿਨ",
      ramnavami:"ਰਾਮ ਨੌਮੀ",
      pohelaboishakhbengalinewyear:"ਪੋਇਲਾ ਬੋਇਸ਼ਾਖ / ਬੰਗਾਲੀ ਨਵਾਂ ਸਾਲ",
      bohagbihu:"ਬੋਹਾਗ ਬਿਹੂ",
      mahavirjayanti:"ਮਹਾਵੀਰ ਜਯੰਤੀ",
      hanumanjayanti:"ਹਨੂਮਾਨ ਜਯੰਤੀ",
      buddhapurnima:"ਬੁੱਧ ਪੂਰਨਿਮਾ",
      muharramashura:"ਮੁਹੱਰਮ / ਆਸ਼ੂਰਾ",
      dreefestival:"ਡ੍ਰੀ ਤਿਉਹਾਰ",
      behdeinkhlam:"ਬੇਹ ਦੇਇਨਖਲਾਮ",
      parsinewyearnavroz:"ਪਾਰਸੀ ਨਵਾਂ ਸਾਲ / ਨਵਰੋਜ਼",
      eidemiladmiladunnabi:"ਈਦ-ਏ-ਮਿਲਾਦ",
      sreekrishnajayanthi:"ਸ੍ਰੀ ਕ੍ਰਿਸ਼ਨ ਜਯੰਤੀ",
      firstonam:"ਪਹਿਲਾ ਓਣਮ",
      thiruvonamonam:"ਥਿਰੂਵੋਣਮ / ਓਣਮ",
      thirdonam:"ਤੀਜਾ ਓਣਮ",
      fourthonam:"ਚੌਥਾ ਓਣਮ",
      vishwakarmapuja:"ਵਿਸ਼ਵਕਰਮਾ ਪੂਜਾ",
      mahatmagandhijayanti:"ਮਹਾਤਮਾ ਗਾਂਧੀ ਜਯੰਤੀ",
      durgapujamahaashtami:"ਦੁਰਗਾ ਪੂਜਾ - ਮਹਾ ਅਸ਼ਟਮੀ",
      durgapujamahanavami:"ਦੁਰਗਾ ਪੂਜਾ - ਮਹਾ ਨੌਮੀ",
      dussehravijayadashami:"ਦਸਹਿਰਾ / ਵਿਜਯਾ ਦਸ਼ਮੀ",
      katibihu:"ਕਾਤੀ ਬਿਹੂ",
      narakachaturdashikalipuja:"ਨਰਕ ਚਤੁਰਦਸ਼ੀ / ਕਾਲੀ ਪੂਜਾ",
      diwalideepavali:"ਦੀਵਾਲੀ",
      govardhanpujaannakut:"ਗੋਵਰਧਨ ਪੂਜਾ / ਅੰਨਕੂਟ",
      bhaidoojbhaitika:"ਭਾਈ ਦੂਜ / ਭਾਈ ਟਿਕਾ",
      chhathpujasuryashashthi:"ਛੱਠ ਪੂਜਾ / ਸੂਰਜ ਛੱਠੀ",
      gurunanakjayantigurpurab:"ਗੁਰੂ ਨਾਨਕ ਜਯੰਤੀ / ਗੁਰਪੁਰਬ",
      kartikpurnima:"ਕਾਰਤਿਕ ਪੂਰਨਿਮਾ",
      christmasday:"ਕ੍ਰਿਸਮਸ"
    },

    ta: {
      sidonyihilo:"சி டோனி ஹிலோ",
      lohri:"லோஹ்ரி",
      makarsankrantimaghabihu:"மகர சங்கராந்தி / மாக் பிஹு",
      pongalmaghbihutusupuja:"பொங்கல் / மாக் பிஹு / டுசு பூஜை",
      mattupongalkanuma:"மாட்டுப் பொங்கல் / கனுமா",
      taipoosam:"தைப்பூசம்",
      shabebarat:"ஷப்-இ-பராத்",
      aliayeligang:"அலி ஆயே லிகாங்",
      nyokum:"நியோகம்",
      jamatulvida:"ஜமாத்-உல்-விதா",
      eidalfitr:"ஈத் அல்-பித்ர்",
      holikadahandoldoljatra:"ஹோலிகா தஹன் / டோல் யாத்திரை",
      holidhulandi:"ஹோலி",
      goodfriday:"புனித வெள்ளி",
      eastersunday:"ஈஸ்டர் ஞாயிறு",
      mopin:"மோபின்",
      ramnavami:"ராம நவமி",
      pohelaboishakhbengalinewyear:"பொய்லா போய்ஷாக் / வங்காளப் புத்தாண்டு",
      bohagbihu:"போஹாக் பிஹு",
      mahavirjayanti:"மகாவீர் ஜெயந்தி",
      hanumanjayanti:"அனுமன் ஜெயந்தி",
      buddhapurnima:"புத்த பூர்ணிமா",
      muharramashura:"முஹர்ரம் / ஆஷுரா",
      dreefestival:"ட்ரீ திருவிழா",
      behdeinkhlam:"பெஹ் டெயின்க்லாம்",
      parsinewyearnavroz:"பார்சி புத்தாண்டு / நவ்ரோஸ்",
      eidemiladmiladunnabi:"ஈத்-இ-மிலாத்",
      sreekrishnajayanthi:"ஸ்ரீ கிருஷ்ண ஜெயந்தி",
      firstonam:"முதல் ஓணம்",
      thiruvonamonam:"திருவோணம் / ஓணம்",
      thirdonam:"மூன்றாம் ஓணம்",
      fourthonam:"நான்காம் ஓணம்",
      vishwakarmapuja:"விஸ்வகர்மா பூஜை",
      mahatmagandhijayanti:"மகாத்மா காந்தி ஜெயந்தி",
      durgapujamahaashtami:"துர்கா பூஜை - மகா அஷ்டமி",
      durgapujamahanavami:"துர்கா பூஜை - மகா நவமி",
      dussehravijayadashami:"தசரா / விஜயதசமி",
      katibihu:"காதி பிஹு",
      narakachaturdashikalipuja:"நரக சதுர்த்தசி / காளி பூஜை",
      diwalideepavali:"தீபாவளி",
      govardhanpujaannakut:"கோவர்தன் பூஜை / அன்னகூட்",
      bhaidoojbhaitika:"பாய் தூஜ் / பாய் டிகா",
      chhathpujasuryashashthi:"சட் பூஜை / சூரிய ஷஷ்டி",
      gurunanakjayantigurpurab:"குரு நானக் ஜெயந்தி / குருபுரப்",
      kartikpurnima:"கார்த்திகை பௌர்ணமி",
      christmasday:"கிறிஸ்துமஸ்"
    },

    ml: {
      sidonyihilo:"സി ദോണി ഹിലോ",
      lohri:"ലോഹ്‌രി",
      makarsankrantimaghabihu:"മകരസംക്രാന്തി / മാഘ് ബിഹു",
      pongalmaghbihutusupuja:"പൊങ്കൽ / മാഘ് ബിഹു / ടുസു പൂജ",
      mattupongalkanuma:"മാട്ടു പൊങ്കൽ / കനുമ",
      taipoosam:"തൈപ്പൂയം",
      shabebarat:"ശബെ ബറാത്ത്",
      aliayeligang:"അലി ആയേ ലിഗാങ്",
      nyokum:"ന്യോകും",
      jamatulvida:"ജമാത്തുൽ വിദ",
      eidalfitr:"ഈദുൽ ഫിത്തർ",
      holikadahandoldoljatra:"ഹോളിക ദഹൻ / ദോൽ യാത്ര",
      holidhulandi:"ഹോളി",
      goodfriday:"ദുഃഖവെള്ളി",
      eastersunday:"ഈസ്റ്റർ ഞായർ",
      mopin:"മോപിൻ",
      ramnavami:"രാമനവമി",
      pohelaboishakhbengalinewyear:"പൊയില ബൈശാഖ് / ബംഗാളി പുതുവർഷം",
      bohagbihu:"ബോഹാഗ് ബിഹു",
      mahavirjayanti:"മഹാവീർ ജയന്തി",
      hanumanjayanti:"ഹനുമാൻ ജയന്തി",
      buddhapurnima:"ബുദ്ധ പൂർണിമ",
      muharramashura:"മുഹറം / ആശൂറ",
      dreefestival:"ഡ്രീ ഉത്സവം",
      behdeinkhlam:"ബെഹ് ഡെയ്ൻഖ്ലാം",
      parsinewyearnavroz:"പാർസി പുതുവർഷം / നവ്റോസ്",
      eidemiladmiladunnabi:"ഈദ്-എ-മിലാദ്",
      sreekrishnajayanthi:"ശ്രീകൃഷ്ണ ജയന്തി",
      firstonam:"ഒന്നാം ഓണം",
      thiruvonamonam:"തിരുവോണം / ഓണം",
      thirdonam:"മൂന്നാം ഓണം",
      fourthonam:"നാലാം ഓണം",
      vishwakarmapuja:"വിശ്വകർമ പൂജ",
      mahatmagandhijayanti:"മഹാത്മാ ഗാന്ധി ജയന്തി",
      durgapujamahaashtami:"ദുർഗാപൂജ - മഹാഷ്ടമി",
      durgapujamahanavami:"ദുർഗാപൂജ - മഹാനവമി",
      dussehravijayadashami:"ദസറ / വിജയദശമി",
      katibihu:"കാതി ബിഹു",
      narakachaturdashikalipuja:"നരക ചതുർദശി / കാളി പൂജ",
      diwalideepavali:"ദീപാവലി",
      govardhanpujaannakut:"ഗോവർധൻ പൂജ / അന്നകൂട്ട്",
      bhaidoojbhaitika:"ഭായ് ദൂജ് / ഭായ് ടിക്ക",
      chhathpujasuryashashthi:"ഛഠ് പൂജ / സൂര്യ ഷഷ്ഠി",
      gurunanakjayantigurpurab:"ഗുരു നാനക് ജയന്തി / ഗുരുപർവ്",
      kartikpurnima:"കാർത്തിക പൂർണിമ",
      christmasday:"ക്രിസ്മസ്"
    },

    kn: {
      sidonyihilo:"ಸಿ ದೋನಿ ಹಿಲೋ",
      lohri:"ಲೋಹ್ರಿ",
      makarsankrantimaghabihu:"ಮಕರ ಸಂಕ್ರಾಂತಿ / ಮಾಘ್ ಬಿಹು",
      pongalmaghbihutusupuja:"ಪೊಂಗಲ್ / ಮಾಘ್ ಬಿಹು / ಟುಸು ಪೂಜೆ",
      mattupongalkanuma:"ಮಟ್ಟು ಪೊಂಗಲ್ / ಕನుమ",
      taipoosam:"ತೈಪೂಸಂ",
      shabebarat:"ಶಬ್-ಎ-ಬರಾತ್",
      aliayeligang:"ಅಲಿ ಆಯೆ ಲಿಗಾಂಗ್",
      nyokum:"ನ್ಯೋಕುಮ್",
      jamatulvida:"ಜಮಾತ್-ಉಲ್-ವಿದಾ",
      eidalfitr:"ಈದ್-ಉಲ್-ಫಿತರ್",
      holikadahandoldoljatra:"ಹೋಲಿಕಾ ದಹನ / ಡೋಲ್ ಯಾತ್ರೆ",
      holidhulandi:"ಹೋಳಿ",
      goodfriday:"ಶುಭ ಶುಕ್ರವಾರ",
      eastersunday:"ಈಸ್ಟರ್ ಭಾನುವಾರ",
      mopin:"ಮೋಪಿನ್",
      ramnavami:"ರಾಮ ನವಮಿ",
      pohelaboishakhbengalinewyear:"ಪೊಯಿಲಾ ಬೊಯಿಶಾಖ್ / ಬಂಗಾಳಿ ಹೊಸ ವರ್ಷ",
      bohagbihu:"ಬೋಹಾಗ್ ಬಿಹು",
      mahavirjayanti:"ಮಹಾವೀರ ಜಯಂತಿ",
      hanumanjayanti:"ಹನುಮಾನ್ ಜಯಂತಿ",
      buddhapurnima:"ಬುದ್ಧ ಪೂರ್ಣಿಮೆ",
      muharramashura:"ಮೊಹರಂ / ಆಶುರಾ",
      dreefestival:"ಡ್ರೀ ಹಬ್ಬ",
      behdeinkhlam:"ಬೆಹ್ ಡೇನ್‌ಖ್ಲಾಮ್",
      parsinewyearnavroz:"ಪಾರ್ಸಿ ಹೊಸ ವರ್ಷ / ನವರೋಜ್",
      eidemiladmiladunnabi:"ಈದ್-ಎ-ಮಿಲಾದ್",
      sreekrishnajayanthi:"ಶ್ರೀಕೃಷ್ಣ ಜಯಂತಿ",
      firstonam:"ಮೊದಲ ಓಣಂ",
      thiruvonamonam:"ತಿರುವೋಣಂ / ಓಣಂ",
      thirdonam:"ಮೂರನೇ ಓಣಂ",
      fourthonam:"ನಾಲ್ಕನೇ ಓಣಂ",
      vishwakarmapuja:"ವಿಶ್ವಕರ್ಮ ಪೂಜೆ",
      mahatmagandhijayanti:"ಮಹಾತ್ಮ ಗಾಂಧಿ ಜಯಂತಿ",
      durgapujamahaashtami:"ದುರ್ಗಾ ಪೂಜೆ - ಮಹಾಷ್ಟಮಿ",
      durgapujamahanavami:"ದುರ್ಗಾ ಪೂಜೆ - ಮಹಾನವಮಿ",
      dussehravijayadashami:"ದಸರಾ / ವಿಜಯದಶಮಿ",
      katibihu:"ಕಾತಿ ಬಿಹು",
      narakachaturdashikalipuja:"ನರಕ ಚತುರ್ದಶಿ / ಕಾಳಿ ಪೂಜೆ",
      diwalideepavali:"ದೀಪಾವಳಿ",
      govardhanpujaannakut:"ಗೋವರ್ಧನ ಪೂಜೆ / ಅನ್ನಕೂಟ",
      bhaidoojbhaitika:"ಭಾಯಿ ದೂಜ್ / ಭಾಯಿ ಟಿಕಾ",
      chhathpujasuryashashthi:"ಛಠ್ ಪೂಜೆ / ಸೂರ್ಯ ಷಷ್ಠಿ",
      gurunanakjayantigurpurab:"ಗುರು ನಾನಕ್ ಜಯಂತಿ / ಗುರುಪರ್ವ",
      kartikpurnima:"ಕಾರ್ತಿಕ ಪೂರ್ಣಿಮೆ",
      christmasday:"ಕ್ರಿಸ್ಮಸ್"
    },

    te: {
      sidonyihilo:"సి దోని హిలో",
      lohri:"లోహ్రీ",
      makarsankrantimaghabihu:"మకర సంక్రాంతి / మాఘ్ బిహు",
      pongalmaghbihutusupuja:"పొంగల్ / మాఘ్ బిహు / టుసు పూజ",
      mattupongalkanuma:"మట్టు పొంగల్ / కనుమ",
      taipoosam:"థైపూసం",
      shabebarat:"షబ్-ఎ-బరాత్",
      aliayeligang:"అలి ఆయే లిగాంగ్",
      nyokum:"న్యోకుమ్",
      jamatulvida:"జమాత్-ఉల్-విదా",
      eidalfitr:"ఈద్-ఉల్-ఫితర్",
      holikadahandoldoljatra:"హోలికా దహన్ / డోల్ యాత్ర",
      holidhulandi:"హోలీ",
      goodfriday:"గుడ్ ఫ్రైడే",
      eastersunday:"ఈస్టర్ ఆదివారం",
      mopin:"మోపిన్",
      ramnavami:"రామ నవమి",
      pohelaboishakhbengalinewyear:"పొయిలా బోయిశాఖ్ / బెంగాలీ నూతన సంవత్సరం",
      bohagbihu:"బోహాగ్ బిహు",
      mahavirjayanti:"మహావీర్ జయంతి",
      hanumanjayanti:"హనుమాన్ జయంతి",
      buddhapurnima:"బుద్ధ పూర్ణిమ",
      muharramashura:"మొహర్రం / ఆశురా",
      dreefestival:"డ్రీ పండుగ",
      behdeinkhlam:"బెహ్ డెయిన్ఖ్లామ్",
      parsinewyearnavroz:"పార్సీ నూతన సంవత్సరం / నవరూజ్",
      eidemiladmiladunnabi:"ఈద్-ఎ-మిలాద్",
      sreekrishnajayanthi:"శ్రీకృష్ణ జయంతి",
      firstonam:"మొదటి ఓణం",
      thiruvonamonam:"తిరువోణం / ఓణం",
      thirdonam:"మూడవ ఓణం",
      fourthonam:"నాల్గవ ఓణం",
      vishwakarmapuja:"విశ్వకర్మ పూజ",
      mahatmagandhijayanti:"మహాత్మా గాంధీ జయంతి",
      durgapujamahaashtami:"దుర్గా పూజ - మహాష్టమి",
      durgapujamahanavami:"దుర్గా పూజ - మహానవమి",
      dussehravijayadashami:"దసరా / విజయదశమి",
      katibihu:"కాతి బిహు",
      narakachaturdashikalipuja:"నరక చతుర్దశి / కాళీ పూజ",
      diwalideepavali:"దీపావళి",
      govardhanpujaannakut:"గోవర్ధన పూజ / అన్నకూట్",
      bhaidoojbhaitika:"భాయ్ దూజ్ / భాయ్ టికా",
      chhathpujasuryashashthi:"ఛఠ్ పూజ / సూర్య షష్ఠి",
      gurunanakjayantigurpurab:"గురు నానక్ జయంతి / గురుపురబ్",
      kartikpurnima:"కార్తీక పూర్ణిమ",
      christmasday:"క్రిస్మస్"
    }
  };

  let regionalTranslationAdded = 0;

  Object.keys(additionalRegionalNames).forEach(function (lang) {
    if (!regionalNames[lang]) regionalNames[lang] = {};

    Object.keys(additionalRegionalNames[lang]).forEach(function (key) {
      if (!regionalNames[lang][key]) {
        regionalNames[lang][key] = additionalRegionalNames[lang][key];
        regionalTranslationAdded++;
      }
    });
  });

  console.info(
    "CALENDAR PRO 2027: Additional regional translations added:",
    regionalTranslationAdded
  );
function festivalKey(entry) {
    if (entry.id && String(entry.id).indexOf("india-2027-") === 0) {
      return String(entry.id).split("-").slice(5).join("-").toLowerCase();
    }

    return String(entry.name || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  calendarProGetDateEntries = function (dateString) {
    const entries = originalRegionalLanguageEntries(dateString) || [];
    const selectedTranslationRegion = String(
      localStorage.getItem("calendarPro.aiTranslateRegion.v1") || "all"
    ).toLowerCase();

    if (!selectedTranslationRegion || selectedTranslationRegion === "all" ||
        selectedTranslationRegion === "all-india") {
      return entries;
    }

    const regionSetting = regionLanguages.find(item =>
      item.match.some(part => selectedTranslationRegion.includes(part))
    );

    if (!regionSetting) return entries;

    const dictionary = regionalNames[regionSetting.lang] || {};

    return entries.map(entry => {
      const copy = { ...entry };
      const key = festivalKey(copy);

      if (dictionary[key]) {
        copy.displayName = dictionary[key];
      } else if (regionSetting.lang === "or" && copy.nameOr) {
        copy.displayName = copy.nameOr;
      } else if (copy.nameHi) {
        copy.displayName = copy.nameHi;
      }

      return copy;
    });
  };
})();







// قاعدة بيانات الأسئلة - 100+ سؤال
const questionsDB = {
    quantitative: [
        // التناسب (20 سؤال)
        {id:1,question:"إذا كان 5 عمال ينجزون عملاً في 12 يوماً، فكم يوماً يحتاج 8 عمال؟",options:["6.5 يوم","7.5 يوم","8.5 يوم","9.5 يوم"],correct:1,explanation:"5×12=8×س، س=7.5"},
        {id:2,question:"سيارة تقطع 240 كم في 4 ساعات. كم تقطع في 7 ساعات؟",options:["380 كم","400 كم","420 كم","450 كم"],correct:2,explanation:"60×7=420 كم"},
        {id:3,question:"ثمن 3 كتب 45 ريالاً. ما ثمن 7 كتب؟",options:["95","100","105","110"],correct:2,explanation:"15×7=105"},
        {id:4,question:"4 عمال يبنون جداراً في 6 أيام. كم يحتاج 8 عمال؟",options:["12","4","3","2"],correct:2,explanation:"4×6÷8=3"},
        {id:5,question:"سيارة تقطع 180 كم في 3 ساعات. كم تقطع في 5 ساعات؟",options:["280","300","320","350"],correct:1,explanation:"60×5=300"},
        {id:6,question:"ثمن 8 أقلام 40 ريالاً. ما ثمن 15 قلماً؟",options:["65","70","75","80"],correct:2,explanation:"5×15=75"},
        {id:7,question:"6 عمال ينجزون عملاً في 10 أيام. كم يحتاج 3 عمال؟",options:["15","18","20","24"],correct:2,explanation:"6×10÷3=20"},
        {id:8,question:"قطار يقطع 600 كم في 5 ساعات. كم يقطع في 8 ساعات؟",options:["860","900","960","1000"],correct:2,explanation:"120×8=960"},
        {id:9,question:"ثمن 5 أقلام 25 ريالاً. ما ثمن 12 قلماً؟",options:["50","55","60","65"],correct:2,explanation:"5×12=60"},
        {id:10,question:"10 عمال يبنيون بيتاً في 30 يوماً. كم يحتاج 15 عاملاً؟",options:["15","18","20","25"],correct:2,explanation:"10×30÷15=20"},
        {id:11,question:"طائرة تقطع 1200 كم في 2 ساعات. كم تقطع في 5 ساعات؟",options:["2500","2800","3000","3200"],correct:2,explanation:"600×5=3000"},
        {id:12,question:"ثمن 4 دفاتر 20 ريالاً. ما ثمن 15 دفتراً؟",options:["65","70","75","80"],correct:2,explanation:"5×15=75"},
        {id:13,question:"3 آلات تنتج 150 قطعة في 5 ساعات. كم تنتج 5 آلات في 4 ساعات؟",options:["150","180","200","250"],correct:2,explanation:"10×5×4=200"},
        {id:14,question:"8 عمال يزرعون حقلاً في 12 يوماً. كم يحتاج 6 عمال؟",options:["14","15","16","18"],correct:2,explanation:"8×12÷6=16"},
        {id:15,question:"دراج يسير بسرعة 15 كم/ساعة. كم يقطع في 4 ساعات؟",options:["45","50","60","75"],correct:2,explanation:"15×4=60"},
        // النسب المئوية (20 سؤال)
        {id:16,question:"طالب حصل على 75 من 100. ما النسبة المئوية؟",options:["65%","70%","75%","80%"],correct:2,explanation:"75÷100×100=75%"},
        {id:17,question:"راتب 8000 ريال زيد 15%. ما الجديد؟",options:["9000","9100","9200","9500"],correct:2,explanation:"8000×1.15=9200"},
        {id:18,question:"بضاعة 1200 ريال بيعت بخسارة 10%. سعر البيع؟",options:["1050","1080","1100","1120"],correct:1,explanation:"1200×0.90=1080"},
        {id:19,question:"بعد خصم 20% أصبح السعر 160. الأصلي؟",options:["180","190","200","220"],correct:2,explanation:"160÷0.80=200"},
        {id:20,question:"35% من 800 يساوي:",options:["260","270","280","290"],correct:2,explanation:"0.35×800=280"},
        {id:21,question:"طالب حصل على 72 من 90. النسبة؟",options:["75%","78%","80%","85%"],correct:2,explanation:"72÷90×100=80%"},
        {id:22,question:"سعر 400 ريال زيد 20%. الجديد؟",options:["460","480","500","520"],correct:1,explanation:"400×1.20=480"},
        {id:23,question:"قميص 250 ريال خصم 30%. السعر؟",options:["165","170","175","180"],correct:2,explanation:"250×0.70=175"},
        {id:24,question:"بعد زيادة 25% أصبح 7500. الأصلي؟",options:["5800","6000","6250","6500"],correct:1,explanation:"7500÷1.25=6000"},
        {id:25,question:"45% من 600 يساوي:",options:["255","265","270","280"],correct:2,explanation:"0.45×600=270"},
        {id:26,question:"راتب 10000 ريال خصم 5%. الصافي؟",options:["9400","9450","9500","9550"],correct:2,explanation:"10000×0.95=9500"},
        {id:27,question:"سعر 300 ريال زيد 30%. الجديد؟",options:["370","380","390","400"],correct:2,explanation:"300×1.30=390"},
        {id:28,question:"بعد خصم 15% أصبح 85. الأصلي؟",options:["90","95","100","105"],correct:2,explanation:"85÷0.85=100"},
        {id:29,question:"60% من 450 يساوي:",options:["255","265","270","280"],correct:2,explanation:"0.60×450=270"},
        {id:30,question:"طالب حصل على 63 من 70. النسبة؟",options:["85%","88%","90%","92%"],correct:2,explanation:"63÷70×100=90%"},
        // المعادلات (15 سؤال)
        {id:31,question:"ما قيمة س: 3س+7=22؟",options:["3","4","5","6"],correct:2,explanation:"3س=15، س=5"},
        {id:32,question:"ما قيمة ص: 2(ص-3)=10؟",options:["6","7","8","9"],correct:2,explanation:"ص-3=5، ص=8"},
        {id:33,question:"3 أعداد متتالية مجموعها 36. الأوسط؟",options:["10","11","12","13"],correct:2,explanation:"3س=36، س=12"},
        {id:34,question:"ما قيمة س: 4س+9=33؟",options:["4","5","6","7"],correct:2,explanation:"4س=24، س=6"},
        {id:35,question:"حل: 3(س-4)=15",options:["7","8","9","10"],correct:2,explanation:"س-4=5، س=9"},
        {id:36,question:"6ص-5=4ص+7. قيمة ص؟",options:["4","5","6","7"],correct:2,explanation:"2ص=12، ص=6"},
        {id:37,question:"عمر محمد ضعف ابنه. المجموع 45. عمر الابن؟",options:["10","15","20","25"],correct:1,explanation:"3س=45، س=15"},
        {id:38,question:"5 أعداد متتالية مجموعها 75. الأوسط؟",options:["13","14","15","16"],correct:2,explanation:"5س=75، س=15"},
        {id:39,question:"2س+5=15. قيمة س؟",options:["3","4","5","6"],correct:2,explanation:"2س=10، س=5"},
        {id:40,question:"5(س+2)=30. قيمة س؟",options:["2","3","4","5"],correct:2,explanation:"س+2=6، س=4"},
        {id:41,question:"3س-8=س+12. قيمة س؟",options:["8","9","10","11"],correct:2,explanation:"2س=20، س=10"},
        {id:42,question:"عددان مجموعهما 50 والفرق 10. الأصغر؟",options:["15","18","20","22"],correct:2,explanation:"س+س+10=50، س=20"},
        {id:43,question:"4س-3=2س+9. قيمة س؟",options:["4","5","6","7"],correct:2,explanation:"2س=12، س=6"},
        {id:44,question:"7 أعداد متتالية مجموعها 63. الأوسط؟",options:["7","8","9","10"],correct:2,explanation:"7س=63، س=9"},
        {id:45,question:"2(3س-1)=14. قيمة س؟",options:["2","2.5","3","3.5"],correct:2,explanation:"3س-1=7، س=8/3≈2.67"},
        // الهندسة (10 أسئلة)
        {id:46,question:"محيط مستطيل 36 سم، طوله ضعف عرضه. المساحة؟",options:["64","72","80","96"],correct:1,explanation:"ع=6، ط=12، مساحة=72"},
        {id:47,question:"نصف قطر دائرة 7 سم. المحيط؟ (π=22/7)",options:["40","42","44","46"],correct:2,explanation:"2×22/7×7=44"},
        {id:48,question:"قاعدة مثلث 12 سم، ارتفاعه 8 سم. المساحة؟",options:["40","44","48","52"],correct:2,explanation:"12×8÷2=48"},
        {id:49,question:"حرف مكعب 5 سم. الحجم؟",options:["100","115","125","150"],correct:2,explanation:"5³=125"},
        {id:50,question:"محيط مربع 32 سم. المساحة؟",options:["60","64","68","72"],correct:1,explanation:"8²=64"},
        {id:51,question:"طول مستطيل 10 سم، عرضه 6 سم. المحيط؟",options:["28","30","32","36"],correct:2,explanation:"2(10+6)=32"},
        {id:52,question:"قطر دائرة 14 سم. المساحة؟ (π=22/7)",options:["144","150","154","160"],correct:2,explanation:"22/7×7²=154"},
        {id:53,question:"مثلث متساوي الأضلاع ضلعه 8 سم. المحيط؟",options:["20","22","24","26"],correct:2,explanation:"3×8=24"},
        {id:54,question:"مكعب طوله 4 سم، عرضه 3 سم، ارتفاعه 5 سم. الحجم؟",options:["50","55","60","65"],correct:2,explanation:"4×3×5=60"},
        {id:55,question:"نصف قطر دائرة 10 سم. المساحة؟ (π=3.14)",options:["300","314","320","330"],correct:1,explanation:"3.14×100=314"}
    ],
    verbal: [
        // التناظر اللفظي (30 سؤال)
        {id:56,question:"طبيب : مستشفى كما أن معلم : .....",options:["كتاب","مدرسة","طالب","سبورة"],correct:1,explanation:"مكان العمل"},
        {id:57,question:"قلم : كتابة كما أن شفرة : .....",options:["حلاقة","شعر","قطع","حادة"],correct:0,explanation:"أداة ووظيفتها"},
        {id:58,question:"فيل : ضخم كما أن نملة : .....",options:["سوداء","صغيرة","حشرة","عمل"],correct:1,explanation:"حيوان وصفته"},
        {id:59,question:"ساعة : وقت كما أن ميزان : .....",options:["وزن","كيلو","ثقل","ذهب"],correct:0,explanation:"جهاز قياس"},
        {id:60,question:"مطر : غيم كما أن عطس : .....",options:["صوت","غبار","منديل","أنف"],correct:1,explanation:"سبب ونتيجة"},
        {id:61,question:"ليل : نهار كما أن فرح : .....",options:["سرور","حزن","ضحك","ابتسامة"],correct:1,explanation:"تضاد"},
        {id:62,question:"عجلات : سيارة كما أن أجنحة : .....",options:["ريش","طائر","سماء","طيران"],correct:1,explanation:"جزء من كل"},
        {id:63,question:"نوم : يقظة كما أن شتاء : .....",options:["برد","ربيع","صيف","خريف"],correct:1,explanation:"تتابع"},
        {id:64,question:"ليمون : حمضيات كما أن تفاح : .....",options:["أحمر","فواكه","طعام","شجرة"],correct:1,explanation:"نوع"},
        {id:65,question:"شفرة : حلاق كما أن إبرة : .....",options:["خيط","خياط","قماش","ملابس"],correct:1,explanation:"أداة ومستعملها"},
        {id:66,question:"حمامة : سلام كما أن قلب : .....",options:["دم","حب","نبض","صدر"],correct:1,explanation:"رمز"},
        {id:67,question:"أسد : زئير كما أن ذئب : .....",options:["غابة","عواء","صيد","قطيع"],correct:1,explanation:"حيوان وصوته"},
        {id:68,question:"نجار : خشب كما أن حداد : .....",options:["حديد","مطرقة","نار","سباكة"],correct:0,explanation:"حرفة ومادتها"},
        {id:69,question:"صباح : فطور كما أن مساء : .....",options:["نوم","عشاء","غروب","ظلام"],correct:1,explanation:"زمان ووجبة"},
        {id:70,question:"بياض : سواد كما أن نور : .....",options:["شمس","ظلام","قمر","نهار"],correct:1,explanation:"تضاد"},
        {id:71,question:"شرطي : قانون كما أن طبيب : .....",options:["مستشفى","صحة","مرضى","دواء"],correct:1,explanation:"مهنة ومجالها"},
        {id:72,question:"كتاب : مكتبة كما أن سفينة : .....",options:["بحر","ميناء","ركاب","شراع"],correct:1,explanation:"شيء ومكانه"},
        {id:73,question:"جوع : طعام كما أن عطش : .....",options:["ماء","شراب","نهر","كوب"],correct:0,explanation:"حاجة وم Satisfaction"},
        {id:74,question:"بستان : زهور كما أن حديقة : .....",options:["أشجار","عشب","حيوانات","أطفال"],correct:1,explanation:"مكان ومحتوياته"},
        {id:75,question:"سماء : نجوم كما أن بحر : .....",options:["أسماك","سفن","أمواج","شواطئ"],correct:0,explanation:"مكان ومحتوياته"},
        {id:76,question:"شمس : ضوء كما أن قمر : .....",options:["ليل","ظلام","ضوء","سواد"],correct:2,explanation:"جسم وإشعاعه"},
        {id:77,question:"مدرسة : طلاب كما أن مستشفى : .....",options:["أطباء","مرضى","ممرضون","أدوية"],correct:1,explanation:"مكان ومرتادوه"},
        {id:78,question:"قلم : حبر كما أن فرشاة : .....",options:["ألوان","لوحة","رسم","فنان"],correct:0,explanation:"أداة ومادتها"},
        {id:79,question:"سعادة : ابتسامة كما أن حزن : .....",options:["صراخ","بكاء","صمت","عويل"],correct:1,explanation:"شعور وتعبيره"},
        {id:80,question:"يد : إمساك كما أن رجل : .....",options:["وقوف","مشي","ركل","حركة"],correct:1,explanation:"عضو ووظيفتها"},
        {id:81,question:"عين : رؤية كما أن أذن : .....",options:["سمع","صوت","إصغاء","استماع"],correct:0,explanation:"عضو وحاسته"},
        {id:82,question:"نحلة : عسل كما أن دجاجة : .....",options:["بيض","ريش","عش","فراخ"],correct:0,explanation:"حيوان ومنتجه"},
        {id:83,question:"شجرة : أوراق كما أن إنسان : .....",options:["جسم","شعر","رأس","أصابع"],correct:1,explanation:"جزء من كل"},
        {id:84,question:"مطر : سحاب كما أن ثلج : .....",options:["برد","جليد","سحاب","شتاء"],correct:2,explanation:"سبب ومصدره"},
        {id:85,question:"سيارة : بنزين كما أن إنسان : .....",options:["طعام","هواء","ماء","دم"],correct:0,explanation:"شيء ووقوده"},
        // إكمال الجمل (20 سؤال)
        {id:86,question:"العلم نور يهدي صاحبه في ظلمات .....",options:["الشك","السعادة","النهار","اليقين"],correct:0,explanation:"العلم ينير الشك"},
        {id:87,question:"رغم أن الطريق كان ..... إلا أن السائق وصل بسلام.",options:["وعراً","ممهداً","مزدحماً","قصيراً"],correct:2,explanation:"تناقض"},
        {id:88,question:"الصبور لا يستسلم، بل يتغلب بـ ..... وثقة.",options:["يأس","إحباط","صبر","قلق"],correct:2,explanation:"سياق إيجابي"},
        {id:89,question:"إهمال الدراسة يؤدي إلى ..... في المستقبل.",options:["فشل","نجاح","تقدم","راحة"],correct:0,explanation:"سبب سلبي ← نتيجة سلبية"},
        {id:90,question:"الصدق يحظى بـ ..... الناس واحترامهم.",options:["كره","حب","شك","خوف"],correct:1,explanation:"إيجابي ← إيجابي"},
        {id:91,question:"قد لا يدرك ..... أنهم كانوا على وشك النجاح لكنهم .....",options:["الفاشلون-استسلموا","الناجحون-استسلموا","الفاشلون-نجحوا","الناجحون-تعلموا"],correct:0,explanation:"فاشلون لا يدركون"},
        {id:92,question:"أخطاءك تعلمك ..... وآلامك تعلمك كيف تكون .....",options:["الحب-ضعيفاً","الحكمة-قوياً","الكره-قوياً","الحكمة-ضعيفاً"],correct:1,explanation:"أخطاء←حكمة، آلام←قوة"},
        {id:93,question:"التفوق لا يأتي ..... بل يحتاج جهد و.....",options:["صدفة-ذكاء","بسهولة-صبر","فجأة-حظ","عفوياً-مال"],correct:1,explanation:"جهد وصبر"},
        {id:94,question:"القلق عدو ..... والتفاؤل صديق .....",options:["النجاح-الفشل","الحياة-الموت","الإنجاز-التعثر","السعادة-الحزن"],correct:2,explanation:"قلق←تعثر، تفاؤل←إنجاز"},
        {id:95,question:"ما لا يرتاح له قلبك لا تثق به، فالقلب ..... من العين.",options:["أبرص","أقوى","أمتن","أكبر"],correct:1,explanation:"القلب أقوى"},
        {id:96,question:"الكرم ليس في ..... كل ما تملك بل في ..... مما تحتاج.",options:["إنفاق-إعطاء","حفظ-منع","إعطاء-إمساك","جمع-إنفاق"],correct:2,explanation:"الكرم الحقيقي"},
        {id:97,question:"النجاح يبدأ بخطوة ..... والاستمرار يضمن .....",options:["صغيرة-الوصول","كبيرة-النجاح","صعبة-التقدم","سهلة-التميز"],correct:0,explanation:"خطوة صغيرة"},
        {id:98,question:"الوقت كالسيف ..... لم .....",options:["قطعه-يمضي","يمضي-يقطع","يمر-يرجع","يسير-يقف"],correct:0,explanation:"الوقت سريع"},
        {id:99,question:"الصديق ..... وقت الشدة والعدو ..... وقت الرخاء.",options:["حقيقي-يظهر","يظهر-يختفي","وفي-غادر","مخلص-كاذب"],correct:0,explanation:"الصديق الحقيقي"},
        {id:100,question:"العقل ..... بالتفكير والجسم ..... بالرياضة.",options:["يقوى-يقوى","يكبر-يكبر","يتطور-ينمو","ينشط-ينشط"],correct:0,explanation:"التمرين يقوي"},
        {id:101,question:"الصبر مفتاح ..... والاستعجال سبب .....",options:["النجاح-الفشل","الفشل-النجاح","الراحة-التعب","التعب-الراحة"],correct:0,explanation:"صبر←نجاح"},
        {id:102,question:"القراءة غذاء ..... والكتابة غذاء .....",options:["العقل-الفكر","الروح-القلب","النفس-الذات","الجسم-العقل"],correct:0,explanation:"غذاء العقل"},
        {id:103,question:"الأمل يولد ..... واليأس يولد .....",options:["القوة-الضعف","السعادة-الحزن","النجاح-الفشل","التفاؤل-التشاؤم"],correct:0,explanation:"أمل←قوة"},
        {id:104,question:"الاحترام يبدأ بـ ..... وينتهي بـ .....",options:["النفس-الآخرين","الصغر-الكبر","القلب-العقل","القول-الفعل"],correct:0,explanation:"احترام النفس"},
        {id:105,question:"التغيير يبدأ بـ ..... والنجاح يبدأ بـ .....",options:["القرار-العمل","التفكير-التنفيذ","الحلم-الواقع","الرغبة-الإرادة"],correct:0,explanation:"قرار وعمل"}
    ],
    spatial: [
        {id:106,question:"مربع نقطة في الأعلى يسار. بعد تدوير 90° مع عقارب الساعة أين تكون؟",options:["أعلى يمين","أسفل يمين","أسفل يسار","تبقى"],correct:1,explanation:"تدوير 90° مع عقارب الساعة"},
        {id:107,question:"مكعب 3×3×3. كم مكعباً على السطح فقط؟",options:["18","20","26","27"],correct:2,explanation:"27-1=26"},
        {id:108,question:"مثلثان متطابقان. ما الشرط؟",options:["3 زوايا","ضلعان وزاويتان","ضلعان وزاوية محصورة","زاويتان وضلع"],correct:2,explanation:"SAS"},
        {id:109,question:"كم ضلعاً للمكعب؟",options:["6","8","12","24"],correct:2,explanation:"12 ضلعاً"},
        {id:110,question:"مربع يُطوى لمكعب. أي وجه يقابل A؟",options:["B","C","D","E"],correct:2,explanation:"الأوجه المتقابلة"}
    ]
};

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getQuestions(category, count = 10) {
    let questions = [];
    if (category === 'mixed') {
        const quant = shuffleArray(questionsDB.quantitative).slice(0, 15);
        const verb = shuffleArray(questionsDB.verbal).slice(0, 15);
        const spat = shuffleArray(questionsDB.spatial).slice(0, 5);
        questions = [...quant, ...verb, ...spat];
    } else if (questionsDB[category]) {
        questions = shuffleArray(questionsDB[category]).slice(0, count);
    }
    return questions;
}

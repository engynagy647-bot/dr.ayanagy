/* =====================================================================
   Dr. Aya Nagy · Premium Nutrition & Wellness
   ---------------------------------------------------------------------
   HOW TO EDIT (no programming knowledge needed — see README.txt):
     1. CONFIG   → WhatsApp, Instagram, location, availability, photo,
                   credentials and biography.
     2. PRICES   → every price on the website (numbers only, no commas).
     3. PACKAGES / SERVICES / COMPARISON / FAQ → English + Arabic text.
     4. TEXT     → all other English + Arabic wording on the page.
   Always keep the quotation marks "..." and the commas at line ends.
   ===================================================================== */


/* =========================== 1. CONFIG =============================== */
const CONFIG = {
  // WhatsApp number with country code, digits only. Example for Egypt: "201001234567"
  // While this is empty, WhatsApp buttons stay inactive.
  whatsapp: "201019336689",

  // Instagram username without @. Example: "dr.ayanagy"
  instagram: "dietifit21",

  // Gym name / address shown in the Contact section.
  location: {
    en: "",
    ar: ""
  },

  // Optional Google Maps link for the location (leave "" if none).
  mapUrl: "",

  // Booking availability, e.g. "Sunday – Thursday, 4 pm – 10 pm"
  availability: {
    en: "",
    ar: ""
  },

  // Dr. Aya's photo. Put the file inside the assets folder, then write its name here,
  // e.g. "assets/dr-aya.jpg"
  photo: "assets/dr-aya-placeholder.svg",

  // Qualifications. Add one line per credential, English and Arabic. Example:
  // { en: "MSc Clinical Nutrition — University name", ar: "ماجستير التغذية العلاجية — اسم الجامعة" },
  credentials: [
  ],

  // Optional extra biography paragraph (leave both "" to hide it).
  bio: {
    en: "",
    ar: ""
  }
};


/* =========================== 2. PRICES =============================== */
/* Numbers only — no commas, no currency. The site formats them for you. */
const PRICES = {
  essential:      3500,
  transformation: 10500,
  premium:        15000,
  elite:          27000,
  consultation:   1200,   // standalone initial consultation
  followup:       750     // standalone follow-up session
};


/* =========================== 3. PACKAGES ============================= */
const PACKAGES = [
  {
    id: "essential",
    months: 1,
    name:     { en: "Essential Nutrition", ar: "التغذية الأساسية" },
    duration: { en: "1 Month", ar: "شهر واحد" },
    badge: null,
    desc: {
      en: "A personalized nutrition starting point for clients who want professional guidance and a structured approach to their health goals.",
      ar: "نقطة انطلاق غذائية مخصصة لمن يرغب في إرشاد متخصص ونهج منظم لتحقيق أهدافه الصحية."
    },
    includes: {
      en: [
        "Initial Nutrition Assessment",
        "Personal Body Composition Assessment",
        "Personalized Nutrition Plan",
        "Individual Calorie and Macronutrient Targets",
        "Weekly Follow-up Session",
        "One Weekly Progress Check-in",
        "Nutrition Guidance and Education",
        "Meal Plan Adjustments when needed"
      ],
      ar: [
        "التقييم الغذائي المبدئي",
        "تقييم شخصي لتكوين الجسم",
        "خطة تغذية مخصصة",
        "احتياجات فردية من السعرات والعناصر الغذائية الكبرى",
        "جلسة متابعة أسبوعية",
        "مراجعة واحدة للتقدم أسبوعيًا",
        "إرشاد وتثقيف غذائي",
        "تعديلات على الخطة الغذائية عند الحاجة"
      ]
    }
  },
  {
    id: "transformation",
    months: 3,
    name:     { en: "Transformation Program", ar: "برنامج التحوّل" },
    duration: { en: "3 Months", ar: "3 أشهر" },
    badge: null,
    desc: {
      en: "A structured nutrition journey designed to support sustainable body composition and lifestyle improvements.",
      ar: "رحلة غذائية منظمة مصممة لدعم تحسينات مستدامة في تكوين الجسم ونمط الحياة."
    },
    includes: {
      en: [
        "Comprehensive Initial Assessment",
        "Personalized Nutrition Strategy",
        "Customized Meal Planning",
        "Weekly Follow-up Sessions",
        "Weekly Progress Check-ins",
        "Monthly Body Composition Assessment",
        "Nutrition Plan Adjustments",
        "Sports Nutrition Guidance",
        "Monthly Progress Report",
        "Healthy Eating Education",
        "Lifestyle Habit Development"
      ],
      ar: [
        "تقييم مبدئي شامل",
        "استراتيجية تغذية مخصصة",
        "تخطيط وجبات مصمم خصيصًا",
        "جلسات متابعة أسبوعية",
        "مراجعات أسبوعية للتقدم",
        "تقييم شهري لتكوين الجسم",
        "تعديلات على الخطة الغذائية",
        "إرشادات التغذية الرياضية",
        "تقرير شهري عن التقدم",
        "تثقيف حول الأكل الصحي",
        "بناء عادات نمط حياة صحي"
      ]
    }
  },
  {
    id: "premium",
    months: 3,
    featured: true,
    name:     { en: "Premium Performance", ar: "الأداء المتميز" },
    duration: { en: "3 Months", ar: "3 أشهر" },
    badge:    { en: "Premium Experience", ar: "تجربة متميزة" },
    desc: {
      en: "A more personalized and intensive nutrition coaching experience for clients seeking a higher level of guidance and accountability.",
      ar: "تجربة إرشاد غذائي أكثر تخصيصًا وتركيزًا لمن يبحث عن مستوى أعلى من التوجيه والالتزام."
    },
    includes: {
      en: [
        "Comprehensive Initial Nutrition Assessment",
        "Advanced Personalized Nutrition Strategy",
        "Fully Customized Meal Planning",
        "Weekly In-Person Follow-up Sessions",
        "Two Weekly Progress Check-ins",
        "Monthly Body Composition Assessment",
        "Flexible Meal Planning",
        "Sports Performance Nutrition Guidance",
        "Personalized Training-Day and Rest-Day Nutrition Guidance",
        "Priority Appointment Booking",
        "Monthly Performance and Progress Reports",
        "Continuous Plan Adjustments",
        "Personalized Lifestyle Recommendations"
      ],
      ar: [
        "تقييم غذائي مبدئي شامل",
        "استراتيجية تغذية مخصصة متقدمة",
        "تخطيط وجبات مخصص بالكامل",
        "جلسات متابعة أسبوعية حضورية",
        "مراجعتان أسبوعيًا للتقدم",
        "تقييم شهري لتكوين الجسم",
        "تخطيط وجبات مرن",
        "إرشادات تغذية للأداء الرياضي",
        "إرشادات تغذية مخصصة لأيام التمرين وأيام الراحة",
        "أولوية في حجز المواعيد",
        "تقارير شهرية عن الأداء والتقدم",
        "تعديلات مستمرة على الخطة",
        "توصيات مخصصة لنمط الحياة"
      ]
    }
  },
  {
    id: "elite",
    months: 6,
    name:     { en: "Elite Lifestyle", ar: "أسلوب حياة النخبة" },
    duration: { en: "6 Months", ar: "6 أشهر" },
    badge:    { en: "Exclusive Program", ar: "برنامج حصري" },
    desc: {
      en: "A comprehensive long-term nutrition and lifestyle experience designed for clients who value personalized care, consistency and sustainable results.",
      ar: "تجربة غذائية ونمط حياة شاملة وطويلة المدى، مصممة لمن يقدّر الرعاية الشخصية والاستمرارية والنتائج المستدامة."
    },
    includes: {
      en: [
        "Comprehensive Initial Assessment",
        "Advanced Personalized Nutrition Strategy",
        "Customized Meal Plans",
        "Weekly In-Person Follow-up Sessions",
        "Two Weekly Progress Check-ins",
        "Monthly Body Composition Assessment",
        "Personalized Sports Nutrition Guidance",
        "Flexible Nutrition Planning",
        "Priority Appointment Booking",
        "Monthly Progress Reports",
        "Regular Nutrition Strategy Adjustments",
        "Lifestyle and Habit Development",
        "Long-term Weight Maintenance Strategy",
        "Final Progress Assessment",
        "Personalized Maintenance Plan"
      ],
      ar: [
        "تقييم مبدئي شامل",
        "استراتيجية تغذية مخصصة متقدمة",
        "خطط وجبات مصممة خصيصًا",
        "جلسات متابعة أسبوعية حضورية",
        "مراجعتان أسبوعيًا للتقدم",
        "تقييم شهري لتكوين الجسم",
        "إرشادات تغذية رياضية مخصصة",
        "تخطيط غذائي مرن",
        "أولوية في حجز المواعيد",
        "تقارير شهرية عن التقدم",
        "تعديلات دورية على الاستراتيجية الغذائية",
        "تطوير نمط الحياة والعادات",
        "استراتيجية طويلة المدى للحفاظ على الوزن",
        "تقييم نهائي للتقدم",
        "خطة مخصصة للمحافظة على النتائج"
      ]
    }
  }
];


/* =========================== 4. SERVICES ============================= */
const SERVICES = [
  { name: { en: "Initial Nutrition Consultation", ar: "استشارة غذائية مبدئية" },
    desc: { en: "A detailed first session reviewing your health background, eating habits, routine and goals, to define the right starting point.",
            ar: "جلسة أولى مفصّلة لمراجعة تاريخك الصحي وعاداتك الغذائية وروتينك اليومي وأهدافك، لتحديد نقطة البداية المناسبة." } },
  { name: { en: "Body Composition Assessment", ar: "تقييم تكوين الجسم" },
    desc: { en: "A measured view of your body composition that sets a clear baseline and tracks meaningful change over time.",
            ar: "قراءة دقيقة لتكوين جسمك تضع خط أساس واضحًا وتتابع التغيّر الحقيقي بمرور الوقت." } },
  { name: { en: "Weight Management", ar: "إدارة الوزن" },
    desc: { en: "Balanced, sustainable nutrition strategies for managing weight without extreme restriction.",
            ar: "استراتيجيات تغذية متوازنة ومستدامة لإدارة الوزن دون حرمان قاسٍ." } },
  { name: { en: "Healthy Weight Gain", ar: "زيادة الوزن الصحية" },
    desc: { en: "Structured plans that increase intake in a healthy, comfortable way that respects your appetite and routine.",
            ar: "خطط منظمة لزيادة ما تتناوله بطريقة صحية ومريحة تراعي شهيتك وروتينك." } },
  { name: { en: "Sports Nutrition", ar: "التغذية الرياضية" },
    desc: { en: "Fuelling and recovery guidance aligned with how, when and how often you train.",
            ar: "إرشادات للطاقة والتعافي تتماشى مع طريقة تمرينك وتوقيته وعدد مراته." } },
  { name: { en: "Muscle Gain Nutrition", ar: "تغذية بناء العضلات" },
    desc: { en: "Protein distribution, energy intake and meal timing planned to support muscle-building goals alongside your training.",
            ar: "توزيع البروتين والسعرات وتوقيت الوجبات بما يدعم أهداف بناء العضلات جنبًا إلى جنب مع تمرينك." } },
  { name: { en: "Performance Nutrition", ar: "تغذية الأداء" },
    desc: { en: "Nutrition planned around training days, rest days and demanding sessions, for clients focused on performance.",
            ar: "تخطيط غذائي لأيام التمرين وأيام الراحة والجلسات المكثفة، لمن يركّز على الأداء." } },
  { name: { en: "Lifestyle Nutrition Coaching", ar: "التوجيه الغذائي لنمط الحياة" },
    desc: { en: "Practical coaching on habits, eating out, travel and busy weeks, so healthy choices fit real life.",
            ar: "توجيه عملي حول العادات وتناول الطعام خارج المنزل والسفر والأسابيع المزدحمة، لتصبح الاختيارات الصحية جزءًا من حياتك الواقعية." } },
  { name: { en: "Personalized Meal Planning", ar: "تخطيط الوجبات المخصص" },
    desc: { en: "Meal plans built around your preferences, schedule and targets, designed to be followed, not just read.",
            ar: "خطط وجبات مبنية على تفضيلاتك وجدولك وأهدافك، مصممة لتُطبَّق لا لتُقرأ فقط." } },
  { name: { en: "Nutrition Progress Monitoring", ar: "متابعة التقدم الغذائي" },
    desc: { en: "Regular review of your progress and measurements, with considered adjustments as your needs change.",
            ar: "مراجعة منتظمة لتقدمك وقياساتك، مع تعديلات مدروسة كلما تغيرت احتياجاتك." } }
];


/* =========================== 5. COMPARISON =========================== */
/* One row per feature. Values are in package order:
   [Essential, Transformation, Premium, Elite].
   Use false for "not included" and true for "included". */
const COMPARISON = [
  { label: { en: "Duration", ar: "المدة" },
    values: [ { en: "1 Month", ar: "شهر واحد" }, { en: "3 Months", ar: "3 أشهر" }, { en: "3 Months", ar: "3 أشهر" }, { en: "6 Months", ar: "6 أشهر" } ] },
  { label: { en: "Initial assessment", ar: "التقييم المبدئي" },
    values: [ { en: "Initial", ar: "مبدئي" }, { en: "Comprehensive", ar: "شامل" }, { en: "Comprehensive", ar: "شامل" }, { en: "Comprehensive", ar: "شامل" } ] },
  { label: { en: "Personalized meal plan", ar: "خطة وجبات مخصصة" },
    values: [ { en: "Personalized plan", ar: "خطة مخصصة" }, { en: "Customized", ar: "مصممة خصيصًا" }, { en: "Fully customized + flexible", ar: "مخصصة بالكامل + مرنة" }, { en: "Customized + flexible", ar: "مصممة خصيصًا + مرنة" } ] },
  { label: { en: "Follow-up frequency", ar: "تكرار المتابعة" },
    values: [ { en: "Weekly session", ar: "جلسة أسبوعية" }, { en: "Weekly sessions", ar: "جلسات أسبوعية" }, { en: "Weekly, in person", ar: "أسبوعية، حضوريًا" }, { en: "Weekly, in person", ar: "أسبوعية، حضوريًا" } ] },
  { label: { en: "Progress check-ins", ar: "مراجعات التقدم" },
    values: [ { en: "1 per week", ar: "مرة أسبوعيًا" }, { en: "Weekly", ar: "أسبوعيًا" }, { en: "2 per week", ar: "مرتان أسبوعيًا" }, { en: "2 per week", ar: "مرتان أسبوعيًا" } ] },
  { label: { en: "Body composition tracking", ar: "متابعة تكوين الجسم" },
    values: [ { en: "Initial assessment", ar: "تقييم مبدئي" }, { en: "Monthly", ar: "شهريًا" }, { en: "Monthly", ar: "شهريًا" }, { en: "Monthly + final", ar: "شهريًا + تقييم نهائي" } ] },
  { label: { en: "Sports nutrition", ar: "التغذية الرياضية" },
    values: [ false, { en: "Guidance", ar: "إرشادات" }, { en: "Performance + training / rest days", ar: "للأداء + أيام التمرين والراحة" }, { en: "Personalized guidance", ar: "إرشادات مخصصة" } ] },
  { label: { en: "Progress reports", ar: "تقارير التقدم" },
    values: [ false, { en: "Monthly", ar: "شهرية" }, { en: "Monthly performance & progress", ar: "شهرية للأداء والتقدم" }, { en: "Monthly + final assessment", ar: "شهرية + تقييم نهائي" } ] },
  { label: { en: "Priority booking", ar: "أولوية الحجز" },
    values: [ false, false, true, true ] },
  { label: { en: "Lifestyle & maintenance", ar: "نمط الحياة والمحافظة" },
    values: [ false, { en: "Habit development", ar: "بناء العادات" }, { en: "Personalized recommendations", ar: "توصيات مخصصة" }, { en: "Long-term maintenance plan", ar: "خطة محافظة طويلة المدى" } ] }
];


/* =========================== 6. FAQ ================================== */
const FAQ = [
  { q: { en: "How do I choose the right package?", ar: "كيف أختار الباقة المناسبة؟" },
    a: { en: "Start with your goal and how much support you want. Essential Nutrition is a focused one-month start. Transformation gives you three months of structure. Premium Performance adds in-person follow-up, two weekly check-ins and training-day guidance. Elite Lifestyle covers six months and ends with a personal maintenance plan. If you are unsure, book an initial consultation and Dr. Aya will recommend the best fit after assessing your needs.",
         ar: "ابدأ بهدفك وبمقدار الدعم الذي تحتاجه. باقة التغذية الأساسية بداية مركّزة لمدة شهر. برنامج التحوّل يمنحك ثلاثة أشهر من التنظيم. باقة الأداء المتميز تضيف متابعة حضورية ومراجعتين أسبوعيًا وإرشادات لأيام التمرين. أما أسلوب حياة النخبة فيمتد ستة أشهر وينتهي بخطة شخصية للمحافظة على النتائج. وإن لم تكن متأكدًا، احجز استشارة مبدئية وستنصحك د. آية بالأنسب بعد تقييم احتياجاتك." } },
  { q: { en: "Is the nutrition plan personalized?", ar: "هل الخطة الغذائية مخصصة لي؟" },
    a: { en: "Yes. Every plan is built from your own assessment: your health background, body composition, food preferences, daily schedule, training and goals. Nothing is copied from a template.",
         ar: "نعم. كل خطة مبنية على تقييمك الشخصي: تاريخك الصحي وتكوين جسمك وتفضيلاتك الغذائية وجدولك اليومي وتمرينك وأهدافك. لا توجد خطط منسوخة من قوالب جاهزة." } },
  { q: { en: "Can I follow the plan while training at the gym?", ar: "هل يمكنني اتباع الخطة أثناء التمرين في الجيم؟" },
    a: { en: "Yes. Plans are designed to work with your training. Sports nutrition guidance is included from the Transformation Program upwards, and Premium Performance adds specific training-day and rest-day guidance.",
         ar: "نعم. الخطط مصممة لتتماشى مع تمرينك. إرشادات التغذية الرياضية متضمنة بدءًا من برنامج التحوّل، وتضيف باقة الأداء المتميز إرشادات مخصصة لأيام التمرين وأيام الراحة." } },
  { q: { en: "How often will I meet Dr. Aya?", ar: "كم مرة سألتقي بـ د. آية؟" },
    a: { en: "Every package includes weekly follow-up sessions; in Premium Performance and Elite Lifestyle these are in person. Progress check-ins happen once a week in Essential, weekly in Transformation and twice a week in Premium and Elite. Follow-up communication takes place during agreed working hours and does not include unlimited consultations or messaging.",
         ar: "تتضمن كل باقة جلسات متابعة أسبوعية، وتكون حضورية في باقتي الأداء المتميز وأسلوب حياة النخبة. تتم مراجعات التقدم مرة أسبوعيًا في الباقة الأساسية، وأسبوعيًا في برنامج التحوّل، ومرتين أسبوعيًا في الباقتين المتميزة والنخبة. يتم التواصل للمتابعة خلال ساعات العمل المتفق عليها، ولا يشمل استشارات أو رسائل غير محدودة." } },
  { q: { en: "Can the plan be adjusted?", ar: "هل يمكن تعديل الخطة؟" },
    a: { en: "Yes. Your plan is reviewed during follow-up and adjusted when your progress, schedule, training or preferences call for it.",
         ar: "نعم. تتم مراجعة خطتك خلال المتابعة وتعديلها كلما استدعى ذلك تقدمك أو جدولك أو تمرينك أو تفضيلاتك." } },
  { q: { en: "Are the packages suitable for muscle gain?", ar: "هل الباقات مناسبة لبناء العضلات؟" },
    a: { en: "Yes. Plans can be built around muscle-gain goals, with attention to energy intake, protein distribution and meal timing alongside your training. Progress depends on training, consistency and individual factors.",
         ar: "نعم. يمكن بناء الخطط حول أهداف بناء العضلات، مع الاهتمام بالسعرات وتوزيع البروتين وتوقيت الوجبات بما يتماشى مع تمرينك. ويعتمد التقدم على التمرين والالتزام والعوامل الفردية." } },
  { q: { en: "Do results vary between individuals?", ar: "هل تختلف النتائج من شخص لآخر؟" },
    a: { en: "Yes. Results depend on many factors, including your starting point, health status, training, sleep and consistency. No specific weight-loss or body-composition result is promised; the aim is steady, sustainable progress.",
         ar: "نعم. تعتمد النتائج على عوامل كثيرة، منها نقطة البداية والحالة الصحية والتمرين والنوم والالتزام. لا يتم الوعد بنتيجة محددة لخسارة الوزن أو تكوين الجسم؛ الهدف هو تقدم ثابت ومستدام." } },
  { q: { en: "Can I book an initial consultation before purchasing a package?", ar: "هل يمكنني حجز استشارة مبدئية قبل شراء باقة؟" },
    a: { en: "Yes. A standalone initial consultation is available, subject to professional assessment and availability. It's a good way to discuss your goals before choosing a program.",
         ar: "نعم. تتوفر استشارة مبدئية منفصلة، وفقًا للتقييم المهني والمواعيد المتاحة. وهي طريقة جيدة لمناقشة أهدافك قبل اختيار البرنامج." } }
];


/* =========================== 7. TEXT ================================= */
/* All other wording on the page, in English and Arabic. */
const TEXT = {
  en: {
    "meta.title": "Dr. Aya Nagy | Premium Nutrition & Wellness in New Cairo",
    "meta.desc": "Personalized nutrition programs by Dr. Aya Nagy in Fifth Settlement, New Cairo. Explore and compare nutrition packages in EGP, view services and book a consultation.",
    "a11y.skip": "Skip to content",
    "brand.name": "Dr. Aya Nagy",
    "brand.tag": "Premium Nutrition & Wellness",
    "brand.homeLabel": "Dr. Aya Nagy, back to top",
    "nav.label": "Main navigation",
    "nav.about": "About", "nav.packages": "Packages", "nav.services": "Services",
    "nav.compare": "Compare", "nav.faq": "FAQ", "nav.contact": "Contact",
    "nav.book": "Book a Consultation", "nav.menu": "Menu",
    "nav.menuOpen": "Open menu", "nav.menuClose": "Close menu",
    "lang.switch": "Switch to Arabic",
    "hero.eyebrow": "Fifth Settlement · New Cairo",
    "hero.t1": "Your Health.", "hero.t2": "Your Balance.", "hero.t3": "Your Best Self.",
    "hero.sub": "Personalized nutrition programs designed around your body, your lifestyle, and your goals.",
    "hero.cta1": "Explore Packages", "hero.cta2": "Book a Consultation",
    "hero.f1": "Signature programs", "hero.f2v": "1–6", "hero.f2": "Months of guided care", "hero.f3": "Personal follow-up",
    "hero.noteK": "Inside the gym", "hero.noteT": "Nutrition that works with your training, not against it.",
    "img.hero": "Balanced, colourful healthy meals arranged on a table",
    "img.portrait": "Portrait of Dr. Aya Nagy",
    "about.label": "About Dr. Aya", "about.role": "Nutrition Specialist",
    "about.title": "Meet Your Nutrition Specialist",
    "about.lead": "Dr. Aya Nagy provides personalized nutrition guidance and wellness programs for clients who want a clear, professional and sustainable approach to their health.",
    "about.p2": "Working from inside the gym, she builds every plan around the individual: their body, their routine, their training and their goals. The focus is on changes you can keep, supported by measured progress and regular, personal follow-up.",
    "about.f1": "Individualized nutrition planning", "about.f2": "Sustainable lifestyle changes",
    "about.f3": "Body composition goals", "about.f4": "Sports and fitness nutrition", "about.f5": "Personalized follow-up",
    "about.credTitle": "Qualifications & credentials",
    "about.credPlaceholder": "Qualification to be added",
    "approach.title": "The approach",
    "approach.s1t": "Assess", "approach.s1": "A full picture first: your health background, routine, training and body composition.",
    "approach.s2t": "Personalize", "approach.s2": "A plan built around your targets, food preferences and the way your week actually runs.",
    "approach.s3t": "Follow through", "approach.s3": "Regular follow-up and considered adjustments keep the plan working as you progress.",
    "pkg.label": "Nutrition Packages", "pkg.title": "Programs designed around you",
    "pkg.intro": "Four structured programs, from a focused one-month start to a six-month lifestyle experience. All prices are in Egyptian Pounds.",
    "pkg.print": "Print / Save catalog as PDF",
    "pkg.includes": "What's included",
    "pkg.showAll": "Show all {n} inclusions", "pkg.showLess": "Show fewer",
    "pkg.perMonth": "Equivalent to {p} per month",
    "pkg.enquire": "Enquire about this package",
    "pkg.noticeLabel": "Important package information",
    "pkg.noticeTitle": "Good to know",
    "pkg.n1": "Follow-up communication takes place during agreed working hours. Packages do not include unlimited consultations or unlimited messaging.",
    "pkg.n2": "Results vary from person to person, depending on individual needs, health status and consistency. No specific weight-loss result is promised.",
    "pkg.n3": "Nutrition guidance complements, and does not replace, care from your physician.",
    "svc.label": "Services", "svc.title": "Individual nutrition services",
    "svc.intro": "Every service can stand on its own or form part of a program. Each one starts from a professional assessment of your needs.",
    "svc.consult": "Initial consultation", "svc.followup": "Follow-up session",
    "svc.note": "Standalone services are subject to professional assessment and availability.",
    "band.text": "Good nutrition should fit your life, not the other way around.",
    "cmp.label": "Package Comparison", "cmp.title": "Compare side by side",
    "cmp.intro": "Select a package to bring it into focus. Everything is listed in Egyptian Pounds.",
    "cmp.chipsLabel": "Highlight a package", "cmp.all": "All packages",
        "cmp.hint": "Swipe sideways to see all packages",
    "cmp.tableLabel": "Package comparison table, scrollable",
    "cmp.feature": "Feature", "cmp.price": "Price",
    "cmp.yes": "Included", "cmp.no": "Not included",
    "faq.label": "FAQ", "faq.title": "Questions, answered",
    "faq.intro": "If you don't see your question here, send a message and Dr. Aya's team will reply during working hours.",
    "contact.label": "Contact & Booking", "contact.title": "Begin with a conversation",
    "contact.intro": "Book an initial consultation or ask about any package. Dr. Aya will help you choose the program that suits your goals.",
    "contact.wa": "Book via WhatsApp", "contact.seePkgs": "View packages",
    "contact.igBtn": "Follow on Instagram",
    "contact.whatsapp": "WhatsApp", "contact.instagram": "Instagram",
    "contact.location": "Location", "contact.availability": "Booking availability",
    "contact.soon": "To be added soon",
    "contact.waInactive": "WhatsApp booking will open once the clinic number is added.",
    "contact.mapLink": "Open in Maps",
    "wa.consultation": "Hello Dr. Aya, I would like to book an initial nutrition consultation.",
    "wa.package": "Hello Dr. Aya, I would like to ask about the {name} package ({duration}).",
    "footer.place": "Fifth Settlement, New Cairo, Egypt",
    "footer.navLabel": "Footer navigation", "footer.explore": "Explore", "footer.contact": "Contact",
    "footer.language": "Language", "footer.rights": "All rights reserved.", "footer.top": "Back to top ↑",
    "print.title": "Nutrition Programs & Services Catalog",
    "currency": "EGP"
  },

  ar: {
    "meta.title": "د. آية ناجي | تغذية وعافية متميزة في القاهرة الجديدة",
    "meta.desc": "برامج تغذية مخصصة مع د. آية ناجي في التجمع الخامس، القاهرة الجديدة. استكشف باقات التغذية وقارن أسعارها بالجنيه المصري، وتعرّف على الخدمات واحجز استشارتك.",
    "a11y.skip": "انتقل إلى المحتوى",
    "brand.name": "د. آية ناجي",
    "brand.tag": "تغذية وعافية متميزة",
    "brand.homeLabel": "د. آية ناجي، العودة إلى الأعلى",
    "nav.label": "القائمة الرئيسية",
    "nav.about": "نبذة", "nav.packages": "الباقات", "nav.services": "الخدمات",
    "nav.compare": "المقارنة", "nav.faq": "الأسئلة الشائعة", "nav.contact": "تواصل",
    "nav.book": "احجز استشارة", "nav.menu": "القائمة",
    "nav.menuOpen": "فتح القائمة", "nav.menuClose": "إغلاق القائمة",
    "lang.switch": "Switch to English",
    "hero.eyebrow": "التجمع الخامس · القاهرة الجديدة",
    "hero.t1": "صحتك.", "hero.t2": "توازنك.", "hero.t3": "أفضل نسخة منك.",
    "hero.sub": "برامج تغذية مخصصة مصممة حول جسمك، ونمط حياتك، وأهدافك.",
    "hero.cta1": "استكشف الباقات", "hero.cta2": "احجز استشارة",
    "hero.f1": "برامج مميزة", "hero.f2v": "1–6", "hero.f2": "أشهر من الرعاية الموجَّهة", "hero.f3": "متابعة شخصية",
    "hero.noteK": "داخل الجيم", "hero.noteT": "تغذية تتماشى مع تمرينك، لا تتعارض معه.",
    "img.hero": "وجبات صحية متوازنة وملونة على طاولة",
    "img.portrait": "صورة د. آية ناجي",
    "about.label": "عن د. آية", "about.role": "أخصائية تغذية",
    "about.title": "تعرّف على أخصائية التغذية",
    "about.lead": "تقدّم د. آية ناجي إرشادًا غذائيًا مخصصًا وبرامج عافية لمن يبحث عن نهج واضح ومهني ومستدام لصحته.",
    "about.p2": "من داخل الجيم، تبني كل خطة حول الشخص نفسه: جسمه وروتينه وتمرينه وأهدافه. التركيز على تغييرات يمكنك الاستمرار عليها، مدعومة بقياس التقدم ومتابعة شخصية منتظمة.",
    "about.f1": "تخطيط غذائي فردي", "about.f2": "تغييرات مستدامة في نمط الحياة",
    "about.f3": "أهداف تكوين الجسم", "about.f4": "التغذية الرياضية واللياقة", "about.f5": "متابعة شخصية",
    "about.credTitle": "المؤهلات والشهادات",
    "about.credPlaceholder": "سيتم إضافة المؤهل",
    "approach.title": "منهج العمل",
    "approach.s1t": "التقييم", "approach.s1": "صورة كاملة أولًا: تاريخك الصحي وروتينك وتمرينك وتكوين جسمك.",
    "approach.s2t": "التخصيص", "approach.s2": "خطة مبنية على أهدافك وتفضيلاتك الغذائية وطريقة سير أسبوعك فعليًا.",
    "approach.s3t": "الاستمرارية", "approach.s3": "متابعة منتظمة وتعديلات مدروسة تحافظ على فاعلية الخطة مع تقدمك.",
    "pkg.label": "باقات التغذية", "pkg.title": "برامج مصممة من أجلك",
    "pkg.intro": "أربعة برامج منظمة، من بداية مركّزة لمدة شهر إلى تجربة نمط حياة لمدة ستة أشهر. جميع الأسعار بالجنيه المصري.",
    "pkg.print": "طباعة / حفظ الكتالوج PDF",
    "pkg.includes": "ما تتضمنه الباقة",
    "pkg.showAll": "عرض جميع المزايا ({n})", "pkg.showLess": "عرض أقل",
    "pkg.perMonth": "ما يعادل {p} شهريًا",
    "pkg.enquire": "استفسر عن هذه الباقة",
    "pkg.noticeLabel": "معلومات مهمة عن الباقات",
    "pkg.noticeTitle": "معلومات مهمة",
    "pkg.n1": "يتم التواصل للمتابعة خلال ساعات العمل المتفق عليها. لا تشمل الباقات استشارات غير محدودة أو رسائل غير محدودة.",
    "pkg.n2": "تختلف النتائج من شخص لآخر حسب الاحتياجات الفردية والحالة الصحية ومدى الالتزام. لا يتم الوعد بنتيجة محددة لخسارة الوزن.",
    "pkg.n3": "الإرشاد الغذائي مكمّل لرعاية طبيبك المعالج ولا يُغني عنها.",
    "svc.label": "الخدمات", "svc.title": "خدمات التغذية الفردية",
    "svc.intro": "يمكن طلب كل خدمة بشكل منفصل أو ضمن برنامج. وتبدأ كل خدمة بتقييم مهني لاحتياجاتك.",
    "svc.consult": "استشارة مبدئية", "svc.followup": "جلسة متابعة",
    "svc.note": "الخدمات المنفصلة تخضع للتقييم المهني والمواعيد المتاحة.",
    "band.text": "التغذية السليمة يجب أن تناسب حياتك، لا العكس.",
    "cmp.label": "مقارنة الباقات", "cmp.title": "قارن جنبًا إلى جنب",
    "cmp.intro": "اختر باقة لإبرازها في الجدول. جميع الأسعار بالجنيه المصري.",
    "cmp.chipsLabel": "تمييز باقة", "cmp.all": "جميع الباقات",
        "cmp.hint": "اسحب جانبيًا لرؤية جميع الباقات",
    "cmp.tableLabel": "جدول مقارنة الباقات، قابل للتمرير",
    "cmp.feature": "الميزة", "cmp.price": "السعر",
    "cmp.yes": "متضمَّن", "cmp.no": "غير متضمَّن",
    "faq.label": "الأسئلة الشائعة", "faq.title": "إجابات أسئلتك",
    "faq.intro": "إن لم تجد سؤالك هنا، أرسل رسالة وسيرد عليك فريق د. آية خلال ساعات العمل.",
    "contact.label": "التواصل والحجز", "contact.title": "ابدأ بمحادثة",
    "contact.intro": "احجز استشارة مبدئية أو استفسر عن أي باقة. ستساعدك د. آية في اختيار البرنامج الأنسب لأهدافك.",
    "contact.wa": "احجز عبر واتساب", "contact.seePkgs": "عرض الباقات",
    "contact.igBtn": "تابعونا على إنستجرام",
    "contact.whatsapp": "واتساب", "contact.instagram": "إنستجرام",
    "contact.location": "الموقع", "contact.availability": "مواعيد الحجز",
    "contact.soon": "ستتم الإضافة قريبًا",
    "contact.waInactive": "سيتم تفعيل الحجز عبر واتساب بمجرد إضافة رقم العيادة.",
    "contact.mapLink": "افتح في الخرائط",
    "wa.consultation": "مرحبًا د. آية، أرغب في حجز استشارة غذائية مبدئية.",
    "wa.package": "مرحبًا د. آية، أرغب في الاستفسار عن باقة {name} ({duration}).",
    "footer.place": "التجمع الخامس، القاهرة الجديدة، مصر",
    "footer.navLabel": "روابط سريعة", "footer.explore": "تصفّح", "footer.contact": "التواصل",
    "footer.language": "اللغة", "footer.rights": "جميع الحقوق محفوظة.", "footer.top": "العودة للأعلى ↑",
    "print.title": "كتالوج برامج وخدمات التغذية",
    "currency": "ج.م"
  }
};


/* =====================================================================
   SITE LOGIC — no need to edit below this line
   ===================================================================== */
(function () {
  "use strict";

  const LANG_KEY = "drAyaLang";
  const VISIBLE_INCLUDES = 6;
  let lang = "en";
  let highlighted = null;           // package id highlighted in comparison
  const expanded = new Set();       // package cards showing all inclusions

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key, vars) => {
    let s = (TEXT[lang] && TEXT[lang][key]) || TEXT.en[key] || key;
    if (vars) Object.keys(vars).forEach(k => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  };
  const pick = (obj) => (obj && typeof obj === "object" ? (obj[lang] || obj.en || "") : (obj || ""));
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => {
    const num = Number(n).toLocaleString("en-US");
    return lang === "ar" ? num + " " + t("currency") : t("currency") + " " + num;
  };
  const waDigits = () => String(CONFIG.whatsapp || "").replace(/\D/g, "");
  const hasWhatsApp = () => waDigits().length >= 8;
  const waLink = (msg) => "https://wa.me/" + waDigits() + "?text=" + encodeURIComponent(msg);

  /* ---------- storage (works even if the browser blocks it) ---------- */
  function readLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q === "ar" || q === "en") return q;
    } catch (e) { /* ignore */ }
    try { const s = window.localStorage.getItem(LANG_KEY); if (s === "ar" || s === "en") return s; } catch (e) { /* ignore */ }
    return "en";
  }
  function saveLang() { try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ } }

  /* ---------- static text ---------- */
  function applyStaticText() {
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-attr]").forEach(el => {
      el.getAttribute("data-i18n-attr").split(";").forEach(pair => {
        const [attr, key] = pair.split(":").map(s => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    document.title = t("meta.title");
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    $$("[data-lang-toggle]").forEach(btn => {
      btn.setAttribute("aria-label", t("lang.switch"));
      $$(".lang-opt", btn).forEach(o => o.classList.toggle("is-active", o.dataset.l === lang));
    });
    const menuBtn = $(".menu-toggle");
    if (menuBtn) menuBtn.setAttribute("aria-label", menuBtn.getAttribute("aria-expanded") === "true" ? t("nav.menuClose") : t("nav.menuOpen"));
  }

  /* ---------- packages ---------- */
  function renderPackages() {
    const grid = $("#packages-grid");
    if (!grid) return;
    grid.innerHTML = PACKAGES.map((p, i) => {
      const items = pick(p.includes);
      const isOpen = expanded.has(p.id);
      const price = PRICES[p.id];
      const perMonth = p.months > 1 ? `<p class="pkg-permonth">${esc(t("pkg.perMonth", { p: money(Math.round(price / p.months)) }))}</p>` : "";
      const more = items.length > VISIBLE_INCLUDES
        ? `<button type="button" class="pkg-more" data-expand="${p.id}" aria-expanded="${isOpen}" aria-controls="inc-${p.id}">${esc(isOpen ? t("pkg.showLess") : t("pkg.showAll", { n: items.length }))}</button>`
        : "";
      return `
      <article class="pkg-card${p.featured ? " is-featured" : ""} reveal" id="pkg-${p.id}" aria-labelledby="pkg-${p.id}-name">
        <div class="pkg-top">
          <span class="pkg-index">0${i + 1}</span>
          ${p.badge ? `<span class="pkg-badge">${esc(pick(p.badge))}</span>` : ""}
        </div>
        <h3 class="pkg-name" id="pkg-${p.id}-name">${esc(pick(p.name))}</h3>
        <p class="pkg-desc">${esc(pick(p.desc))}</p>
        <div class="pkg-price">
          <p class="pkg-amount">${esc(money(price))}</p>
          <p class="pkg-duration">${esc(pick(p.duration))}</p>
          ${perMonth}
        </div>
        <p class="pkg-inc-title">${esc(t("pkg.includes"))}</p>
        <ul class="pkg-includes${isOpen ? " is-open" : ""}" id="inc-${p.id}">
          ${items.map((it, k) => `<li class="${k >= VISIBLE_INCLUDES ? "extra" : ""}">${esc(it)}</li>`).join("")}
        </ul>
        ${more}
        <a class="btn ${p.featured ? "btn-light" : "btn-dark"} pkg-cta wa-btn" data-wa="package" data-pkg="${p.id}" href="#contact">${esc(t("pkg.enquire"))}</a>
      </article>`;
    }).join("");
  }

  /* ---------- services ---------- */
  function renderServices() {
    const list = $("#services-grid");
    if (list) {
      list.innerHTML = SERVICES.map((s, i) => `
        <li class="svc reveal">
          <span class="svc-num">${String(i + 1).padStart(2, "0")}</span>
          <div><h3 class="svc-name">${esc(pick(s.name))}</h3><p class="svc-desc">${esc(pick(s.desc))}</p></div>
        </li>`).join("");
    }
    const c = $("#price-consultation"), f = $("#price-followup");
    if (c) c.textContent = money(PRICES.consultation);
    if (f) f.textContent = money(PRICES.followup);
  }

  /* ---------- comparison ---------- */
  function cellText(v) {
    if (v === true) return `<span class="mark yes" aria-hidden="true">✓</span><span class="sr-only">${esc(t("cmp.yes"))}</span>`;
    if (v === false) return `<span class="mark no" aria-hidden="true">—</span><span class="sr-only">${esc(t("cmp.no"))}</span>`;
    return esc(pick(v));
  }
  function renderCompare() {
    const chips = $("#compare-chips"), table = $("#compare-table");
    if (!chips || !table) return;
    chips.innerHTML =
      `<button type="button" class="chip" data-hl="" aria-pressed="${highlighted === null}">${esc(t("cmp.all"))}</button>` +
      PACKAGES.map(p => `<button type="button" class="chip" data-hl="${p.id}" aria-pressed="${highlighted === p.id}">${esc(pick(p.name))}</button>`).join("");

    const head = `<thead><tr><th scope="col" class="feat-col">${esc(t("cmp.feature"))}</th>` +
      PACKAGES.map(p => `<th scope="col" data-col="${p.id}" class="${p.featured ? "featured-col" : ""}">
        <span class="th-name">${esc(pick(p.name))}</span>
        ${p.badge ? `<span class="th-badge">${esc(pick(p.badge))}</span>` : ""}</th>`).join("") + `</tr></thead>`;
    const priceRow = `<tr class="price-row"><th scope="row">${esc(t("cmp.price"))}</th>` +
      PACKAGES.map(p => `<td data-col="${p.id}">${esc(money(PRICES[p.id]))}</td>`).join("") + `</tr>`;
    const rows = COMPARISON.map(r => {
      return `<tr><th scope="row">${esc(pick(r.label))}</th>` +
        r.values.map((v, i) => `<td data-col="${PACKAGES[i].id}">${cellText(v)}</td>`).join("") + `</tr>`;
    }).join("");
    table.innerHTML = `<caption class="sr-only">${esc(t("cmp.title"))}</caption>${head}<tbody>${priceRow}${rows}</tbody>`;
    applyHighlight();
  }
  function applyHighlight() {
    const table = $("#compare-table");
    if (!table) return;
    table.classList.toggle("has-highlight", !!highlighted);
    $$("[data-col]", table).forEach(c => c.classList.toggle("is-hl", c.dataset.col === highlighted));
    $$("#compare-chips .chip").forEach(ch => ch.setAttribute("aria-pressed", String((ch.dataset.hl || null) === highlighted)));
    if (highlighted) {
      const wrap = $("#compare-wrap"), th = $(`th[data-col="${highlighted}"]`, table);
      if (wrap && th && wrap.scrollWidth > wrap.clientWidth) {
        const feat = $(".feat-col", table);
        const offset = feat ? feat.offsetWidth : 0;
        const left = lang === "ar" ? -(table.offsetWidth - th.offsetLeft - th.offsetWidth - offset) : th.offsetLeft - offset;
        wrap.scrollTo({ left, behavior: "smooth" });
      }
    }
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    const list = $("#faq-list");
    if (!list) return;
    const open = new Set($$(".faq-item.is-open", list).map(el => el.dataset.i));
    list.innerHTML = FAQ.map((f, i) => {
      const isOpen = open.has(String(i));
      return `
      <div class="faq-item${isOpen ? " is-open" : ""} reveal" data-i="${i}">
        <h3 class="faq-q">
          <button type="button" id="faq-btn-${i}" aria-expanded="${isOpen}" aria-controls="faq-panel-${i}">
            <span>${esc(pick(f.q))}</span><span class="faq-icon" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="faq-a" id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}">
          <div class="faq-a-inner"><p>${esc(pick(f.a))}</p></div>
        </div>
      </div>`;
    }).join("");
  }

  /* ---------- about: photo, credentials, bio ---------- */
  function renderAbout() {
    const img = $("#dr-photo");
    if (img && CONFIG.photo && img.getAttribute("src") !== CONFIG.photo) {
      img.onerror = function () { this.onerror = null; this.src = "assets/dr-aya-placeholder.svg"; };
      img.src = CONFIG.photo;
    }
    const list = $("#credentials-list");
    if (list) {
      const creds = (CONFIG.credentials || []).filter(c => pick(c));
      list.innerHTML = creds.length
        ? creds.map(c => `<li>${esc(pick(c))}</li>`).join("")
        : [1, 2, 3].map(() => `<li class="placeholder">${esc(t("about.credPlaceholder"))}</li>`).join("");
    }
    const bio = $("#bio-extra");
    if (bio) { const b = pick(CONFIG.bio); bio.textContent = b; bio.hidden = !b; }
  }

  /* ---------- contact ---------- */
  function renderContact() {
    const soon = `<span class="soon">${esc(t("contact.soon"))}</span>`;
    const wa = waDigits(), ig = String(CONFIG.instagram || "").replace(/^@/, "").trim();
    const loc = pick(CONFIG.location), avail = pick(CONFIG.availability);
    const waHtml = hasWhatsApp() ? `<a href="${waLink(t("wa.consultation"))}" target="_blank" rel="noopener" dir="ltr">+${esc(wa)}</a>` : soon;
    const igHtml = ig ? `<a href="https://instagram.com/${encodeURIComponent(ig)}" target="_blank" rel="noopener" dir="ltr">@${esc(ig)}</a>` : soon;
    let locHtml = loc ? esc(loc) : soon;
    if (loc && CONFIG.mapUrl) locHtml += `<br><a href="${esc(CONFIG.mapUrl)}" target="_blank" rel="noopener">${esc(t("contact.mapLink"))}</a>`;
    const avHtml = avail ? esc(avail) : soon;
    const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
    set("#detail-whatsapp", waHtml); set("#detail-instagram", igHtml);
    set("#detail-location", locHtml); set("#detail-availability", avHtml);

    const fl = $("#footer-contact-list");
    if (fl) {
      fl.innerHTML = [
        `<li><span class="fc-label">${esc(t("contact.whatsapp"))}</span> ${waHtml}</li>`,
        `<li><span class="fc-label">${esc(t("contact.instagram"))}</span> ${igHtml}</li>`,
        `<li><span class="fc-label">${esc(t("contact.location"))}</span> ${loc ? esc(loc) : soon}</li>`
      ].join("");
    }
    updateWhatsAppButtons();
  }
  function updateWhatsAppButtons() {
    const active = hasWhatsApp();
    $$(".wa-btn").forEach(btn => {
      let msg = t("wa.consultation");
      if (btn.dataset.wa === "package") {
        const p = PACKAGES.find(x => x.id === btn.dataset.pkg);
        if (p) msg = t("wa.package", { name: pick(p.name), duration: pick(p.duration) });
      }
      if (active) {
        btn.href = waLink(msg);
        btn.target = "_blank"; btn.rel = "noopener";
        btn.classList.remove("is-inactive"); btn.removeAttribute("aria-describedby");
      } else {
        btn.href = "#contact";
        btn.removeAttribute("target");
        btn.classList.add("is-inactive"); btn.setAttribute("aria-describedby", "wa-status");
      }
    });
    const st = $("#wa-status");
    if (st) st.textContent = active ? "" : t("contact.waInactive");
    $$(".ig-btn").forEach(btn => {
      const ig = String(CONFIG.instagram || "").replace(/^@/, "").trim();
      if (ig) { btn.href = "https://www.instagram.com/" + ig + "/"; btn.target = "_blank"; btn.rel = "noopener"; }
    });
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3800);
  }

  /* ---------- reveal on scroll ---------- */
  let io = null;
  function observeReveals() {
    const els = $$(".reveal:not(.is-visible)");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(el => el.classList.add("is-visible")); return; }
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    els.forEach(el => io.observe(el));
  }

  /* ---------- language ---------- */
  function setLang(next, opts) {
    lang = next === "ar" ? "ar" : "en";
    const root = document.documentElement;
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    applyStaticText();
    const tst = $("#toast"); if (tst) { tst.classList.remove("show"); tst.textContent = ""; }
    renderAbout(); renderPackages(); renderServices(); renderCompare(); renderFaq(); renderContact();
    // dynamically rendered elements appear instantly after a language switch
    if (opts && opts.instant) $$(".reveal").forEach(el => el.classList.add("is-visible"));
    observeReveals();
    saveLang();
  }

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    const btn = $(".menu-toggle"), nav = $("#main-nav");
    if (!btn || !nav) return;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  /* ---------- active nav link ---------- */
  function trackSections() {
    if (!("IntersectionObserver" in window)) return;
    const links = $$(".main-nav a");
    const map = {};
    links.forEach(a => { map[a.getAttribute("href").slice(1)] = a; });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(a => { a.classList.remove("is-current"); a.removeAttribute("aria-current"); });
          const a = map[e.target.id];
          if (a) { a.classList.add("is-current"); a.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(id => { const s = document.getElementById(id); if (s) obs.observe(s); });
  }

  /* ---------- events ---------- */
  function bind() {
    document.addEventListener("click", e => {
      const langBtn = e.target.closest("[data-lang-toggle]");
      if (langBtn) { setLang(lang === "en" ? "ar" : "en", { instant: true }); return; }

      const exp = e.target.closest("[data-expand]");
      if (exp) {
        const id = exp.dataset.expand;
        expanded.has(id) ? expanded.delete(id) : expanded.add(id);
        const ul = $("#inc-" + id), open = expanded.has(id);
        if (ul) ul.classList.toggle("is-open", open);
        exp.setAttribute("aria-expanded", String(open));
        const n = pick(PACKAGES.find(p => p.id === id).includes).length;
        exp.textContent = open ? t("pkg.showLess") : t("pkg.showAll", { n });
        return;
      }

      const chip = e.target.closest("[data-hl]");
      if (chip) { highlighted = chip.dataset.hl || null; applyHighlight(); return; }

      const faqBtn = e.target.closest(".faq-q button");
      if (faqBtn) {
        const item = faqBtn.closest(".faq-item");
        const open = !item.classList.contains("is-open");
        item.classList.toggle("is-open", open);
        faqBtn.setAttribute("aria-expanded", String(open));
        return;
      }

      const wa = e.target.closest(".wa-btn.is-inactive");
      if (wa) {
        e.preventDefault();
        toast(t("contact.waInactive"));
        const c = document.getElementById("contact");
        if (c && wa.closest("#contact") === null) c.scrollIntoView({ behavior: "smooth" });
        return;
      }

      if (e.target.closest("[data-print]")) {
        document.body.classList.add("printing-catalog");
        expandAllForPrint(true);
        window.print();
        return;
      }

      if (e.target.closest(".menu-toggle")) {
        setMenu($(".menu-toggle").getAttribute("aria-expanded") !== "true");
        return;
      }
      if (e.target.closest(".main-nav a")) setMenu(false);
    });


    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); $(".menu-toggle").focus(); }
    });

    window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });

    const header = $("#site-header");
    const onScroll = () => { if (header) header.classList.toggle("is-scrolled", window.scrollY > 12); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    window.addEventListener("beforeprint", () => expandAllForPrint(true));
    window.addEventListener("afterprint", () => { document.body.classList.remove("printing-catalog"); expandAllForPrint(false); });
  }
  function expandAllForPrint(on) {
    $$(".pkg-includes").forEach(ul => ul.classList.toggle("print-open", on));
    $$(".reveal").forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- start ---------- */
  function init() {
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
    bind();
    setLang(readLang());
    trackSections();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

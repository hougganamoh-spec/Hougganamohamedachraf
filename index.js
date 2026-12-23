/*
 * ==========================================================
 * ACHRAF PORTFOLIO — JAVASCRIPT
 * File: index.js
 * Purpose: Language switching, mobile menu and footer year
 * ==========================================================
 */

/* 1. Website translations (English, French and Arabic) */
const translations = {
  en: {
    navAbout:"About",
    navFocus:"Focus",
    navJourney:"Journey",
    navVision:"Vision",
    contact:"Let's connect",
    heroEyebrow:"COMPUTER SCIENCE STUDENT · ORAN, ALGERIA",
    heroKicker:"Curious mind. Builder in progress.",
    heroTitle:"I’m <span class='gradient-text'>Achraf.</span><br>Turning curiosity<br>into <span class='gradient-text'>technology.</span>",
    heroDescription:"A first-year Computer Science student passionate about software, web technologies and the systems that power our digital world. Learning by building — one project at a time.",
    discover:"Discover my journey",
    metaStudent:"Computer Science",
    metaLanguages:"Portfolio languages",
    metaLearning:"Curiosity to learn",
    scroll:"SCROLL TO EXPLORE",
    aboutIndex:"THE PERSON",
    aboutTitle:"A little about <span class='gradient-text'>me.</span>",
    aboutLead:"Technology is more than a subject I study — it is a world I want to understand, contribute to, and help make better.",
    aboutCardTitle:"Learning with purpose",
    aboutText:"I’m a first-year Computer Science student studying in Oran, Algeria. I believe in continuous learning, practical experimentation and turning concepts into useful projects. My path is still unfolding, and I’m focused on building strong foundations before specialising.",
    aboutCardFoot:"STUDENT · EXPLORER · BUILDER",
    factStudy:"Academic path",
    factStudyText:"Computer Science · Year 1",
    factBased:"Based in",
    factBasedText:"Saïda, Algeria",
    factMindset:"Mindset",
    factMindsetText:"Learn · Build · Improve · Share",
    factInterests:"Main interests",
    factInterestsText:"Software · Web · Cybersecurity",
    focusIndex:"AREAS OF INTEREST",
    focusTitle:"Where curiosity <span class='gradient-text'>leads.</span>",
    focusLead:"A growing roadmap of fields I’m exploring. These are learning interests and future goals — not a claim of professional mastery.",
    webText:"Creating useful digital experiences, from clean interfaces to full-stack applications and connected systems.",
    exploring:"MY CURRENT PATH ↗",
    mobileTitle:"Mobile App<br>Development",
    mobileText:"An ambition to build practical mobile experiences for Android and iOS, connected to reliable services and APIs.",
    futurePath:"FUTURE LEARNING PATH ↗",
    cyberTitle:"Cybersecurity",
    cyberText:"A long-term goal focused on the defensive side: understanding risks and protecting systems, networks, applications and information.",
    longTerm:"LONG-TERM SPECIALISATION ↗",
    journeyIndex:"BEYOND THE SCREEN",
    journeyTitle:"Learn it. Build it. <span class='gradient-text'>Share it.</span>",
    journeyLead:"I want my learning journey to create value for other people, especially young Arabic-speaking learners.",
    plannedProject:"PLANNED PROJECT",
    youtubeTitle:"A new chapter on YouTube",
    youtubeText:"I’m planning a return to content creation in summer 2027 with a more focused educational technology identity: programming tutorials, web development, Python, mobile apps, cybersecurity fundamentals, real-world projects and guidance for beginners.",
    longTermVision:"LONG-TERM VISION",
    platformTitle:"An independent learning platform",
    platformText:"The ambition is to grow beyond videos and create a structured learning space with courses, written lessons, quizzes, practical challenges, downloadable resources, learning progress, a community and creator tools.",
    visionIndex:"THE BIGGER PICTURE",
    visionTitle:"Building a place where<br><span class='gradient-text'>knowledge moves forward.</span>",
    visionText:"My long-term vision is to help build an Algerian technology education ecosystem with an Arabic-first spirit and a global outlook — connecting content, structured learning and hands-on practice. The goal is not simply to teach code, but to help people gain skills, create projects and take their next step in technology.",
    pillarLearn:"Accessible learning",
    pillarPractice:"Practical projects",
    pillarCommunity:"Stronger community",
    connectIndex:"LET'S CONNECT",
    connectTitle:"Good things start<br>with a <span class='gradient-text'>conversation.</span>",
    connectText:"Interested in technology, learning or building something meaningful? Find me on social media.",
    footerText:"Designed around curiosity. Built for what’s next.",
    backTop:"BACK TO TOP ↑",
    rights:"All rights reserved."
  },

  fr: {
    navAbout:"À propos",
    navFocus:"Domaines",
    navJourney:"Parcours",
    navVision:"Vision",
    contact:"Me contacter",
    heroEyebrow:"ÉTUDIANT EN INFORMATIQUE · ORAN, ALGÉRIE",
    heroKicker:"Esprit curieux. Constructeur en devenir.",
    heroTitle:"Je suis <span class='gradient-text'>Achraf.</span><br>Transformer la curiosité<br>en <span class='gradient-text'>technologie.</span>",
    heroDescription:"Étudiant en première année d’informatique, passionné par les logiciels, les technologies web et les systèmes qui font fonctionner notre monde numérique. J’apprends en construisant, projet après projet.",
    discover:"Découvrir mon parcours",
    metaStudent:"Informatique",
    metaLanguages:"Langues du portfolio",
    metaLearning:"Envie d'apprendre",
    scroll:"FAITES DÉFILER",
    aboutIndex:"LA PERSONNE",
    aboutTitle:"Quelques mots sur <span class='gradient-text'>moi.</span>",
    aboutLead:"La technologie est plus qu’une matière que j’étudie : c’est un univers que je veux comprendre, enrichir et contribuer à améliorer.",
    aboutCardTitle:"Apprendre avec un objectif",
    aboutText:"Je suis étudiant en première année d’informatique à Oran, en Algérie. Je crois à l’apprentissage continu, à l’expérimentation pratique et à la transformation des idées en projets utiles. Mon parcours se construit progressivement et je me concentre sur des bases solides avant de me spécialiser.",
    aboutCardFoot:"ÉTUDIANT · EXPLORATEUR · CRÉATEUR",
    factStudy:"Parcours académique",
    factStudyText:"Informatique · 1re année",
    factBased:"Localisation",
    factBasedText:"Saïda, Algérie",
    factMindset:"État d’esprit",
    factMindsetText:"Apprendre · Créer · Progresser · Partager",
    factInterests:"Centres d’intérêt",
    factInterestsText:"Logiciel · Web · Cybersécurité",
    focusIndex:"DOMAINES D’INTÉRÊT",
    focusTitle:"Là où mène la <span class='gradient-text'>curiosité.</span>",
    focusLead:"Une feuille de route évolutive des domaines que j’explore. Il s’agit d’intérêts d’apprentissage et d’objectifs futurs, pas d’une revendication d’expertise professionnelle.",
    webText:"Créer des expériences numériques utiles, des interfaces soignées aux applications full-stack et aux systèmes connectés.",
    exploring:"MON PARCOURS ACTUEL ↗",
    mobileTitle:"Développement<br>mobile",
    mobileText:"L’ambition de créer des expériences mobiles pratiques pour Android et iOS, connectées à des services fiables et à des API.",
    futurePath:"PARCOURS D’APPRENTISSAGE FUTUR ↗",
    cyberTitle:"Cybersécurité",
    cyberText:"Un objectif à long terme axé sur la défense : comprendre les risques et protéger les systèmes, les réseaux, les applications et les informations.",
    longTerm:"SPÉCIALISATION À LONG TERME ↗",
    journeyIndex:"AU-DELÀ DE L’ÉCRAN",
    journeyTitle:"Apprendre. Créer. <span class='gradient-text'>Partager.</span>",
    journeyLead:"Je souhaite que mon parcours d’apprentissage apporte de la valeur aux autres, en particulier aux jeunes apprenants arabophones.",
    plannedProject:"PROJET ENVISAGÉ",
    youtubeTitle:"Un nouveau chapitre sur YouTube",
    youtubeText:"Je prévois de reprendre la création de contenu à l’été 2027 avec une identité éducative technologique plus claire : tutoriels de programmation, développement web, Python, applications mobiles, bases de la cybersécurité, projets concrets et conseils pour débutants.",
    longTermVision:"VISION À LONG TERME",
    platformTitle:"Une plateforme d’apprentissage indépendante",
    platformText:"L’ambition est d’aller au-delà des vidéos et de créer un espace d’apprentissage structuré avec des cours, des leçons écrites, des quiz, des défis pratiques, des ressources téléchargeables, un suivi de progression, une communauté et des outils de gestion.",
    visionIndex:"UNE VISION PLUS LARGE",
    visionTitle:"Créer un espace où<br><span class='gradient-text'>le savoir progresse.</span>",
    visionText:"Ma vision à long terme est de contribuer à un écosystème algérien d’éducation technologique, tourné vers l’arabe et ouvert sur le monde, qui relie création de contenu, apprentissage structuré et pratique. Le but n’est pas seulement d’enseigner le code, mais d’aider chacun à acquérir des compétences, réaliser des projets et avancer dans la technologie.",
    pillarLearn:"Apprentissage accessible",
    pillarPractice:"Projets pratiques",
    pillarCommunity:"Communauté engagée",
    connectIndex:"RESTONS EN CONTACT",
    connectTitle:"Les belles idées commencent<br>par une <span class='gradient-text'>conversation.</span>",
    connectText:"La technologie, l’apprentissage ou l’envie de construire quelque chose d’utile vous intéressent ? Retrouvez-moi sur les réseaux.",
    footerText:"Guidé par la curiosité. Tourné vers demain.",
    backTop:"RETOUR EN HAUT ↑",
    rights:"Tous droits réservés."
  },

  ar: {
    navAbout:"من أنا",
    navFocus:"اهتماماتي",
    navJourney:"مسيرتي",
    navVision:"رؤيتي",
    contact:"تواصل معي",
    heroEyebrow:"طالب إعلام آلي · وهران، الجزائر",
    heroKicker:"فضول مستمر، وبناء خطوة بخطوة.",
    heroTitle:"أنا <span class='gradient-text'>أشرف.</span><br>أحوّل الفضول<br>إلى <span class='gradient-text'>تكنولوجيا.</span>",
    heroDescription:"طالب سنة أولى إعلام آلي، مهتم بتطوير البرمجيات وتقنيات الويب والأنظمة التي تشغّل عالمنا الرقمي. أتعلم من خلال التطبيق وبناء المشاريع، خطوة بعد خطوة.",
    discover:"اكتشف مسيرتي",
    metaStudent:"الإعلام الآلي",
    metaLanguages:"لغات الموقع",
    metaLearning:"شغف التعلّم",
    scroll:"مرّر لاكتشاف المزيد",
    aboutIndex:"نبذة شخصية",
    aboutTitle:"قليل من <span class='gradient-text'>التعريف بي.</span>",
    aboutLead:"التكنولوجيا ليست مجرد تخصص أدرسه، بل عالم أطمح إلى فهمه والمساهمة فيه والعمل على تطويره نحو الأفضل.",
    aboutCardTitle:"تعلّم بهدف واضح",
    aboutText:"أنا طالب سنة أولى إعلام آلي أدرس في وهران، الجزائر. أؤمن بالتعلم المستمر والتجربة العملية وتحويل الأفكار إلى مشاريع مفيدة. ما زالت مسيرتي في بدايتها، لذلك أركز على بناء أساس قوي قبل التخصص.",
    aboutCardFoot:"طالب · مستكشف · صانع",
    factStudy:"المسار الأكاديمي",
    factStudyText:"إعلام آلي · السنة الأولى",
    factBased:"مكان الإقامة",
    factBasedText:"سعيدة، الجزائر",
    factMindset:"منهجيتي",
    factMindsetText:"تعلّم · طبّق · طوّر · شارك",
    factInterests:"أهم الاهتمامات",
    factInterestsText:"البرمجيات · الويب · الأمن السيبراني",
    focusIndex:"مجالات الاهتمام",
    focusTitle:"إلى أين يقودني <span class='gradient-text'>الفضول؟</span>",
    focusLead:"هذه خريطة للمجالات التي أستكشفها وأطمح إلى التعمق فيها مستقبلاً. هي اهتمامات ومسارات تعلّم وليست ادعاءً بالاحتراف أو إتقان جميع التقنيات.",
    webText:"بناء تجارب رقمية مفيدة، انطلاقاً من واجهات واضحة وصولاً إلى تطبيقات متكاملة وأنظمة مترابطة.",
    exploring:"مساري الحالي ↗",
    mobileTitle:"تطوير تطبيقات<br>الهواتف",
    mobileText:"أطمح إلى بناء تطبيقات عملية لنظامي Android وiOS وربطها بخدمات موثوقة وواجهات API.",
    futurePath:"مسار تعلّم مستقبلي ↗",
    cyberTitle:"الأمن السيبراني",
    cyberText:"هدف مستقبلي يركز على الجانب الدفاعي: فهم المخاطر وحماية الأنظمة والشبكات والتطبيقات والمعلومات.",
    longTerm:"تخصص مستقبلي طويل المدى ↗",
    journeyIndex:"ما وراء الشاشة",
    journeyTitle:"تعلّم. طبّق. <span class='gradient-text'>شارك المعرفة.</span>",
    journeyLead:"أطمح إلى أن تتحول رحلة تعلمي إلى قيمة يستفيد منها الآخرون، خصوصاً الشباب والناطقين باللغة العربية.",
    plannedProject:"مشروع مخطط له",
    youtubeTitle:"فصل جديد على يوتيوب",
    youtubeText:"أخطط للعودة إلى صناعة المحتوى خلال صيف 2027 بهوية تعليمية تقنية أكثر تنظيماً، تشمل دروس البرمجة وتطوير الويب وPython وتطبيقات الهواتف وأساسيات الأمن السيبراني والمشاريع الواقعية وتوجيه المبتدئين.",
    longTermVision:"رؤية طويلة المدى",
    platformTitle:"منصة تعليمية مستقلة",
    platformText:"أطمح إلى تجاوز الفيديوهات نحو فضاء تعليمي منظم يضم دورات ودروساً مكتوبة واختبارات وتحديات تطبيقية وموارد قابلة للتحميل وتتبع التقدم ومجتمعاً تقنياً وأدوات لإدارة المحتوى.",
    visionIndex:"الصورة الأكبر",
    visionTitle:"نبني مساحة تجعل<br><span class='gradient-text'>المعرفة تتقدّم.</span>",
    visionText:"رؤيتي المستقبلية هي المساهمة في بناء منظومة تعليم تقني جزائرية بروح عربية وانفتاح عالمي، تجمع بين صناعة المحتوى والتعلم المنظم والتطبيق العملي. الهدف ليس تعليم البرمجة فقط، بل مساعدة الشباب على اكتساب مهارات حقيقية وإنجاز مشاريعهم واتخاذ خطواتهم القادمة في عالم التكنولوجيا.",
    pillarLearn:"تعلم متاح للجميع",
    pillarPractice:"مشاريع تطبيقية",
    pillarCommunity:"مجتمع تقني أقوى",
    connectIndex:"لنتواصل",
    connectTitle:"الأفكار الجميلة تبدأ<br>بـ <span class='gradient-text'>محادثة.</span>",
    connectText:"إذا كنت مهتماً بالتكنولوجيا أو التعلم أو بناء مشاريع مفيدة، يمكنك التواصل معي عبر حساباتي.",
    footerText:"الفضول يقود الرحلة، والمستقبل هو الوجهة.",
    backTop:"العودة إلى الأعلى ↑",
    rights:"جميع الحقوق محفوظة."
  }
};


/* 2. Select the main interface elements */

const languageSelect = document.querySelector("#languageSelect");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");


/* 3. Change the website language and text direction */

function setLanguage(lang) {
    // Use English as a safe fallback if an unknown language is selected.
    const dict = translations[lang] || translations.en;

    // Update the page language and direction (Arabic is right-to-left).
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Update elements that contain plain text.
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;

        if (dict[key] !== undefined) {
            element.textContent = dict[key];
        }
    });

    // Update selected headings that intentionally contain small HTML spans.
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        const key = element.dataset.i18nHtml;

        if (dict[key] !== undefined) {
            element.innerHTML = dict[key];
        }
    });

    // Change the browser tab title to match the selected language.
    document.title =
        lang === "ar"
            ? "أشرف — الموقع الشخصي"
            : lang === "fr"
                ? "Achraf — Portfolio personnel"
                : "Achraf — Developer Portfolio";

    // Keep the language selector synchronized with the current language.
    languageSelect.value = lang;

    // Remember the language when browser storage is available.
    try {
        localStorage.setItem("achraf-portfolio-language", lang);
    } catch (error) {
        // The website still works if localStorage is unavailable.
    }
}


/* 4. Restore the visitor's last selected language */

let savedLanguage = "en";

try {
    savedLanguage =
        localStorage.getItem("achraf-portfolio-language") || "en";
} catch (error) {
    // English will be used if browser storage is unavailable.
}


/* 5. Listen for language selection changes */

languageSelect.addEventListener("change", (event) => {
    setLanguage(event.target.value);
});

// Apply the saved language when the page first loads.
setLanguage(savedLanguage);


/* 6. Open and close the mobile navigation menu */

menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
});


/* 7. Close the mobile menu after choosing a section */

nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* 8. Display the current year in the footer */

document.querySelector("#year").textContent = new Date().getFullYear();

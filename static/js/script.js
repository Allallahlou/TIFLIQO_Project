"use strict";

/* =========================================================
   TIFLIQO MAIN SCRIPT
   - نظام اللغات (ar / fr / en / de)
   - الثلج (snow canvas)
   - المؤشر الأزرق
   - قائمة الموبايل
   - نموذج التواصل → API
========================================================= */

/* ---------- 1. LANGUAGE SYSTEM ---------- */

document.addEventListener("DOMContentLoaded", function () {

  const translations = {

    ar: {
      home: "الرئيسية",
      services: "خدماتنا",
      process: "طريقة العمل",
      about: "من نحن",
      admin: "Admin",

      hero_title_html: 'نحوّل أفكارك إلى<br><span>تصاميم وحلول احترافية</span>',
      btn_order: "اطلب خدمتك الآن ←",
      btn_discover: "اكتشف خدماتنا",
      feat1: "✓ جودة في العمل",
      feat2: "✓ أثمنة واضحة",
      feat3: "✓ تواصل مباشر",

      stat1_num: "04", stat1: "مجالات رئيسية",
      stat2_num: "13", stat2: "خدمة متكاملة",
      stat3_num: "100%", stat3: "اهتمام بالتفاصيل",
      stat4_num: "MA", stat4: "المغرب",

      kicker: "✦ TIFLIQO DIGITAL STUDIO",
      heading: 'خدمات رقمية <span>بلمسة احترافية</span>',
      subheading: "من الفكرة حتى التنفيذ، كنقدمو ليك حلول رقمية وتصميمية ومكتبية بجودة واهتمام بالتفاصيل، من تيفلت إلى جميع أنحاء المغرب.",

      filter_all: "جميع الخدمات (12)",
      filter_digital: "المواقع والمتاجر",
      filter_design: "التصميم",
      filter_office: "الخدمات المكتبية",
      filter_academic: "الخدمات الأكاديمية",

      svc1_title: "إنشاء موقع إلكتروني",
      svc1_desc: "إنشاء مواقع إلكترونية عصرية وسريعة ومتجاوبة مع الهاتف والحاسوب.",
      svc2_title: "بطاقات زيارة",
      svc2_desc: "تصميم بطاقات زيارة أنيقة واحترافية تعكس هوية نشاطك التجاري.",
      svc3_title: "كتابة الوثائق",
      svc3_desc: "كتابة النصوص والوثائق، تنسيقها وترتيبها بطريقة واضحة واحترافية.",
      svc4_title: "كتالوجات وبروشورات",
      svc4_desc: "تصميم كتالوجات وبروشورات منظمة لعرض منتجاتك وخدماتك بشكل جذاب.",
      svc5_title: "تعبئة الاستمارات",
      svc5_desc: "المساعدة في تعبئة الاستمارات والطلبات وترتيب المعلومات بدقة.",
      svc6_title: "ملفات Word و Excel",
      svc6_desc: "إعداد وتنسيق ملفات Word وجداول Excel لتنظيم أعمالك ومعلوماتك.",
      svc7_title: "تقارير التدريب",
      svc7_desc: "تنسيق وإعداد تقارير التدريب مع تنظيم الفقرات والعناوين والجداول.",
      svc8_title: "عروض PowerPoint",
      svc8_desc: "إنشاء عروض تقديمية جذابة ومنظمة للدراسة والاجتماعات والعمل.",
      svc9_title: "مواقع تعريفية",
      svc9_desc: "موقع تعريفي لنشاطك التجاري لعرض الخدمات والمعلومات وطرق التواصل.",
      svc10_title: "متجر إلكتروني",
      svc10_desc: "إنشاء متجر إلكتروني لعرض المنتجات وتسهيل استقبال طلبات الزبائن.",
      svc11_title: "بورتفوليو احترافي",
      svc11_desc: "تصميم Portfolio احترافي لعرض أعمالك ومهاراتك ومشاريعك بطريقة مميزة.",
      svc12_title: "تصميم غرافيكي",
      svc12_desc: "تصاميم بصرية إبداعية لمنشوراتك ومحتواك الرقمي وهويتك التجارية.",
      order_cta: 'اطلب الخدمة <span>↗</span>',

      cta_title: "عندك مشروع أو فكرة؟",
      cta_desc: "تواصل معنا، وخلينا نعاونوك تحول الفكرة ديالك إلى نتيجة احترافية.",
      cta_btn: "تواصل معنا الآن ←",

      process_kicker: "✦ كيفاش كنخدمو",
      process_title: "طريقة العمل",
      process_sub: "خطوات بسيطة وواضحة من الطلب حتى التسليم.",
      step1_title: "أرسل طلبك",
      step1_desc: "عمّر استمارة الطلب أو تواصل معنا مباشرة.",
      step2_title: "نناقش التفاصيل",
      step2_desc: "نتحدث على الخدمة، الميزانية والمدة.",
      step3_title: "نصمم وننجز",
      step3_desc: "نبدا الخدمة باهتمام بالتفاصيل والجودة.",
      step4_title: "مراجعة وتعديلات",
      step4_desc: "نعرض عليك النتيجة ونعدّل حتى ترتاح.",
      step5_title: "تسليم نهائي",
      step5_desc: "توصل بالنتيجة النهائية بالجودة المتفق عليها.",

      about_kicker: "✦ TIFLIQO",
      about_title: "من نحن",
      about_p1: "TIFLIQO Digital Studio هو ستوديو رقمي صايب فـ تيفلت، كنقدمو خدمات التصميم، الخدمات المكتبية، والحلول الرقمية للزبناء ديالنا فجميع أنحاء المغرب.",
      about_p2: "كنآمنو بلي كل فكرة كتستاهل تنفذ بجودة عالية، لهذا كنركزو على التفاصيل، التواصل الواضح، والتسليم فالوقت المحدد.",
      about_btn: "تواصل معنا",

      footer_line1: "من تيفلت إلى جميع أنحاء المغرب",
      footer_rights: "جميع الحقوق محفوظة"
    },

    fr: {
      home: "Accueil",
      services: "Nos services",
      process: "Notre méthode",
      about: "À propos",
      admin: "Admin",

      hero_title_html: 'Nous transformons vos idées en<br><span>designs et solutions professionnels</span>',
      btn_order: "Commander maintenant ←",
      btn_discover: "Découvrir nos services",
      feat1: "✓ Qualité de travail",
      feat2: "✓ Prix clairs",
      feat3: "✓ Contact direct",

      stat1_num: "04", stat1: "Domaines clés",
      stat2_num: "13", stat2: "Services complets",
      stat3_num: "100%", stat3: "Souci du détail",
      stat4_num: "MA", stat4: "Maroc",

      kicker: "✦ TIFLIQO DIGITAL STUDIO",
      heading: 'Des services numériques <span>avec une touche professionnelle</span>',
      subheading: "De l'idée à la réalisation, nous offrons des solutions numériques, de design et bureautiques avec qualité et souci du détail, de Tiflet vers tout le Maroc.",

      filter_all: "Tous les services (12)",
      filter_digital: "Sites & Boutiques",
      filter_design: "Design",
      filter_office: "Services bureautiques",
      filter_academic: "Services académiques",

      svc1_title: "Création de site web",
      svc1_desc: "Création de sites web modernes, rapides et adaptés au mobile et à l'ordinateur.",
      svc2_title: "Cartes de visite",
      svc2_desc: "Conception de cartes de visite élégantes qui reflètent l'identité de votre activité.",
      svc3_title: "Saisie de documents",
      svc3_desc: "Saisie, mise en forme et organisation claire et professionnelle de vos textes.",
      svc4_title: "Catalogues et brochures",
      svc4_desc: "Conception de catalogues et brochures pour présenter vos produits de façon attractive.",
      svc5_title: "Remplissage de formulaires",
      svc5_desc: "Aide au remplissage des formulaires et demandes avec organisation précise des informations.",
      svc6_title: "Documents Word et Excel",
      svc6_desc: "Préparation et mise en forme de fichiers Word et tableaux Excel pour organiser vos activités.",
      svc7_title: "Rapports de stage",
      svc7_desc: "Mise en forme de rapports de stage avec organisation des paragraphes, titres et tableaux.",
      svc8_title: "Présentations PowerPoint",
      svc8_desc: "Création de présentations attractives et organisées pour études, réunions et travail.",
      svc9_title: "Sites vitrines",
      svc9_desc: "Site de présentation pour votre activité : services, informations et coordonnées.",
      svc10_title: "Boutique en ligne",
      svc10_desc: "Création d'une boutique en ligne pour présenter vos produits et recevoir les commandes.",
      svc11_title: "Portfolios professionnels",
      svc11_desc: "Portfolio professionnel pour mettre en valeur vos travaux, compétences et projets.",
      svc12_title: "Design graphique",
      svc12_desc: "Visuels créatifs pour vos publications, contenus digitaux et identité visuelle.",
      order_cta: 'Commander <span>↗</span>',

      cta_title: "Vous avez un projet ou une idée ?",
      cta_desc: "Contactez-nous, et laissez-nous transformer votre idée en un résultat professionnel.",
      cta_btn: "Nous contacter ←",

      process_kicker: "✦ COMMENT ON TRAVAILLE",
      process_title: "Notre méthode",
      process_sub: "Des étapes simples et claires, de la commande à la livraison.",
      step1_title: "Envoyez votre demande",
      step1_desc: "Remplissez le formulaire ou contactez-nous directement.",
      step2_title: "On discute des détails",
      step2_desc: "Service, budget et délai : tout est clarifié ensemble.",
      step3_title: "Conception & réalisation",
      step3_desc: "Nous réalisons votre projet avec qualité et souci du détail.",
      step4_title: "Révision & ajustements",
      step4_desc: "Nous vous présentons le résultat et ajustons jusqu'à satisfaction.",
      step5_title: "Livraison finale",
      step5_desc: "Recevez le résultat final avec la qualité convenue.",

      about_kicker: "✦ TIFLIQO",
      about_title: "À propos",
      about_p1: "TIFLIQO Digital Studio est un studio numérique basé à Tiflet, offrant des services de design, bureautiques et solutions digitales partout au Maroc.",
      about_p2: "Nous croyons que chaque idée mérite une réalisation de qualité : détails, communication claire et livraison à temps sont nos priorités.",
      about_btn: "Contactez-nous",

      footer_line1: "De Tiflet vers tout le Maroc",
      footer_rights: "Tous droits réservés"
    },

    en: {
      home: "Home",
      services: "Our Services",
      process: "How We Work",
      about: "About Us",
      admin: "Admin",

      hero_title_html: 'We turn your ideas into<br><span>professional designs & solutions</span>',
      btn_order: "Order now ←",
      btn_discover: "Explore our services",
      feat1: "✓ Quality work",
      feat2: "✓ Clear pricing",
      feat3: "✓ Direct contact",

      stat1_num: "04", stat1: "Core fields",
      stat2_num: "13", stat2: "Full services",
      stat3_num: "100%", stat3: "Attention to detail",
      stat4_num: "MA", stat4: "Morocco",

      kicker: "✦ TIFLIQO DIGITAL STUDIO",
      heading: 'Digital services <span>with a professional touch</span>',
      subheading: "From idea to delivery, we offer digital, design and office solutions with quality and attention to detail — from Tiflet to all over Morocco.",

      filter_all: "All services (12)",
      filter_digital: "Websites & Shops",
      filter_design: "Design",
      filter_office: "Office services",
      filter_academic: "Academic services",

      svc1_title: "Website creation",
      svc1_desc: "Modern, fast, responsive websites for mobile and desktop.",
      svc2_title: "Business cards",
      svc2_desc: "Elegant, professional business cards that reflect your brand.",
      svc3_title: "Document typing",
      svc3_desc: "Typing, formatting and organizing your texts professionally.",
      svc4_title: "Catalogues & brochures",
      svc4_desc: "Well-designed catalogues and brochures to showcase your products.",
      svc5_title: "Form filling",
      svc5_desc: "Help filling out forms and applications with accurate information.",
      svc6_title: "Word & Excel files",
      svc6_desc: "Preparing and formatting Word files and Excel sheets for your business.",
      svc7_title: "Internship reports",
      svc7_desc: "Formatting internship reports with organized paragraphs, headings and tables.",
      svc8_title: "PowerPoint presentations",
      svc8_desc: "Attractive, well-organized presentations for study, meetings and work.",
      svc9_title: "Showcase websites",
      svc9_desc: "A business website presenting your services, info and contact details.",
      svc10_title: "Online shop",
      svc10_desc: "An online store to display products and receive customer orders.",
      svc11_title: "Professional portfolios",
      svc11_desc: "A professional portfolio to showcase your work, skills and projects.",
      svc12_title: "Graphic design",
      svc12_desc: "Creative visuals for your posts, digital content and brand identity.",
      order_cta: 'Order <span>↗</span>',

      cta_title: "Have a project or an idea?",
      cta_desc: "Get in touch and let us turn your idea into a professional result.",
      cta_btn: "Contact us ←",

      process_kicker: "✦ HOW WE WORK",
      process_title: "How We Work",
      process_sub: "Simple, clear steps from order to delivery.",
      step1_title: "Send your request",
      step1_desc: "Fill the order form or contact us directly.",
      step2_title: "We discuss details",
      step2_desc: "Service, budget and timeline — all clarified together.",
      step3_title: "Design & execution",
      step3_desc: "We deliver your project with quality and attention to detail.",
      step4_title: "Review & adjustments",
      step4_desc: "We show you the result and adjust until you're happy.",
      step5_title: "Final delivery",
      step5_desc: "Receive the final result with the agreed quality.",

      about_kicker: "✦ TIFLIQO",
      about_title: "About Us",
      about_p1: "TIFLIQO Digital Studio is a digital studio based in Tiflet, offering design, office and digital solutions to clients all over Morocco.",
      about_p2: "We believe every idea deserves high-quality execution — details, clear communication and on-time delivery are our priorities.",
      about_btn: "Contact us",

      footer_line1: "From Tiflet to all over Morocco",
      footer_rights: "All rights reserved"
    },

    de: {
      home: "Startseite",
      services: "Dienstleistungen",
      process: "Arbeitsweise",
      about: "Über uns",
      admin: "Admin",

      hero_title_html: 'Wir verwandeln Ihre Ideen in<br><span>professionelle Designs & Lösungen</span>',
      btn_order: "Jetzt bestellen ←",
      btn_discover: "Leistungen entdecken",
      feat1: "✓ Qualitätsarbeit",
      feat2: "✓ Klare Preise",
      feat3: "✓ Direkter Kontakt",

      stat1_num: "04", stat1: "Kernbereiche",
      stat2_num: "13", stat2: "Komplette Dienste",
      stat3_num: "100%", stat3: "Liebe zum Detail",
      stat4_num: "MA", stat4: "Marokko",

      kicker: "✦ TIFLIQO DIGITAL STUDIO",
      heading: 'Digitale Dienste <span>mit professionellem Anspruch</span>',
      subheading: "Von der Idee bis zur Umsetzung bieten wir digitale, Design- und Bürolösungen mit Qualität und Liebe zum Detail – von Tiflet in ganz Marokko.",

      filter_all: "Alle Dienste (12)",
      filter_digital: "Websites & Shops",
      filter_design: "Design",
      filter_office: "Bürodienste",
      filter_academic: "Akademische Dienste",

      svc1_title: "Website-Erstellung",
      svc1_desc: "Moderne, schnelle Websites für Handy und Computer.",
      svc2_title: "Visitenkarten",
      svc2_desc: "Elegante Visitenkarten, die Ihre Marke professionell präsentieren.",
      svc3_title: "Dokumentenerfassung",
      svc3_desc: "Erfassung, Formatierung und klare Organisation Ihrer Texte.",
      svc4_title: "Kataloge & Broschüren",
      svc4_desc: "Gut gestaltete Kataloge und Broschüren für Ihre Produkte.",
      svc5_title: "Formularausfüllung",
      svc5_desc: "Hilfe beim Ausfüllen von Formularen und Anträgen, präzise und ordentlich.",
      svc6_title: "Word- & Excel-Dateien",
      svc6_desc: "Erstellung und Formatierung von Word-Dateien und Excel-Tabellen.",
      svc7_title: "Praktikumsberichte",
      svc7_desc: "Formatierung von Praktikumsberichten mit klaren Absätzen und Tabellen.",
      svc8_title: "PowerPoint-Präsentationen",
      svc8_desc: "Attraktive, gut strukturierte Präsentationen für Studium, Meetings und Arbeit.",
      svc9_title: "Business-Websites",
      svc9_desc: "Eine Präsentations-Website für Ihr Geschäft mit Leistungen und Kontakt.",
      svc10_title: "Onlineshop",
      svc10_desc: "Ein Onlineshop zur Produktpräsentation und Bestellannahme.",
      svc11_title: "Professionelle Portfolios",
      svc11_desc: "Ein professionelles Portfolio für Ihre Arbeiten, Skills und Projekte.",
      svc12_title: "Grafikdesign",
      svc12_desc: "Kreative Visuals für Posts, digitale Inhalte und Ihre Markenidentität.",
      order_cta: 'Bestellen <span>↗</span>',

      cta_title: "Haben Sie ein Projekt oder eine Idee?",
      cta_desc: "Kontaktieren Sie uns – wir verwandeln Ihre Idee in ein professionelles Ergebnis.",
      cta_btn: "Kontakt ←",

      process_kicker: "✦ UNSERE ARBEITSWEISE",
      process_title: "Arbeitsweise",
      process_sub: "Einfache, klare Schritte von der Bestellung bis zur Lieferung.",
      step1_title: "Anfrage senden",
      step1_desc: "Füllen Sie das Formular aus oder kontaktieren Sie uns direkt.",
      step2_title: "Details besprechen",
      step2_desc: "Leistung, Budget und Termin – alles wird gemeinsam geklärt.",
      step3_title: "Design & Umsetzung",
      step3_desc: "Wir setzen Ihr Projekt mit Qualität und Liebe zum Detail um.",
      step4_title: "Review & Anpassungen",
      step4_desc: "Wir zeigen Ihnen das Ergebnis und passen es an, bis Sie zufrieden sind.",
      step5_title: "Finale Lieferung",
      step5_desc: "Erhalten Sie das Endergebnis in der vereinbarten Qualität.",

      about_kicker: "✦ TIFLIQO",
      about_title: "Über uns",
      about_p1: "TIFLIQO Digital Studio ist ein Digitalstudio in Tiflet und bietet Design-, Büro- und digitale Lösungen in ganz Marokko an.",
      about_p2: "Wir glauben, dass jede Idee eine hochwertige Umsetzung verdient – Details, klare Kommunikation und pünktliche Lieferung stehen im Mittelpunkt.",
      about_btn: "Kontaktieren Sie uns",

      footer_line1: "Von Tiflet in ganz Marokko",
      footer_rights: "Alle Rechte vorbehalten"
    }
  };

  const languageNames = {
    ar: "العربية",
    fr: "Français",
    en: "English",
    de: "Deutsch"
  };

  const toggle = document.getElementById("languageToggle");
  const options = document.getElementById("languageOptions");
  const currentLanguage = document.getElementById("currentLanguage");

  if (toggle && options && currentLanguage) {

    function closeMenu() {
      options.hidden = true;
      options.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    function changeLanguage(lang) {
      if (!translations[lang]) return;

      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

      const dict = translations[lang];

      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(dict, key)) {
          el.textContent = dict[key];
        }
      });

      document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.dataset.i18nHtml;
        if (Object.prototype.hasOwnProperty.call(dict, key)) {
          el.innerHTML = dict[key];
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (Object.prototype.hasOwnProperty.call(dict, key)) {
          el.placeholder = dict[key];
        }
      });

      currentLanguage.textContent = languageNames[lang];

      options.querySelectorAll("[data-lang]").forEach(button => {
        const active = button.dataset.lang === lang;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      try { localStorage.setItem("tifliqo-language", lang); } catch (e) {}

      document.dispatchEvent(new CustomEvent("tifliqo:languageChanged", {
        detail: { language: lang }
      }));

      closeMenu();
    }

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (options.hidden) {
        options.hidden = false;
        options.classList.add("open");
        toggle.setAttribute("aria-expanded", "true");
      } else {
        closeMenu();
      }
    });

    options.querySelectorAll("[data-lang]").forEach(button => {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        changeLanguage(this.dataset.lang);
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".language-menu")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    let savedLanguage = "ar";
    try { savedLanguage = localStorage.getItem("tifliqo-language") || "ar"; } catch (e) {}

    changeLanguage(translations[savedLanguage] ? savedLanguage : "ar");
  }

  /* ---------- 2. SNOW CANVAS ---------- */

  const canvas = document.getElementById("snowCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width, height, flakes = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createFlakes() {
      const count = Math.min(90, Math.floor(width / 18));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.6,
        speed: Math.random() * 0.7 + 0.3,
        drift: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.5 + 0.25
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,.9)";
      flakes.forEach(f => {
        ctx.globalAlpha = f.opacity;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        f.y += f.speed;
        f.x += f.drift + Math.sin(f.y / 40) * 0.25;
        if (f.y > height) { f.y = -5; f.x = Math.random() * width; }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    resize();
    createFlakes();
    window.addEventListener("resize", () => { resize(); createFlakes(); });

    if (!reduceMotion) {
      document.body.classList.add("effects-ready");
      requestAnimationFrame(draw);
    }
  }

  /* ---------- 3. BLUE CURSOR ---------- */

  const cursor = document.getElementById("blueCursor");
  if (cursor && window.matchMedia("(pointer: fine)").matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;

    document.addEventListener("mousemove", e => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add("cursor-visible");
    });

    (function animateCursor() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.left = cx + "px";
      cursor.style.top = cy + "px";
      requestAnimationFrame(animateCursor);
    })();

    document.querySelectorAll("a, button, input, select, textarea, .tf-card").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("cursor-hover"));
    });
  }

  /* ---------- 4. MOBILE MENU ---------- */

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const open = navigation.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 5. SERVICES FILTER ---------- */

  const servicesSection = document.querySelector(".tf-services");
  if (servicesSection) {
    const filterButtons = servicesSection.querySelectorAll(".tf-filter");
    const cards = servicesSection.querySelectorAll(".tf-card");

    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        cards.forEach(card => {
          card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
      });
    });
  }

  /* ---------- 6. WHATSAPP FLOAT ---------- */

  const waFloat = document.getElementById("whatsappFloat");
  if (waFloat && window.TIFLIQO_CONFIG && window.TIFLIQO_CONFIG.whatsapp) {
    waFloat.href = "https://wa.me/" + window.TIFLIQO_CONFIG.whatsapp;
  }

  /* ---------- 7. FOOTER YEAR ---------- */

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 8. CONTACT FORM → API ---------- */

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const formMessage = document.getElementById("formMessage");

    /* اختيار الخدمة تلقائياً من الرابط */
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam) {
      const select = document.getElementById("serviceSelect");
      if (select) {
        const option = Array.from(select.options).find(o =>
          o.value === serviceParam || o.text === serviceParam
        );
        if (option) select.value = option.value || option.text;
      }
    }

    contactForm.addEventListener("submit", async event => {
      event.preventDefault();
      formMessage.textContent = "جاري الإرسال...";
      formMessage.style.color = "var(--muted)";

      const formData = new FormData(contactForm);
      const payload = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        business: formData.get("business"),
        service: formData.get("service"),
        date: formData.get("date"),
        details: formData.get("details")
      };

      try {
        const res = await fetch("/api/requests", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("server error");

        formMessage.textContent = "✓ تم إرسال طلبك بنجاح! غادي نتواصلو معاك قريب.";
        formMessage.style.color = "#1a9c50";
        contactForm.reset();
      } catch (err) {
        formMessage.textContent = "✗ وقع مشكل فالإرسال، عاود حاول.";
        formMessage.style.color = "#c0392b";
      }
    });
  }

});
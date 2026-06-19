/* ===========================================================
   Taqqsit — interactions + bilingual (EN / AR) support
   =========================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     Arabic translations.
     Keys match the `data-i18n` / `data-i18n-ph` attributes in
     index.html. The English copy lives in the HTML itself and
     is captured automatically on load, so it never duplicates.
     --------------------------------------------------------- */
  const AR = {
    // Nav + shared actions
    navHow: "كيف تعمل",
    navCategories: "الفئات",
    navPlans: "الخطط",
    navBenefits: "المزايا",
    navOffers: "العروض",
    navFaq: "الأسئلة الشائعة",
    lang: "English",
    signin: "تسجيل الدخول",
    shop: "تسوّق الآن",

    // Hero
    heroPill: "موافقة خلال دقائق",
    heroTitle1: "اشترِ الآن.",
    heroTitle2: "وادفع شهريًا.",
    heroLead:
      "احصل على أحدث الهواتف والأجهزة اللوحية والتلفزيونات والأجهزة المنزلية اليوم، وقسّم التكلفة على أقساط شهرية ميسّرة — دون عناء أو مفاجآت.",
    heroCta1: "ابدأ التسوّق",
    heroCta2: "كيف تعمل",
    heroStat1: "علامة تجارية",
    heroStat2: "خطط بالأشهر",
    heroStat3: "عبر الإنترنت",

    // Price card
    deviceMeta: "جديد · ٢٥٦ غيغابايت",
    priceLabel: "ادفع شهريًا",
    priceBadge: "٩ أشهر",
    pricePlan: "اختر هذه الخطة",
    mini1Title: "موافقة فورية",
    mini1Sub: "دون أوراق",
    mini2Title: "دفع آمن",
    mini2Sub: "مشفّر",

    // Trust strip
    trustLabel: "تسوّق أبرز العلامات التجارية التي تحبها",

    // Categories
    catEyebrow: "ماذا يمكنك أن تحصل",
    catTitle: "كل ما يلزم جيبك ومنزلك",
    catLead:
      "تصفّح آلاف المنتجات ضمن الفئات الأكثر طلبًا — جميعها متاحة بالتقسيط الشهري.",
    explore: "استكشف ←",
    cat1Title: "الهواتف المحمولة",
    cat1Desc: "آيفون وغالاكسي والمزيد — أحدث الموديلات بخطط ميسّرة.",
    cat2Title: "الأجهزة اللوحية",
    cat2Desc: "آيباد برو وآيباد إير وأجهزة لوحية للعمل والترفيه.",
    cat3Title: "التلفزيونات",
    cat3Desc: "تلفزيونات ذكية بدقة 4K من سامسونغ وإل جي.",
    cat4Title: "الألعاب",
    cat4Desc: "أجهزة وملحقات ألعاب لترتقي بتجربتك.",
    cat5Title: "الصوتيات",
    cat5Desc: "مكبرات صوت وأنظمة حفلات والمزيد.",
    cat6Title: "الأجهزة المنزلية",
    cat6Desc: "غسالات ومكيفات وثلاجات ومكانس وآلات قهوة.",

    // Featured installment plans
    plansEyebrow: "الأكثر اختيارًا",
    plansTitle: "خطط التقسيط المميّزة",
    plansLead: "منتجات حقيقية بأسعار شهرية واضحة. اختر خطة وأكمل الشراء خلال دقائق.",
    badgePopular: "الأكثر رواجًا",
    condNew: "جديد",
    spec3Way: "نظام ثلاثي",
    labelFull: "السعر الكامل",
    plan9: "خطة ٩ أشهر",
    plan6: "خطة ٦ أشهر",
    viewPlan: "عرض الخطة",

    // How it works
    howEyebrow: "بساطة في التصميم",
    howTitle: "كيف تعمل تقسيط",
    howLead: "من السلة إلى الدفع في أربع خطوات سهلة. دون بنوك أو نماذج طويلة.",
    step1Title: "اختر منتجك",
    step1Desc: "اختر من الهواتف والأجهزة وعروض الباقات في كل فئة.",
    step2Title: "اختر خطة",
    step2Desc: "حدّد خطة تقسيط تناسب ميزانيتك — عادةً من ٦ إلى ٩ أشهر.",
    step3Title: "موافقة سريعة",
    step3Desc: "تحقّق سريع عبر الإنترنت وقرار خلال دقائق — دون أوراق.",
    step4Title: "استمتع وادفع شهريًا",
    step4Desc: "استلم منتجك وادفع أقساطًا شهرية بسيطة وواضحة.",

    // Benefits
    benEyebrow: "لماذا تقسيط",
    benTitle: "صُمّمنا لنجعل المشتريات الكبيرة سهلة",
    benLead: "نحوّل السعر الكبير إلى خطة تناسب حياتك.",
    ben1Title: "أقساط مرنة",
    ben1Desc: "وزّع التكلفة على أشهر بدفعات ثابتة وواضحة يسهل التخطيط لها.",
    ben2Title: "موافقة سريعة",
    ben2Desc: "قدّم عبر الإنترنت واحصل على قرار سريع — دون زيارة فروع أو انتظار.",
    ben3Title: "تشكيلة واسعة",
    ben3Desc:
      "أكثر من ٣٠ علامة تجارية في الهواتف والأجهزة اللوحية والتلفزيونات والصوتيات والأجهزة المنزلية.",
    ben4Title: "آمن وشفّاف",
    ben4Desc: "دفع آمن وأسعار واضحة مسبقًا — ما تراه هو ما تدفعه.",
    ben5Title: "باقات حصرية",
    ben5Desc: "وفّر أكثر مع العروض الموسمية مثل عروض الصيف وكأس العالم ٢٠٢٦.",
    ben6Title: "متوفّر بالقرب منك",
    ben6Desc: "اعثر على عروض رائعة لمنتجات جديدة وموثوقة متوفّرة في منطقتك.",

    // CTA banner
    ctaEyebrow: "عروض لفترة محدودة",
    ctaTitle: "احصل على تلفزيون + أحدث آيفون بخطة شهرية واحدة",
    ctaLead:
      "اجمع بين أفضل المنتجات في قسط واحد. اكتشف عروض الصيف وباقات كأس العالم ٢٠٢٦ بدءًا من <strong>١٩٩$ شهريًا</strong> فقط.",
    ctaBtn: "عرض كل العروض",
    offer1: "تلفزيون ذكي + آيفون ١٧",
    offer2: "مكيّف متنقل + آيفون ١٧ برو",
    offer3: "مكبر حفلات + آيفون ١٧",

    // FAQ
    faqEyebrow: "معلومات مفيدة",
    faqTitle: "الأسئلة الشائعة",
    faq1Q: "ما هي تقسيط؟",
    faq1A:
      "تتيح لك تقسيط شراء الأجهزة المحمولة والأجهزة المنزلية الآن ودفع ثمنها بأقساط شهرية ميسّرة بدلًا من دفعة واحدة.",
    faq2Q: "ما مدة خطط التقسيط؟",
    faq2A: "تتراوح معظم الخطط من ٦ إلى ٩ أشهر حسب المنتج والعرض الذي تختاره.",
    faq3Q: "ما سرعة الحصول على الموافقة؟",
    faq3A: "تتم الموافقة عبر الإنترنت وتستغرق عادةً دقائق قليلة — دون أوراق طويلة.",
    faq4Q: "ما المنتجات التي يمكنني شراؤها؟",
    faq4A:
      "هواتف وأجهزة لوحية وتلفزيونات وألعاب وصوتيات، إضافةً إلى أجهزة مثل الغسالات والمكيفات والثلاجات والمكانس وآلات القهوة.",

    // Footer
    footAbout:
      "اشترِ الآن وادفع شهريًا. الطريقة السهلة للحصول على المنتجات التي تحبها في كل المنطقة.",
    footShop: "تسوّق",
    footTabletsTvs: "الأجهزة اللوحية والتلفزيونات",
    footCompany: "الشركة",
    footAboutUs: "من نحن",
    footContact: "اتصل بنا",
    footCareers: "الوظائف",
    footNewsTitle: "ابقَ على اطلاع",
    footNewsLead: "احصل على أحدث العروض مباشرةً إلى بريدك.",
    footEmail: "بريدك الإلكتروني",
    footJoin: "اشترك",
    footThanks: "شكرًا — تم اشتراكك!",
    brandWord: "تقسيط",
    footRights: " · جميع الحقوق محفوظة.",
    footPrivacy: "الخصوصية",
    footTerms: "الشروط",
  };

  /* ---- Capture the English copy already in the DOM ---- */
  const EN = {};
  const i18nNodes = document.querySelectorAll("[data-i18n]");
  i18nNodes.forEach((el) => {
    EN[el.dataset.i18n] = el.innerHTML;
  });
  const phNodes = document.querySelectorAll("[data-i18n-ph]");
  phNodes.forEach((el) => {
    EN[el.dataset.i18nPh] = el.getAttribute("placeholder");
  });

  let currentLang = "en";

  function applyLang(lang) {
    const dict = lang === "ar" ? AR : EN;
    i18nNodes.forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (val != null) el.innerHTML = val;
    });
    phNodes.forEach((el) => {
      const val = dict[el.dataset.i18nPh];
      if (val != null) el.setAttribute("placeholder", val);
    });

    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    currentLang = lang;
  }

  /* ---- Language toggle (works for both nav + mobile buttons) ---- */
  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(currentLang === "ar" ? "en" : "ar");
    });
  });

  /* ---- Sticky navbar shadow on scroll ---- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile menu toggle ---- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  const closeMenu = () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu after clicking a link (but not the in-menu language toggle)
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", closeMenu)
  );

  /* ---- Scroll reveal animations ---- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---- Newsletter form (demo, no backend) ---- */
  const newsForm = document.getElementById("newsForm");
  const newsMsg = document.getElementById("newsMsg");
  if (newsForm) {
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      newsForm.reset();
      newsMsg.hidden = false;
    });
  }

  /* ---- Current year in footer ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();


(() => {
  "use strict";

  const fa = {
    skip: "رفتن به محتوای اصلی",
    home: "خانه",
    navAbout: "درباره ما",
    navArticles: "مقالات",
    navServices: "خدمات ما",
    navRequest: "ثبت درخواست",

    heroEyebrow: "خدمات علائم تجاری و مالکیت فکری",
    heroTitle: "از ایده و نام تجاری خود <em>حفاظت کنید.</em>",
    heroText: "در مسیر بررسی، ثبت و پیگیری علامت تجاری، همراهی آگاهانه و منظم دریافت کنید.",
    heroCta: "ثبت درخواست مشاوره",
    heroSecondary: "مشاهده خدمات",
    heroNote: "اطلاع‌رسانی شفاف، بررسی دقیق و پیگیری مسئولانه",

    panelLabel: "مالکیت فکری",
    panelBottom: "هویت شما، ارزشمند است.",
    sealText: "نشان تجاری",

    trust1: "بررسی اولیه نام و نشان",
    trust2: "راهنمایی در طبقه‌بندی",
    trust3: "تنظیم و پیگیری درخواست",

    servicesEyebrow: "خدمات ما",
    servicesTitle: "در هر مرحله، کنار شما هستیم",
    service1Title: "بررسی و ارزیابی برند",
    service1Text: "ارزیابی مقدماتی نام و نشان پیشنهادی و شناسایی نکات قابل بررسی پیش از اقدام.",
    service2Title: "ثبت علامت تجاری",
    service2Text: "راهنمایی در آماده‌سازی اطلاعات و مدارک و تنظیم درخواست ثبت علامت تجاری.",
    service3Title: "پیگیری و پاسخ به اخطار",
    service3Text: "بررسی مکاتبات پرونده و راهنمایی درباره گام‌های بعدی و پاسخ‌های احتمالی.",
    allServices: "تمام خدمات",
    learnMore: "بیشتر بدانید ←",

    valuesEyebrow: "رویکرد ما",
    valuesTitle: "فرآیندی دقیق از همان ابتدا",
    value1Title: "شفافیت",
    value1Text: "آشنایی با مراحل، الزامات و اقدامات بعدی.",
    value2Title: "دقت",
    value2Text: "بررسی هر درخواست بر اساس شرایط و مستندات آن.",
    value3Title: "پیگیری",
    value3Text: "سامان‌دهی فرآیند و اطلاع‌رسانی درباره مراحل مهم.",

    ctaEyebrow: "شروع کنیم",
    ctaTitle: "نیاز خود را با ما در میان بگذارید",
    ctaText: "پرسش یا درخواست خود درباره علامت تجاری را شرح دهید.",
    ctaButton: "ثبت درخواست",

    aboutEyebrow: "درباره برندا",
    aboutPageTitle: "درباره فعالیت ما",
    aboutPageLead: "ارائه راهنمایی و خدمات تخصصی در زمینه علائم تجاری و مالکیت فکری.",
    whoEyebrow: "ما که هستیم",
    whoTitle: "همراهی تخصصی برای برند شما",
    whoText: "به متقاضیان کمک می‌کنیم فرآیندهای علائم تجاری را بهتر بشناسند و آگاهانه تصمیم بگیرند.",
    whoText2: "رویکرد ما بر بررسی دقیق، ارتباط شفاف و فرآیند منظم استوار است.",
    aboutTitle: "تصمیم آگاهانه، شروعی مطمئن‌تر",
    aboutText: "حفاظت از هویت تجاری، نیازمند شناخت مسیر و توجه به جزئیات است. ما تلاش می‌کنیم اطلاعات روشن و همراهی منظم در اختیار متقاضیان قرار دهیم تا بتوانند با دیدی بهتر تصمیم بگیرند.",
    aboutCta: "آشنایی بیشتر",
    aboutEndEyebrow: "گام بعدی",
    aboutEndTitle: "با یک پرسش روشن شروع کنید",
    aboutEndText: "شرح کوتاهی از نیاز خود برای ما ارسال کنید.",
    aboutEndCta: "ثبت درخواست",

    articlesEyebrow: "دانش و آگاهی",
    articlesPageTitle: "مقالات و راهنماها",
    articlesPageLead: "اطلاعات کاربردی درباره علائم تجاری و مالکیت فکری.",
    articlesTitle: "مطالب و راهنماها",
    libraryEyebrow: "کتابخانه مطالب",
    libraryTitle: "آخرین مطالب",
    searchLabel: "جست‌وجوی مقالات",
    searchPlaceholder: "جست‌وجو در مطالب...",
    noArticles: "مطلبی با این عبارت پیدا نشد.",
    allArticles: "همه مقالات",
    articlesNoticeTitle: "یادداشت تحریریه",
    articlesNotice: "مطالب این بخش جنبه اطلاع‌رسانی عمومی دارند و جایگزین مشاوره درباره پرونده مشخص نیستند.",

    article1Title: "پیش از انتخاب نام برند به چه نکاتی توجه کنیم؟",
    article1Text: "چند نکته مقدماتی برای انتخاب نامی متمایز و قابل بررسی.",
    article2Title: "طبقات کالا و خدمات چه کاربردی دارند؟",
    article2Text: "آشنایی مقدماتی با طبقه‌بندی کالاها و خدمات در ثبت علامت.",
    article3Title: "مراحل کلی ثبت علامت تجاری",
    article3Text: "مروری ساده بر مسیر اداری ثبت علامت تجاری.",
    article4Title: "برای شروع چه اطلاعاتی آماده کنیم؟",
    article4Text: "فهرستی مقدماتی از اطلاعاتی که معمولاً برای بررسی اولیه مفید هستند.",
    article5Title: "چرا بررسی تشابه اهمیت دارد؟",
    article5Text: "آشنایی با مفهوم تشابه و نقش بررسی مقدماتی در تصمیم‌گیری.",
    article6Title: "پس از ثبت علامت چه نکاتی را پیگیری کنیم؟",
    article6Text: "نگاهی کلی به نگهداری سوابق و توجه به مهلت‌های مرتبط با علامت.",

    articleCat1: "راهنمای ثبت",
    articleCat2: "طبقه‌بندی",
    articleCat3: "آموزشی",
    articleCat4: "مدارک",
    articleCat5: "بررسی برند",
    articleCat6: "مدیریت برند",
    readArticle: "مطالعه مطلب ←",

    servicesEyebrow: "خدمات ما",
    servicesPageTitle: "خدمات تخصصی",
    servicesPageLead: "همراهی در مراحل اصلی حمایت از علامت تجاری و امور مرتبط.",
    srv1Title: "جست‌وجوی اولیه علامت",
    srv1Text: "بررسی مقدماتی نام یا نشانه پیشنهادی.",
    srv2Title: "ثبت علامت تجاری",
    srv2Text: "همراهی در آماده‌سازی و ثبت اظهارنامه.",
    srv3Title: "طبقه‌بندی کالا و خدمات",
    srv3Text: "شناسایی طبقات مرتبط با محصولات یا خدمات شما.",
    srv4Title: "اخطارها و اعتراض‌ها",
    srv4Text: "بررسی اخطارها و آماده‌سازی پاسخ متناسب.",
    srv5Title: "تمدید و تغییرات مالکیت",
    srv5Text: "راهنمایی درباره تمدید، انتقال و اصلاح اطلاعات.",
    srv6Title: "مشاوره علائم تجاری",
    srv6Text: "طرح پرسش‌ها و شناخت مسیرهای احتمالی پیش رو.",
    serviceCtaEyebrow: "به راهنمایی نیاز دارید؟",
    serviceCtaTitle: "شرایط خود را شرح دهید",
    serviceCtaButton: "ثبت درخواست",

    requestEyebrow: "ارتباط با ما",
    requestPageTitle: "درخواست خود را شرح دهید",
    requestPageLead: "موضوع یا پرسش خود را بنویسید تا بتوانیم نیاز شما را بهتر درک کنیم.",
    beforeStart: "پیش از شروع",
    requestAsideTitle: "چطور درخواست خود را ثبت کنید؟",
    step1: "اطلاعات تماس خود را وارد کنید.",
    step2: "موضوع درخواست را انتخاب کنید.",
    step3: "مسئله را تا حد امکان روشن شرح دهید.",
    privacyTitle: "توجه به محرمانگی",
    privacyText: "اطلاعات فرم برای بررسی و پیگیری درخواست شما به سرور ارسال و ذخیره می‌شود. از ارسال اطلاعات هویتی حساس یا اسناد محرمانه غیرضروری خودداری کنید.",
    formTitle: "فرم ثبت درخواست",
    formSubtitle: "فیلدهای ستاره‌دار الزامی هستند.",
    fullName: "نام و نام خانوادگی *",
    phone: "شماره تماس *",
    email: "ایمیل (اختیاری)",
    category: "موضوع درخواست *",
    chooseOption: "انتخاب کنید",
    catSearch: "بررسی نام یا علامت",
    catRegistration: "ثبت علامت تجاری",
    catClassification: "طبقه‌بندی کالا و خدمات",
    catObjection: "اخطار یا اعتراض",
    catRenewal: "تمدید یا انتقال",
    catOther: "سایر موارد",
    subject: "عنوان درخواست *",
    details: "شرح درخواست یا مشکل *",
    detailsHint: "حداقل ۲۰ نویسه وارد کنید. از درج اطلاعات حساس خودداری کنید.",
    consent: "تأیید می‌کنم که اطلاعات ارائه‌شده برای بررسی و پیگیری درخواست من پردازش و ذخیره شود.",
    submitRequest: "ارسال درخواست",
    namePlaceholder: "نام شما",
    phonePlaceholder: "مثلاً 0912...",
    subjectPlaceholder: "موضوع را در یک جمله بنویسید",
    detailsPlaceholder: "لطفاً موضوع، شرایط و پرسش خود را توضیح دهید...",

    footerDescription: "راهنمایی تخصصی در زمینه علائم تجاری و مالکیت فکری.",
    footerLinks: "دسترسی سریع",
    footerContact: "ارتباط با ما",
    footerContactText: "برای ارسال پرسش یا درخواست، از طریق فرم ثبت درخواست اقدام کنید.",
    footerRights: "تمامی حقوق محفوظ است.",
    menuOpen: "باز کردن منو",
    menuClose: "بستن منو"
  };

  const en = {
    skip: "Skip to main content",
    home: "Home",
    navAbout: "About us",
    navArticles: "Articles",
    navServices: "Our services",
    navRequest: "Submit a request",

    heroEyebrow: "TRADEMARK & INTELLECTUAL PROPERTY",
    heroTitle: "Protect your ideas and brand identity.",
    heroText: "Receive clear and structured guidance through trademark searches, registration and application follow-up.",
    heroCta: "Request a consultation",
    heroSecondary: "Explore our services",
    heroNote: "Clear information, careful review and responsible follow-up.",

    panelLabel: "INTELLECTUAL PROPERTY",
    panelBottom: "Your identity deserves protection.",
    sealText: "TRADEMARK",

    trust1: "Preliminary name and mark review",
    trust2: "Goods and services classification",
    trust3: "Application preparation and follow-up",

    servicesEyebrow: "OUR SERVICES",
    servicesTitle: "Support at every stage",
    service1Title: "Brand review and assessment",
    service1Text: "Preliminary assessment of a proposed name or mark and identification of issues to consider.",
    service2Title: "Trademark registration",
    service2Text: "Guidance on preparing information and documents for a trademark application.",
    service3Title: "Objection response and follow-up",
    service3Text: "Review of case correspondence and guidance on possible next steps.",
    allServices: "View all services",
    learnMore: "Learn more →",

    valuesEyebrow: "OUR APPROACH",
    valuesTitle: "A careful process, from the beginning",
    value1Title: "Clarity",
    value1Text: "Understand the steps, requirements and likely next actions.",
    value2Title: "Care",
    value2Text: "Review each request based on its facts and documents.",
    value3Title: "Continuity",
    value3Text: "Keep the process organized and communicate important updates.",

    ctaEyebrow: "LET'S START",
    ctaTitle: "Tell us what you need",
    ctaText: "Describe your trademark question or service request.",
    ctaButton: "Submit your request",

    aboutEyebrow: "ABOUT US",
    aboutPageTitle: "About our work",
    aboutPageLead: "Professional support for trademark and intellectual property matters.",
    whoEyebrow: "WHO WE ARE",
    whoTitle: "Focused support for your brand",
    whoText: "We help applicants understand trademark processes and make informed decisions.",
    whoText2: "Our approach is based on careful review, clear communication and a structured workflow.",
    aboutTitle: "Informed decisions, stronger foundations",
    aboutText: "Protecting a brand identity requires understanding the process and paying attention to detail. We aim to provide clear information and structured support so applicants can make better-informed decisions.",
    aboutCta: "Learn more",
    aboutEndEyebrow: "NEXT STEP",
    aboutEndTitle: "Start with a clear question",
    aboutEndText: "Send us a short description of your needs.",
    aboutEndCta: "Submit a request",

    articlesEyebrow: "KNOWLEDGE",
    articlesPageTitle: "Articles and guides",
    articlesPageLead: "Practical information about trademarks and intellectual property.",
    articlesTitle: "Articles and guides",
    libraryEyebrow: "RESOURCE LIBRARY",
    libraryTitle: "Latest resources",
    searchLabel: "Search articles",
    searchPlaceholder: "Search articles...",
    noArticles: "No articles match your search.",
    allArticles: "All articles",
    articlesNoticeTitle: "Editorial note",
    articlesNotice: "The content in this section is for general information and is not a substitute for advice on a specific case.",

    article1Title: "What should you consider before choosing a brand name?",
    article1Text: "Preliminary points for choosing a distinctive and reviewable name.",
    article2Title: "Why do goods and services classes matter?",
    article2Text: "An introduction to the classification of goods and services.",
    article3Title: "The general stages of trademark registration",
    article3Text: "A simple overview of the trademark application process.",
    article4Title: "What information should you prepare?",
    article4Text: "An introductory list of information useful for an initial review.",
    article5Title: "Why is similarity review important?",
    article5Text: "An introduction to similarity and its role in preliminary assessment.",
    article6Title: "What should you monitor after registration?",
    article6Text: "An overview of record keeping and relevant trademark deadlines.",

    articleCat1: "Registration guide",
    articleCat2: "Classification",
    articleCat3: "Education",
    articleCat4: "Documents",
    articleCat5: "Brand review",
    articleCat6: "Brand management",
    readArticle: "Read more →",

    servicesEyebrow: "WHAT WE DO",
    servicesPageTitle: "Our services",
    servicesPageLead: "Support for key stages of trademark protection and related matters.",
    srv1Title: "Preliminary trademark search",
    srv1Text: "Initial review of a proposed name or sign.",
    srv2Title: "Trademark registration",
    srv2Text: "Support with preparing and filing an application.",
    srv3Title: "Goods and services classification",
    srv3Text: "Identify classes relevant to your products or services.",
    srv4Title: "Office actions and objections",
    srv4Text: "Understand notices and prepare a considered response.",
    srv5Title: "Renewal and ownership changes",
    srv5Text: "Guidance on renewal, transfer and record updates.",
    srv6Title: "Trademark consultation",
    srv6Text: "Discuss your questions and understand possible next steps.",
    serviceCtaEyebrow: "NEED HELP?",
    serviceCtaTitle: "Describe your situation",
    serviceCtaButton: "Submit a request",

    requestEyebrow: "CONTACT",
    requestPageTitle: "Describe your request",
    requestPageLead: "Tell us about your question or issue so we can understand what support you need.",
    beforeStart: "BEFORE YOU START",
    requestAsideTitle: "How to submit a request",
    step1: "Enter your contact details.",
    step2: "Choose the subject of your request.",
    step3: "Describe the issue as clearly as possible.",
    privacyTitle: "Privacy notice",
    privacyText: "Your form information is sent to and stored on our server so that we can review and follow up on your request. Avoid submitting sensitive identity information or unnecessary confidential documents.",
    formTitle: "Request form",
    formSubtitle: "Fields marked with an asterisk are required.",
    fullName: "Full name *",
    phone: "Phone number *",
    email: "Email (optional)",
    category: "Request category *",
    chooseOption: "Choose an option",
    catSearch: "Trademark/name search",
    catRegistration: "Trademark registration",
    catClassification: "Goods and services classification",
    catObjection: "Office action or objection",
    catRenewal: "Renewal or transfer",
    catOther: "Other",
    subject: "Request subject *",
    details: "Describe your request or issue *",
    detailsHint: "Enter at least 20 characters. Do not include sensitive information.",
    consent: "I consent to the processing and storage of the information I provide for reviewing and following up on my request.",
    submitRequest: "Submit request",
    namePlaceholder: "Your name",
    phonePlaceholder: "e.g. +98...",
    subjectPlaceholder: "Summarize your request in one sentence",
    detailsPlaceholder: "Please explain the situation and your question...",

    footerDescription: "Professional guidance on trademarks and intellectual property.",
    footerLinks: "Quick links",
    footerContact: "Contact",
    footerContactText: "Use the request form to send us a question or service request.",
    footerRights: "All rights reserved.",
    menuOpen: "Open navigation",
    menuClose: "Close navigation"
  };

  const dictionaries = { fa, en };

  function setLang(lang) {
    const currentLang = dictionaries[lang] ? lang : "fa";
    const dict = dictionaries[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;

      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        // Preserve the markup inside translated elements.
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-article-lang]").forEach((el) => {
      const isVisible = el.dataset.articleLang === currentLang;
      el.hidden = !isVisible;
      el.setAttribute("aria-hidden", String(!isVisible));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;

      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.placeholder = dict[key];
      }
    });

    const toggle = document.querySelector("[data-language-toggle]");
    if (toggle) {
      toggle.textContent = currentLang === "en" ? "فارسی" : "English";
      toggle.setAttribute(
        "aria-label",
        currentLang === "en" ? "Switch to Persian" : "Switch to English"
      );
    }

    const menuButton = document.querySelector(".menu-button");
    const nav = document.querySelector(".nav-links");

    if (menuButton && nav) {
      const isOpen = nav.classList.contains("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? dict.menuClose : dict.menuOpen);
    }

    try {
      localStorage.setItem("site-language", currentLang);
    } catch {
      // Storage may be unavailable in private browsing contexts.
    }
  }

  const basePath = window.location.pathname.includes("/articles/") ? "../" : "";
  const header = document.getElementById("site-header");

  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <div class="container nav-wrap">
          <a class="brand" href="${basePath}index.html" aria-label="Branda">
            <span>برندا</span>
            <small>Trademark &amp; IP Services</small>
          </a>

          <nav class="nav-links" id="primary-navigation" aria-label="Primary navigation">
            <a href="${basePath}index.html" data-i18n="home">خانه</a>
            <a href="${basePath}about.html" data-i18n="navAbout">درباره ما</a>
            <a href="${basePath}articles.html" data-i18n="navArticles">مقالات</a>
            <a href="${basePath}services.html" data-i18n="navServices">خدمات ما</a>
            <a href="${basePath}request.html" data-i18n="navRequest">ثبت درخواست</a>
          </nav>

          <div class="nav-actions">
            <button class="lang-button" data-language-toggle type="button">English</button>
            <button
              class="menu-button"
              type="button"
              aria-controls="primary-navigation"
              aria-expanded="false"
              aria-label="Open navigation"
            >☰</button>
          </div>
        </div>
      </header>
    `;

    const languageButton = header.querySelector("[data-language-toggle]");
    languageButton.addEventListener("click", () => {
      setLang(document.documentElement.lang === "en" ? "fa" : "en");
    });

    const menuButton = header.querySelector(".menu-button");
    const nav = header.querySelector(".nav-links");

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? dictionaries[document.documentElement.lang].menuClose
               : dictionaries[document.documentElement.lang].menuOpen
      );
    });

    menuButton.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const footer = document.getElementById("site-footer");

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3>برندا</h3>
              <p data-i18n="footerDescription">راهنمایی تخصصی در زمینه علائم تجاری و مالکیت فکری.</p>
            </div>

            <div>
              <h3 data-i18n="footerLinks">دسترسی سریع</h3>
              <a href="${basePath}about.html" data-i18n="navAbout">درباره ما</a>
              <a href="${basePath}services.html" data-i18n="navServices">خدمات ما</a>
              <a href="${basePath}articles.html" data-i18n="navArticles">مقالات</a>
            </div>

            <div>
              <h3 data-i18n="footerContact">ارتباط با ما</h3>
              <a href="${basePath}request.html" data-i18n="navRequest">ثبت درخواست</a>
              <p data-i18n="footerContactText">برای ارسال پرسش یا درخواست، از طریق فرم ثبت درخواست اقدام کنید.</p>
            </div>
          </div>

          <div class="footer-bottom">
            © <span id="year"></span> برندا — <span data-i18n="footerRights">تمامی حقوق محفوظ است.</span>
          </div>
        </div>
      </footer>
    `;
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  let initialLang = "fa";

  try {
    initialLang = localStorage.getItem("site-language") || "fa";
  } catch {
    // Use Persian as the default language.
  }

  setLang(initialLang);

  // Article search: selectors match the current articles.html structure.
  const search = document.getElementById("article-search");

  if (search) {
    const cards = [...document.querySelectorAll("#article-grid .searchable")];
    const emptyState = document.getElementById("no-articles");

    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase();
      let visibleCount = 0;

      cards.forEach((card) => {
        const searchableText = (
          card.textContent + " " + (card.dataset.search || "")
        ).toLocaleLowerCase();

        const matches = searchableText.includes(query);

        card.hidden = !matches;

        if (matches) {
          visibleCount++;
        }
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    });
  }
})();

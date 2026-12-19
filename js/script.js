(function () {
  "use strict";

  var translations = {
    de: {
      skip: "Zum Inhalt springen", navAbout: "Über mich", navSkills: "Kenntnisse", navProjects: "Projekte",
      navCerts: "Zertifikate", navJourney: "Werdegang", navContact: "Kontakt",
      heroEyebrow: "Hamburg, Deutschland · Offen für neue Aufgaben", heroHi: "Hallo, ich bin",
      heroRole: "Fachinformatiker für Anwendungsentwicklung (IHK) — Java- & JavaScript-Entwickler",
      heroLead: "Ich baue komplette Webanwendungen: ein sicheres Spring-Boot-Backend, ein sauberes JavaScript-Frontend — alles getestet, dokumentiert und live deployed. Zwanzig Jahre rund um IT haben mich gelehrt: Software muss für echte Menschen einfach funktionieren.",
      heroCtaProjects: "Meine Projekte ansehen", heroCtaContact: "Kontakt aufnehmen",
      statTests: "20 Tests", statTestsSub: "bestehen in meinem Hauptprojekt", statLangSub: "diese Seite spricht drei Sprachen",
      photoCaption: "Anwendungsentwickler · Hamburg",
      aboutEyebrow: "Über mich", aboutTitle: "Vom IT-Support in Damaskus zur Softwareentwicklung in Hamburg",
      aboutP1: "Mein Weg in die Software war keine gerade Linie — und genau das ist meine Stärke. Ich habe Jahre in IT-Systemadministration und Support in Damaskus gearbeitet und gelernt, wie echte Nutzer, Netzwerke und Server sich verhalten, wenn etwas schiefgeht. In Deutschland habe ich meine Karriere Schritt für Schritt neu aufgebaut: Webentwicklung bei DCI, die IHK-Umschulung zum Fachinformatiker für Anwendungsentwicklung bei BBQ Hamburg mit langem Praktikum bei ADACTUS und zuletzt ein intensives Java Development Bootcamp bei neue Fische.",
      aboutP2: "Heute konzentriere ich mich auf Java mit Spring Boot und modernes JavaScript. Mir ist ehrliches Engineering wichtig: echte Authentifizierung statt eines gefälschten Login-Buttons, Tests statt Hoffnung, Dokumentation in drei Sprachen und Projekte, die wirklich online sind und ausprobiert werden können.",
      factsTitle: "Auf einen Blick", factLocation: "Standort", factFocus: "Schwerpunkt", factQual: "Qualifikation",
      factLang: "Sprachen", factLangVal: "Arabisch (Muttersprache) · Deutsch B2 · Englisch B2", factWays: "Arbeitsweise",
      skillsEyebrow: "Kenntnisse", skillsTitle: "Womit ich arbeite — ehrlich eingeschätzt",
      skillJava: "REST-APIs, Spring Security mit JWT, BCrypt-Passwort-Hashing, Validierung, JUnit-Tests, Maven, MongoDB.",
      skillJs: "Responsive Oberflächen, Vanilla JS und React-Grundlagen, Barrierefreiheit, RTL-Layouts, EN/DE/AR-Sprachumschalter.",
      skillDataTitle: "Daten & Werkzeuge", skillData: "MySQL, MariaDB, MongoDB, Docker, Git & GitHub, Jira, Scrum, Windows- & Linux-Server und Netzwerke.",
      skillGrowTitle: "Im Aufbau", skillGrow: "PHP, TypeScript und React sind auf Basisniveau — das sage ich offen und verbessere sie Projekt für Projekt.",
      projectsEyebrow: "Projekte", projectsTitle: "Echte Projekte, live im Internet",
      tagMain: "Hauptprojekt · Full-Stack", tagWeb: "Website · HTML/CSS/JS", tagTeam: "Teamprojekt · 2019, wird modernisiert",
      projTracker: "Bewerbungen verwalten mit echter Registrierung und Login, BCrypt-gehashten Passwörtern, JWT-gesicherter REST-API, Kalenderansicht und EN/DE/AR-Oberfläche. Java 21, Spring Boot, MongoDB, React/TypeScript — live auf Render deployed.",
      liveDemo: "Live-Demo", coldStart: "Kostenloses Hosting: Der erste Aufruf kann bis zu einer Minute dauern (Cold Start).",
      projMn: "Responsive One-Page-Website für einen Essens-Abo-Service mit Sticky-Navigation, mobilem Menü, validiertem Demo-Formular und EN/DE/AR-Sprachumschalter mit RTL.",
      projAlChamName: "Übersetzungsbüro",
      projAlCham: "Website für ein deutsch-arabisches Übersetzungsbüro in Bremen: Leistungen, Kontaktformular mit Validierung, komprimierte Bilder und EN/DE/AR-Umschalter.",
      inProgress: "Sicherheitshärtung läuft",
      projSchool: "Full-Stack-Schulverwaltung mit Rollen für Schule, Trainer und Schüler, im Team gebaut mit Node, Express, MongoDB und React/Redux. Aktuell vervollständige ich das Backend und härte die Sicherheit.",
      certsEyebrow: "Zertifikate", certsTitle: "Qualifikationen zum Anschauen",
      certsLead: "Klicken Sie auf ein Zertifikat, um es zu vergrößern. Nach Relevanz gruppiert — Entwicklung zuerst, dann meine IT-Grundlagen.",
      certGroupDev: "Softwareentwicklung", certGroupWeb: "Webtechnologien", certGroupIt: "IT-Grundlagen",
      certDci: "Web- & Softwareentwickler",
      journeyEyebrow: "Werdegang", journeyTitle: "Erfahrung & Ausbildung",
      j1t: "Java Development Bootcamp — neue Fische",
      j1p: "Intensives Java-Programm mit 540 Stunden Programmierpraxis: Java, Spring Boot, REST, Datenbanken, Tests und agiles Arbeiten im Team.",
      j2t: "Fachinformatiker für Anwendungsentwicklung (IHK) — BBQ Hamburg",
      j2p: "Zertifizierte Umschulung in Anwendungsentwicklung, inklusive 12-monatigem Praktikum als Entwickler bei ADACTUS / Carlogistik in Hamburg.",
      j3t: "Web Developer — DCI",
      j3p: "Web- und Softwareentwicklung: HTML, CSS, JavaScript, Node.js, Datenbanken und moderne Frameworks.",
      j4t: "IT-Systemadministration — MES GmbH, Damaskus",
      j4p: "Server, Netzwerke und Nutzersupport in einer Produktionsumgebung.",
      j5t: "IT-Support — Teqaniat, Damaskus",
      j5p: "Hardware, Windows-Systeme und Kundensupport; zertifiziert mit MCDST, CompTIA Network+ und A+.",
      contactEyebrow: "Kontakt", contactTitle: "Bauen wir etwas, das funktioniert",
      contactLead: "Ich suche eine Entwicklerstelle in Hamburg oder Umgebung, in der Java und JavaScript zählen. Am schnellsten erreichen Sie mich per E-Mail — ich antworte persönlich.",
      formName: "Ihr Name", formEmail: "Ihre E-Mail", formMsg: "Nachricht", formSend: "E-Mail verfassen",
      formNote: "Dieses Formular öffnet Ihr E-Mail-Programm mit der fertigen Nachricht — auf dieser Seite wird nichts gespeichert.",
      footerNote: "Gebaut mit HTML, CSS und Vanilla JavaScript — EN · DE · AR mit RTL."
    },
    ar: {
      skip: "تخطَّ إلى المحتوى", navAbout: "عني", navSkills: "المهارات", navProjects: "المشاريع",
      navCerts: "الشهادات", navJourney: "المسيرة", navContact: "تواصل",
      heroEyebrow: "هامبورغ، ألمانيا · متاح للعمل", heroHi: "مرحباً، أنا",
      heroRole: "أخصائي معلوماتية لتطوير التطبيقات (IHK) — مطوّر Java وJavaScript",
      heroLead: "أبني تطبيقات ويب متكاملة: خادم Spring Boot آمن، وواجهة JavaScript نظيفة، وكل شيء مختبر وموثّق ومنشور حياً. عشرون عاماً حول تقنية المعلومات علّمتني شيئاً واحداً: البرمجيات يجب أن تعمل ببساطة، لأناس حقيقيين.",
      heroCtaProjects: "شاهد مشاريعي", heroCtaContact: "تواصل معي",
      statTests: "20 اختباراً", statTestsSub: "ناجحاً في مشروعي الرئيسي", statLangSub: "هذا الموقع يتكلم ثلاث لغات",
      photoCaption: "مطوّر تطبيقات · هامبورغ",
      aboutEyebrow: "عني", aboutTitle: "من دعم تقنية المعلومات في دمشق إلى تطوير البرمجيات في هامبورغ",
      aboutP1: "طريقي إلى البرمجيات لم يكن خطاً مستقيماً، وهذه هي قوتي. عملت سنوات في إدارة أنظمة تقنية المعلومات والدعم في دمشق، وتعلّمت كيف يتصرّف المستخدمون والشبكات والخوادم الحقيقيون عند حدوث المشاكل. في ألمانيا أعدت بناء مسيرتي خطوة بخطوة: تدريب تطوير الويب في DCI، وإعادة التأهيل المعتمدة من IHK كأخصائي معلوماتية لتطوير التطبيقات في BBQ هامبورغ مع تدريب عملي طويل في ADACTUS، وأخيراً معسكر Java المكثّف في neue Fische.",
      aboutP2: "اليوم أركّز على Java مع Spring Boot وJavaScript الحديثة. يهمّني العمل الهندسي الصادق: مصادقة حقيقية بدل زر دخول وهمي، اختبارات بدل الأمل، توثيق بثلاث لغات، ومشاريع موجودة فعلاً على الإنترنت لتجرّبها بنفسك.",
      factsTitle: "لمحة سريعة", factLocation: "المكان", factFocus: "التركيز", factQual: "المؤهل",
      factLang: "اللغات", factLangVal: "العربية (أم) · الألمانية B2 · الإنجليزية B2", factWays: "أسلوب العمل",
      skillsEyebrow: "المهارات", skillsTitle: "ما أعمل به — بتقييم صادق",
      skillJava: "واجهات REST، وSpring Security مع JWT، وتشفير كلمات المرور بـ BCrypt، والتحقق، واختبارات JUnit، وMaven، وMongoDB.",
      skillJs: "واجهات متجاوبة، وJavaScript أساسية وأساسيات React، وإمكانية الوصول، وتخطيطات RTL، ومبدّلات لغات EN/DE/AR.",
      skillDataTitle: "البيانات والأدوات", skillData: "MySQL وMariaDB وMongoDB وDocker وGit وGitHub وJira وScrum وخوادم وشبكات Windows وLinux.",
      skillGrowTitle: "قيد التطوير", skillGrow: "PHP وTypeScript وReact بمستوى أساسي — أقولها بصراحة وأطوّرها مشروعاً بعد مشروع.",
      projectsEyebrow: "المشاريع", projectsTitle: "مشاريع حقيقية، حية على الإنترنت",
      tagMain: "المشروع الرئيسي · Full-Stack", tagWeb: "موقع · HTML/CSS/JS", tagTeam: "مشروع فريق · 2019، قيد التحديث",
      projTracker: "إدارة طلبات التوظيف مع تسجيل ودخول حقيقيين، وكلمات مرور مشفّرة بـ BCrypt، وواجهة REST محمية بـ JWT، وعرض تقويم، وواجهة EN/DE/AR. Java 21 وSpring Boot وMongoDB وReact/TypeScript — منشور حياً على Render.",
      liveDemo: "تجربة حية", coldStart: "استضافة مجانية: أول فتح قد يستغرق حتى دقيقة (بدء بارد).",
      projMn: "موقع صفحة واحدة متجاوب لخدمة اشتراك طعام، مع تنقّل ثابت وقائمة جوال ونموذج تجريبي مع تحقق ومبدّل لغات EN/DE/AR مع RTL.",
      projAlChamName: "مكتب الترجمة",
      projAlCham: "موقع مكتب ترجمة ألماني–عربي في بريمن: خدمات، ونموذج تواصل مع تحقق، وصور مضغوطة، ومبدّل EN/DE/AR.",
      inProgress: "تحصين الأمان جارٍ",
      projSchool: "نظام إدارة مدرسة متكامل بأدوار للمدرسة والمدرب والطالب، بُني ضمن فريق بـ Node وExpress وMongoDB وReact/Redux. أعمل حالياً على إكمال الخادم وتحصين أمانه.",
      certsEyebrow: "الشهادات", certsTitle: "مؤهلات يمكنك الاطّلاع عليها",
      certsLead: "اضغط أي شهادة لتكبيرها. مرتّبة حسب الأهمية — التطوير أولاً، ثم أساسيات تقنية المعلومات.",
      certGroupDev: "تطوير البرمجيات", certGroupWeb: "تقنيات الويب", certGroupIt: "أساسيات تقنية المعلومات",
      certDci: "مطوّر ويب وبرمجيات",
      journeyEyebrow: "المسيرة", journeyTitle: "الخبرة والتعليم",
      j1t: "معسكر تطوير Java — neue Fische",
      j1p: "برنامج Java مكثّف مع 540 ساعة ممارسة برمجية: Java وSpring Boot وREST وقواعد البيانات والاختبارات والعمل الرشيق ضمن فريق.",
      j2t: "أخصائي معلوماتية لتطوير التطبيقات (IHK) — BBQ هامبورغ",
      j2p: "إعادة تأهيل معتمدة في تطوير التطبيقات، تشمل تدريباً عملياً لمدة 12 شهراً كمطوّر في ADACTUS / Carlogistik في هامبورغ.",
      j3t: "مطوّر ويب — DCI",
      j3p: "تطوير الويب والبرمجيات: HTML وCSS وJavaScript وNode.js وقواعد البيانات وأطر حديثة.",
      j4t: "إدارة أنظمة تقنية المعلومات — MES GmbH، دمشق",
      j4p: "خوادم وشبكات ودعم مستخدمين في بيئة إنتاج.",
      j5t: "دعم تقنية المعلومات — Teqaniat، دمشق",
      j5p: "عتاد وأنظمة Windows ودعم عملاء؛ معتمد بـ MCDST وCompTIA Network+ وA+.",
      contactEyebrow: "تواصل", contactTitle: "لنبنِ شيئاً يعمل فعلاً",
      contactLead: "أبحث عن وظيفة تطوير في هامبورغ أو جوارها تهمّ فيها Java وJavaScript. أسرع وسيلة للوصول إليّ هي البريد الإلكتروني — أردّ بنفسي.",
      formName: "اسمك", formEmail: "بريدك الإلكتروني", formMsg: "الرسالة", formSend: "إنشاء بريد",
      formNote: "هذا النموذج يفتح تطبيق بريدك والرسالة جاهزة — لا يُحفظ شيء على هذا الموقع.",
      footerNote: "بُني بـ HTML وCSS وJavaScript أساسية — EN · DE · AR مع RTL."
    }
  };

  var originals = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    originals[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  function setLang(lang) {
    if (["en", "de", "ar"].indexOf(lang) === -1) lang = "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" ? originals[key] : (translations[lang][key] || originals[key]);
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    try { localStorage.setItem("portfolio-lang", lang); } catch (e) {}
  }

  var params = new URLSearchParams(location.search);
  var initial = params.get("lang");
  if (!initial) { try { initial = localStorage.getItem("portfolio-lang"); } catch (e) {} }
  setLang(initial || "en");

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  // Mobile nav
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });

  // Reveal on scroll
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (io) io.observe(el); else el.classList.add("visible");
  });

  // Certificate lightbox
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbCaption = document.getElementById("lightboxCaption");
  var lastFocus = null;
  document.querySelectorAll(".cert-open").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      var caption = btn.closest(".cert-card").querySelector("figcaption");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = caption ? caption.textContent.trim() : img.alt;
      lastFocus = btn;
      lightbox.hidden = false;
      document.getElementById("lightboxClose").focus();
    });
  });
  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = "";
    if (lastFocus) lastFocus.focus();
  }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // Contact form -> mailto (no backend, nothing stored)
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    var lang = document.documentElement.lang;
    var msgs = {
      en: { fill: "Please fill in all fields with a valid email.", open: "Opening your email app…" },
      de: { fill: "Bitte füllen Sie alle Felder mit einer gültigen E-Mail aus.", open: "Ihr E-Mail-Programm wird geöffnet…" },
      ar: { fill: "يرجى ملء كل الحقول مع بريد إلكتروني صحيح.", open: "جارٍ فتح تطبيق بريدك…" }
    };
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = (msgs[lang] || msgs.en).fill;
      return;
    }
    status.textContent = (msgs[lang] || msgs.en).open;
    var subject = encodeURIComponent("Portfolio contact from " + name);
    var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    location.href = "mailto:orfali.murhaf@gmail.com?subject=" + subject + "&body=" + body;
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();

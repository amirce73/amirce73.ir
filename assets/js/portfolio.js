/* ==========================================================================
   AMIR MAHDI DAVOUDI — 2027 PORTFOLIO INTERACTIVITY (100% LOCAL, ZERO DEPS)
   Neural Canvas · Typing Effect · Counters · Progressive Timeline · 3D Tilt
   Bilingual EN/FA (with .skill highlights) · Theme Toggle · Lightbox & Modals
   ========================================================================== */

(() => {
  "use strict";

  const htmlEl = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. CERTIFICATES DATA (All Local Images + Verification Links)
     ------------------------------------------------------------------------ */
  const CERTIFICATES = [
    {
      id: "icpc",
      img: "assets/certificates/icpc-2025-tehran.png",
      title: {
        en: "2025 ICPC Asia Tehran Regional Contest — Honorable Mention",
        fa: "مسابقات منطقه‌ای ICPC آسیا (تهران) — دیپلم افتخار (Honorable)"
      },
      meta: {
        en: "ICPC Foundation · Sharif University of Technology · 12 November 2025",
        fa: "بنیاد جهانی ICPC · میزبانی دانشگاه صنعتی شریف · آبان ۱۴۰۴ (۱۲ نوامبر ۲۰۲۵)"
      },
      linkUrl: "assets/certificates/icpc-2025-tehran.pdf",
      linkLabel: {
        en: "Open Local PDF Certificate ↗",
        fa: "مشاهده فایل PDF اصلی گواهی ↗"
      }
    },
    {
      id: "cs50p",
      img: "assets/certificates/cs50p.png",
      title: {
        en: "CS50's Introduction to Programming with Python (CS50P)",
        fa: "گواهینامه برنامه‌نویسی پایتون دانشگاه هاروارد (CS50P)"
      },
      meta: {
        en: "Harvard University · Cambridge, MA · Awarded 2026",
        fa: "دانشگاه هاروارد (Harvard University) · اعتبار از مهر ۱۴۰۴ / ۲۰۲۶"
      },
      linkUrl: "https://cs50.harvard.edu/certificates/ac436ef5-d50a-4344-a21f-49fdbc6d7316",
      linkLabel: {
        en: "Verify at Harvard CS50 ↗",
        fa: "استعلام اصالت مدرک در هاروارد ↗"
      }
    },
    {
      id: "cs50x",
      img: "assets/certificates/cs50x.png",
      title: {
        en: "CS50x: Introduction to Computer Science",
        fa: "گواهینامه علوم کامپیوتر دانشگاه هاروارد (CS50x)"
      },
      meta: {
        en: "Harvard University · Cambridge, MA · Awarded 2025",
        fa: "دانشگاه هاروارد (Harvard University) · اعتبار از تیر ۱۴۰۳ / ۲۰۲۵"
      },
      linkUrl: "https://cs50.harvard.edu/certificates/f1fec0ef-d828-4784-b664-df75eee6eb80",
      linkLabel: {
        en: "Verify at Harvard CS50 ↗",
        fa: "استعلام اصالت مدرک در هاروارد ↗"
      }
    }
  ];

  /* ------------------------------------------------------------------------
     2. PROJECT ARCHITECTURE DEEP-DIVE SPECS
     ------------------------------------------------------------------------ */
  const PROJECT_SPECS = {
    neuroscan: {
      title: {
        en: "NeuroScan AI — Medical Computer Vision & Radiomics Specs",
        fa: "NeuroScan AI — مشخصات فنی و پایپ‌لاین رادیولوژی عصبی"
      },
      sections: {
        en: [
          {
            heading: "1. Single-Brain Isolation & OpenCV 5.0 Pipeline",
            items: [
              "Automated lesion-slice extraction from multi-slice CT/MRI sheets while stripping peripheral noise.",
              "Automated Skull Stripping and CLAHE gray/white matter contrast enhancement."
            ]
          },
          {
            heading: "2. Quantitative Radiomic Biomarkers",
            items: [
              "Measures tumor area (cm²), equivalent diameter, circularity, Solidity, and cerebral Midline Shift."
            ]
          },
          {
            heading: "3. PyTorch CNN & Explainable AI (Grad-CAM)",
            items: [
              "Classifies WHO Grades I–IV with malignancy probability and Grad-CAM heatmaps inside a Dark-OLED clinical UI."
            ]
          }
        ],
        fa: [
          {
            heading: "۱. جداسازی هوشمند مغز تک و پیش‌پردازش OpenCV 5.0",
            items: [
              "تفکیک خودکار اسلایس حاوی ضایعه از میان شیت‌های چنداسلایسی CT و MRI و حذف نویز پیرامونی.",
              "حذف خودکار بافت جمجمه (Skull Stripping) و ارتقای کنتراست ماده خاکستری و سفید با CLAHE."
            ]
          },
          {
            heading: "۲. بیومارکرهای کمی رادیومیک",
            items: [
              "محاسبه مساحت تومور (cm²)، قطر معادل، گردی، میزان تهاجم بافتی (Solidity) و انحراف خط وسط مغز (Midline Shift)."
            ]
          },
          {
            heading: "۳. شبکه عمیق PyTorch و هوش مصنوعی توضیح‌پذیر (Grad-CAM)",
            items: [
              "طبقه‌بندی گریدهای WHO (I–IV) همراه با نقشه حرارتی Grad-CAM در رابط کاربری Dark OLED پزشکی."
            ]
          }
        ]
      }
    },
    fizioai: {
      title: {
        en: "FizioAi (توان‌یار AI) — Edge-AI Biomechanics Specs",
        fa: "FizioAi (توان‌یار AI) — معماری Edge AI و بیومکانیک بالینی"
      },
      sections: {
        en: [
          {
            heading: "1. 100% Client-Side Edge-AI & 3 Web Workers",
            items: [
              "hand.worker.ts: 21-pt 3D MediaPipe HandLandmarker + GPU→CPU fallback + OneEuroFilter smoothing.",
              "face.worker.ts: 478-pt 3D facial mesh + Blendshapes for Smile Symmetry (SSI), Jaw ROM, and CN VII lag.",
              "optical.worker.ts: OpenCV WASM Farneback Dense Optical Flow on OffscreenCanvas with zero-leak ImageBitmap cleanup."
            ]
          },
          {
            heading: "2. Scale-Invariant Biomechanics (Lref) & Clinical Tools",
            items: [
              "Lref normalization (Wrist 0 → Middle MCP 9), Pinch detection (<20% Lref), 5-state RepCounter FSM, and Caregiver Filter.",
              "Virtual Mirror Therapy (x' = 1 − x), Speech Therapy 120ms DAF + Silero VAD, Offline IndexedDB cache, and 10Hz Delta Sync to Django 6 + DRF."
            ]
          }
        ],
        fa: [
          {
            heading: "۱. اجرای صددرصد سمت کلاینت و ۳ وب‌ورکر مستقل",
            items: [
              "hand.worker.ts: استخراج ۲۱ لندمارک سه‌بعدی دست با فیلتر ریاضی OneEuroFilter و Fallback خودکار GPU→CPU.",
              "face.worker.ts: رهگیری ۴۷۸ نقطه چهره و Blendshapes جهت سنجش تقارن لبخند (SSI) و دامنه فک (ROM).",
              "optical.worker.ts: جریان نوری متراکم Farneback با OpenCV WASM و آزادسازی فوری حافظه فریم‌ها."
            ]
          },
          {
            heading: "۲. بیومکانیک مستقل از مقیاس (Lref) و ویژگی‌های بالینی",
            items: [
              "نرمال‌سازی Lref، تشخیص پینچ، ماشین شمارش ۵ وضعیتی FSM و فیلتر دست همراه بیمار.",
              "آینه‌درمانی مجازی، بازخورد صوتی ۱۲۰ms DAF + Silero VAD، کش IndexedDB و تله‌متری فشرده ۱۰Hz روی Django 6 + DRF."
            ]
          }
        ]
      }
    },
    opencv: {
      title: {
        en: "Real-Time OpenCV Vision Toolkit — 5-Mode Engine",
        fa: "ابزار بینایی ماشین زنده OpenCV — موتور ۵ حالته شیءگرا"
      },
      sections: {
        en: [
          {
            heading: "GPU-Free High-FPS Pixel Pipeline",
            items: [
              "Motion Security: Gaussian background subtraction with contour tracking & bounding boxes.",
              "Virtual Painter: HSV color-space masking + spatial Moments centroid air-drawing.",
              "Live Face Detection (Haar Cascade), Canny Live Sketch & Monochrome filter."
            ]
          }
        ],
        fa: [
          {
            heading: "پایپ‌لاین سبک بدون GPU با نرخ فریم بالا (OOP)",
            items: [
              "تشخیص حرکت زنده با تفاضل پس‌زمینه و فیلتر گوسی + نقاشی در هوا با تفکیک رنگ HSV و Moments.",
              "تشخیص چهره زنده (Haar Cascade)، افکت اسکچ خطی با لبه‌یابی Canny و فیلتر سیاه‌وسفید."
            ]
          }
        ]
      }
    },
    footballit: {
      title: {
        en: "Footballit Platform — Full-Stack (.NET + React) Specs",
        fa: "سامانه فوتبالیت — معماری فول‌استک (.NET + React)"
      },
      sections: {
        en: [
          {
            heading: "Front-End Engineering (React & Tailwind CSS)",
            items: [
              "Interactive, mobile-first sports interfaces engineered with React, React DOM/JSX, JavaScript (ES6+), HTML5, CSS3, and Tailwind CSS."
            ]
          },
          {
            heading: "Back-End Architecture (.NET / C# & SQL Server)",
            items: [
              "Scalable C# / ASP.NET / .NET APIs backed by normalized SQL Server databases and Git/GitHub CI workflows."
            ]
          }
        ],
        fa: [
          {
            heading: "توسعه فرانت‌اند (React و Tailwind CSS)",
            items: [
              "پیاده‌سازی رابط کاربری تعاملی و واکنش‌گرا با React، JavaScript، HTML5، CSS3 و Tailwind CSS."
            ]
          },
          {
            heading: "توسعه بک‌اند (.NET / C# و SQL Server)",
            items: [
              "طراحی و نگهداری سرویس‌های بک‌اند C# / ASP.NET / .NET و ساختار پایگاه‌داده رابطه‌ای در SQL Server."
            ]
          }
        ]
      }
    },
    kibehtar: {
      title: {
        en: "KiBehtar — PWA, Native Capacitor 8 & GraphQL Specs",
        fa: "اپلیکیشن KiBehtar — معماری PWA، اندروید نیتیو و GraphQL"
      },
      sections: {
        en: [
          {
            heading: "1. Frontend PWA & Capacitor 8 Native Android",
            items: [
              "React 19, TypeScript, Vite 8, CSS Modules, Swiper, React-Leaflet geofencing, and 100% typed Apollo Client 4 + GraphQL Codegen.",
              "Native Android APK/AAB with Capacitor 8 (App Links deep-linking, in-app payment browser, hardware back button) tested with Vitest & Oxlint."
            ]
          },
          {
            heading: "2. Real-Time Django 5 GraphQL Backend",
            items: [
              "Python, Django 5, Graphene-Django, Django Channels (WebSockets), PostgreSQL, Redis, Elasticsearch, JWT, and AWS S3 (boto3)."
            ]
          }
        ],
        fa: [
          {
            heading: "۱. فرانت‌اند PWA و خروجی نیتیو Capacitor 8",
            items: [
              "React 19، TypeScript، Vite 8، نقشه React-Leaflet و تایپ‌سیفتی ۱۰۰٪ با Apollo Client 4 + Codegen.",
              "خروجی نیتیو اندروید APK/AAB با پلاگین‌های درگاه پرداخت، App Links و تست‌های Vitest و Oxlint."
            ]
          },
          {
            heading: "۲. بک‌اند بلادرنگ Django 5 و GraphQL",
            items: [
              "Python، Django 5، Graphene-Django، Django Channels (WebSockets)، PostgreSQL، Redis، Elasticsearch، JWT و AWS S3."
            ]
          }
        ]
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. BILINGUAL DICTIONARY (EN DEFAULT <-> FA VAZIRMATN RTL)
     ------------------------------------------------------------------------ */
  const I18N_FA = {
    "nav.showcase": "نمای کلی",
    "nav.experience": "سوابق شغلی",
    "nav.projects": "پروژه‌ها",
    "nav.certificates": "گواهی‌ها",
    "nav.skills": "مهارت‌ها",
    "nav.contact": "تماس",
    "nav.drawerTag": "منوی دسترسی سریع",

    "hero.status": "آماده همکاری تمام‌وقت · هوش مصنوعی و فول‌استک",
    "hero.name": "امیرمهدی داودی",
    "hero.stmt1": "مهندس نرم‌افزار در <strong class=\"co-name\">همکاران سیستم</strong> (بک‌اند — <strong class=\"skill\">.NET</strong> / <strong class=\"skill\">C#</strong>).",
    "hero.stmt2": "مهندس هوش مصنوعی (<strong class=\"skill\">OpenCV</strong>) در شرکت آلمانی <strong class=\"co-name\">AIVecto</strong>.",
    "hero.stmt4": "دانشجوی <strong class=\"skill\">مهندسی کامپیوتر</strong> در <strong class=\"co-name\">دانشگاه اصفهان</strong> هستم.",
    "hero.stmt3": "دارای مدارک معتبر از <strong class=\"co-name\">دانشگاه هاروارد</strong> و <strong class=\"co-name\">دانشگاه صنعتی شریف</strong>.",
    "hero.ctaProjects": "مشاهده پروژه‌ها",
    "hero.ctaExperience": "سوابق کامل",
    "hero.careerHead": "سوابق شغلی فعال · نمای سریع",
    "hero.careerAll": "مشاهده جزئیات",

    "loc.isfahan": "اصفهان",
    "loc.tehran": "تهران",
    "loc.germany": "آلمان (ریموت)",

    "career.1.co": "همکاران سیستم",
    "career.1.role": "بک‌اند · .NET / C#",
    "career.1.meta": "تهران · شهریور ۱۴۰۵ – اکنون",
    "career.2.co": "AIVecto",
    "career.2.role": "هوش مصنوعی · OpenCV",
    "career.2.meta": "آلمان (ریموت) · شهریور ۱۴۰۵",
    "career.3.co": "فوتبالیت",
    "career.3.role": "فول‌استک · React + .NET",
    "career.3.meta": "اصفهان · تیر ۱۴۰۵ – اکنون",
    "career.4.co": "کی‌بهتر (KiBehtar)",
    "career.4.role": "فول‌استک · Django + React",
    "career.4.meta": "اصفهان · آذر ۱۴۰۴ – اکنون",

    "show.eyebrow": "۰۱ · پشته تخصصی و تحصیلات",
    "show.title": "نمای تصویری تخصص‌ها، نقش‌ها و دانشگاه",
    "show.stat1": "جایگاه شغلی فعال",
    "show.stat2": "پروژه اجرایی",
    "show.stat3": "مدرک معتبر بین‌المللی",
    "show.stat4": "شهر / کشور همکاری",
    "show.p1Title": "هوش مصنوعی و بینایی ماشین",
    "show.p1Sub": "پردازش تصویر، تشخیص حرکت و AI پزشکی",
    "show.p2Title": "بک‌اند سازمانی و API",
    "show.p2Sub": "معماری مقیاس‌پذیر و سرویس‌های بلادرنگ",
    "show.p3Title": "فرانت‌اند، PWA و موبایل",
    "show.p3Sub": "رابط‌های تعاملی تایپ‌سیف و اندروید نیتیو",
    "show.p4Title": "پایگاه‌داده، ابر و DevOps",
    "show.p4Sub": "داده رابطه‌ای، کشینگ و جستجوی سریع",
    "edu.degree": "کارشناسی مهندسی کامپیوتر",
    "edu.school": "دانشگاه اصفهان",
    "edu.date": "مهر ۱۴۰۳ – اکنون · معافیت تحصیلی",
    "edu.cred1Title": "Harvard CS50",
    "edu.cred1Sub": "CS50x & CS50 Python",
    "edu.cred2Title": "ICPC · دانشگاه شریف",
    "edu.cred2Sub": "دیپلم افتخار منطقه‌ای ۲۰۲۵",

    "exp.eyebrow": "۰۲ · مسیر حرفه‌ای",
    "exp.title": "سوابق شغلی و همکاری‌های مهندسی",
    "exp.subtitle": "همکاری در تهران، اصفهان و دورکاری بین‌المللی با آلمان",

    "exp.1.role": "مهندس بک‌اند (Backend Developer)",
    "exp.1.co": "همکاران سیستم (Hamkaran System)",
    "exp.1.date": "شهریور ۱۴۰۵ تا اکنون",
    "exp.1.b1": "توسعه سرویس‌های بک‌اند سازمانی با <strong class=\"skill\">C#</strong>، <strong class=\"skill\">.NET</strong>، <strong class=\"skill\">ASP.NET</strong> و <strong class=\"skill\">SQL Server</strong>.",
    "exp.1.b2": "استقرار و مدیریت چرخه توسعه روی <strong class=\"skill\">Azure</strong> و <strong class=\"skill\">Azure DevOps</strong>.",

    "exp.2.role": "مهندس هوش مصنوعی — AI (OpenCV) Developer",
    "exp.2.co": "AIVecto (شرکت آلمانی)",
    "exp.2.date": "شهریور ۱۴۰۵ تا اکنون",
    "exp.2.b1": "توسعه مدل‌های هوش مصنوعی پردازش تصویر و متن به صورت ریموت با آلمان با <strong class=\"skill\">Python</strong> و <strong class=\"skill\">OpenCV</strong>.",
    "exp.2.b2": "پیاده‌سازی پایپ‌لاین‌های <strong class=\"skill\">Deep Learning</strong>، <strong class=\"skill\">Machine Learning</strong> و تحلیل داده با <strong class=\"skill\">NumPy</strong> و <strong class=\"skill\">Pandas</strong>.",

    "exp.3.role": "توسعه‌دهنده Full-Stack (Front-End + Back-End)",
    "exp.3.co": "سامانه فوتبالیت (Footballit)",
    "exp.3.date": "تیر ۱۴۰۵ تا اکنون",
    "exp.3.b1": "توسعه کامل <strong class=\"skill\">Front-End</strong> با <strong class=\"skill\">React</strong>، <strong class=\"skill\">JavaScript</strong>، <strong class=\"skill\">Tailwind CSS</strong> و <strong class=\"skill\">HTML5/CSS3</strong>.",
    "exp.3.b2": "معماری <strong class=\"skill\">Back-End</strong> با <strong class=\"skill\">C#</strong>، <strong class=\"skill\">ASP.NET</strong>، <strong class=\"skill\">.NET</strong> و پایگاه‌داده <strong class=\"skill\">SQL Server</strong>.",

    "exp.4.role": "توسعه‌دهنده Full-Stack",
    "exp.4.co": "کی‌بهتر (KiBehtar)",
    "exp.4.date": "آذر ۱۴۰۴ تا اکنون",
    "exp.4.b1": "توسعه سرویس‌های سرور و <strong class=\"skill\">Back-End</strong> با <strong class=\"skill\">Python</strong>، <strong class=\"skill\">Django</strong> و <strong class=\"skill\">PostgreSQL</strong>.",
    "exp.4.b2": "مسئول اتصال یکپارچه فرانت‌اند <strong class=\"skill\">React</strong> به بک‌اند و تست پایداری پایگاه‌داده.",

    "proj.eyebrow": "۰۳ · پروژه‌های هوش مصنوعی و نرم‌افزار",
    "proj.title": "آرشیو کامل پروژه‌ها",
    "proj.subtitle": "مجموعه پروژه‌های بینایی ماشین، فول‌استک، موبایل و دسکتاپ",
    "proj.fAll": "همه (۸)",
    "proj.fAi": "هوش مصنوعی (۳)",
    "proj.fWeb": "فول‌استک (۴)",
    "proj.fSys": "دسکتاپ (۱)",
    "proj.btnSpecs": "جزئیات معماری",
    "proj.btnGithub": "گیت‌هاب ↗",
    "proj.btnLive": "مشاهده سایت ↗",
    "proj.btnRepo": "سورس کد ↗",
    "proj.btnVideo": "پخش دموی گیم‌پلی ▶",

    "proj.1.badge": "AI پزشکی · متن‌باز",
    "proj.1.date": "آبان – آذر ۱۴۰۵",
    "proj.1.title": "NeuroScan AI — تحلیل تومورهای مغزی",
    "proj.1.desc": "تحلیل CT/MRI با <strong class=\"skill\">OpenCV 5.0</strong> و <strong class=\"skill\">PyTorch</strong>، حذف جمجمه، بیومارکرهای رادیومیک، گرید WHO و نقشه <strong class=\"skill\">Grad-CAM</strong>.",

    "proj.2.badge": "Edge AI بالینی · متن‌باز",
    "proj.2.date": "مهر – آبان ۱۴۰۵",
    "proj.2.title": "FizioAi (توان‌یار AI) — فیزیوتراپی هوشمند",
    "proj.2.desc": "اجرای ۱۰۰٪ سمت کلاینت با ۳ <strong class=\"skill\">Web Workers</strong>، <strong class=\"skill\">MediaPipe</strong>، <strong class=\"skill\">OpenCV WASM</strong>، آینه‌درمانی و همگام‌سازی <strong class=\"skill\">Django 6</strong>.",

    "proj.3.badge": "بینایی ماشین زنده · متن‌باز",
    "proj.3.date": "خرداد ۱۴۰۵",
    "proj.3.title": "Real-Time OpenCV Vision Toolkit",
    "proj.3.desc": "موتور ۵ حالته بدون نیاز به GPU با <strong class=\"skill\">Python</strong>، <strong class=\"skill\">OpenCV</strong> و <strong class=\"skill\">NumPy</strong>: تشخیص حرکت، نقاشی HSV، چهره Haar و اسکچ Canny.",

    "proj.4.badge": "فول‌استک · Front-End + Back-End",
    "proj.4.date": "تیر ۱۴۰۵ – اکنون",
    "proj.4.title": "سامانه فوتبالیت (Footballit Platform)",
    "proj.4.desc": "پلتفرم ورزشی فول‌استک: رابط کاربری <strong class=\"skill\">Front-End</strong> با <strong class=\"skill\">React</strong> و <strong class=\"skill\">Tailwind CSS</strong> متصل به بک‌اند <strong class=\"skill\">ASP.NET</strong> / <strong class=\"skill\">C#</strong> و <strong class=\"skill\">SQL Server</strong>.",

    "proj.5.badge": "فول‌استک PWA و اندروید",
    "proj.5.date": "آذر ۱۴۰۴",
    "proj.5.title": "اپلیکیشن KiBehtar — سوپراپ PWA و GraphQL",
    "proj.5.desc": "<strong class=\"skill\">React 19</strong> + <strong class=\"skill\">TypeScript</strong> + <strong class=\"skill\">Capacitor 8</strong> اندروید متصل به <strong class=\"skill\">Django 5</strong>، <strong class=\"skill\">Apollo GraphQL</strong>، <strong class=\"skill\">Redis</strong> و <strong class=\"skill\">Elasticsearch</strong>.",

    "proj.6.badge": "پلتفرم وب آموزشی",
    "proj.6.date": "آذر ۱۴۰۴",
    "proj.6.title": "آکادمی این مشاور (inmoshaver.ir)",
    "proj.6.desc": "طراحی و توسعه پلتفرم سریع و امن آموزشی با <strong class=\"skill\">Django</strong>، <strong class=\"skill\">Tailwind CSS</strong>، <strong class=\"skill\">JavaScript</strong> و ساختار استاندارد MTV.",

    "proj.7.badge": "پورتفولیوی مهندسی · متن‌باز",
    "proj.7.date": "۱۴۰۴ – ۱۴۰۵",
    "proj.7.title": "amirmahdidavoudi.ir — سایت شخصی ۱۰۰٪ محلی",
    "proj.7.desc": "پورتفولیوی AI × Software با <strong class=\"skill\">HTML5</strong>، <strong class=\"skill\">CSS3</strong> و <strong class=\"skill\">JavaScript</strong>، فونت محلی Vazirmatn و صفر وابستگی خارجی.",

    "proj.8.badge": "بازی دسکتاپ · JavaFX",
    "proj.8.date": "شهریور ۱۴۰۴",
    "proj.8.title": "پروژه JAVA (PVZ4) — Plants vs. Zombies",
    "proj.8.desc": "بازسازی شیءگرای بازی استراتژیک با <strong class=\"skill\">Java</strong>، <strong class=\"skill\">JavaFX</strong> و ذخیره‌سازی مراحل در دیتابیس <strong class=\"skill\">SQL</strong>.",

    "cert.eyebrow": "۰۴ · گواهینامه‌ها و افتخارات",
    "cert.title": "مدارک دانشگاهی و مسابقات بین‌المللی",
    "cert.subtitle": "برای مشاهده تصویر باکیفیت کامل روی هر کارت کلیک کنید",
    "cert.zoom": "مشاهده تصویر کامل",
    "cert.viewBtn": "بزرگ‌نمایی",
    "cert.1.issuer": "ICPC · دانشگاه صنعتی شریف",
    "cert.1.date": "آبان ۱۴۰۴",
    "cert.1.title": "مسابقات منطقه‌ای ICPC آسیا – تهران (Honorable)",
    "cert.1.desc": "کسب دیپلم افتخار با تیم دانشگاه اصفهان در <strong class=\"skill\">Java</strong> و <strong class=\"skill\">Python</strong>.",
    "cert.1.link": "PDF اصلی ↗",
    "cert.2.issuer": "Harvard University",
    "cert.2.date": "مهر ۱۴۰۴ / ۲۰۲۶",
    "cert.2.title": "CS50 Python (CS50P)",
    "cert.2.desc": "تکمیل ۹ مجموعه مسئله و پروژه نهایی <strong class=\"skill\">Python</strong> دانشگاه هاروارد.",
    "cert.2.link": "استعلام هاروارد ↗",
    "cert.3.issuer": "Harvard University",
    "cert.3.date": "تیر ۱۴۰۳ / ۲۰۲۵",
    "cert.3.title": "CS50x Computer Science",
    "cert.3.desc": "علوم کامپیوتر هاروارد شامل <strong class=\"skill\">C</strong>، <strong class=\"skill\">Python</strong>، <strong class=\"skill\">SQL</strong> و <strong class=\"skill\">JavaScript</strong>.",
    "cert.3.link": "استعلام هاروارد ↗",

    "skills.eyebrow": "۰۵ · ماتریس مهارت‌ها",
    "skills.title": "زبان‌ها، فریم‌ورک‌ها و ابزارها با لوگو",
    "skills.g1": "هوش مصنوعی، بینایی ماشین و علم داده",
    "skills.g2": "بک‌اند، معماری سیستم و API",
    "skills.g3": "فرانت‌اند، وب و کراس‌پلتفرم",
    "skills.g4": "دیتابیس، ابر، DevOps و تست",
    "skills.g5": "الگوریتم، مدیریت تیم و زبان‌ها",
    "skills.s1": "حل مسئله و الگوریتم",
    "skills.s2": "مدیریت تیم و دورکاری",
    "skills.s3": "تصمیم‌گیری و مسئولیت‌پذیری",
    "skills.s4": "فارسی (مادری) · انگلیسی (تخصصی)",

    "contact.eyebrow": "۰۶ · ارتباط مستقیم",
    "contact.title": "آماده همکاری در پروژه‌های هوش مصنوعی و مهندسی نرم‌افزار",
    "contact.copy": "کپی ایمیل",
    "contact.copied": "کپی شد ✓",
    "contact.call": "تماس",
    "footer.copy": "طراحی و توسعه توسط امیرمهدی داودی · نسخه ۲۰۲۷",
    "footer.top": "بازگشت به بالا"
  };

  // Capture default English text & HTML templates cleanly
  const textNodes = document.querySelectorAll("[data-i18n]");
  const htmlNodes = document.querySelectorAll("[data-i18n-html]");
  const I18N_EN = {};
  textNodes.forEach((el) => {
    I18N_EN[el.getAttribute("data-i18n")] = el.textContent;
  });
  htmlNodes.forEach((el) => {
    I18N_EN[el.getAttribute("data-i18n-html")] = el.innerHTML;
  });

  /* ------------------------------------------------------------------------
     3B. HOST-AWARE DUAL-DOMAIN BRANDING (amirmahdidavoudi.ir <-> amirce73.ir)
     ------------------------------------------------------------------------ */
  const urlParams = new URLSearchParams(window.location.search);
  const hostName = (window.location.hostname || "").toLowerCase();
  const domainOverride = (urlParams.get("domain") || "").toLowerCase();
  const isLegacyDomain =
    domainOverride.includes("amirce73") ||
    hostName === "amirce73.ir" ||
    hostName.endsWith(".amirce73.ir");

  const ACTIVE_DOMAIN = isLegacyDomain
    ? { full: "amirce73.ir", base: "amirce73", tld: ".ir", url: "https://amirce73.ir" }
    : { full: "amirmahdidavoudi.ir", base: "amirmahdidavoudi", tld: ".ir", url: "https://amirmahdidavoudi.ir" };

  function syncActiveDomainBranding() {
    document.querySelectorAll("[data-domain-display]").forEach((el) => {
      el.innerHTML = `${ACTIVE_DOMAIN.base}<span class="brand-dot">${ACTIVE_DOMAIN.tld}</span>`;
    });
    document.querySelectorAll("[data-domain-plain]").forEach((el) => {
      el.textContent = ACTIVE_DOMAIN.full;
    });

    document.title = `Amir Mahdi Davoudi — AI & Full-Stack Software Engineer | ${ACTIVE_DOMAIN.full}`;
    const canonicalEl = document.getElementById("canonicalLink");
    if (canonicalEl) canonicalEl.setAttribute("href", `${ACTIVE_DOMAIN.url}/`);
    const ogUrlEl = document.getElementById("ogUrlMeta");
    if (ogUrlEl) ogUrlEl.setAttribute("content", `${ACTIVE_DOMAIN.url}/`);
    const ogSiteEl = document.getElementById("ogSiteNameMeta");
    if (ogSiteEl) ogSiteEl.setAttribute("content", ACTIVE_DOMAIN.full);

    const footerDomainLink = document.getElementById("footerDomainLink");
    if (footerDomainLink) footerDomainLink.setAttribute("href", ACTIVE_DOMAIN.url);
    const proj7LiveLink = document.getElementById("proj7LiveLink");
    if (proj7LiveLink) proj7LiveLink.setAttribute("href", ACTIVE_DOMAIN.url);

    I18N_EN["proj.7.title"] = `${ACTIVE_DOMAIN.full} — Zero-Dependency Portfolio`;
    I18N_FA["proj.7.title"] = `${ACTIVE_DOMAIN.full} — سایت شخصی ۱۰۰٪ محلی`;

    const proj7TitleEl = document.querySelector('[data-i18n="proj.7.title"]');
    if (proj7TitleEl && currentLang === "en") {
      proj7TitleEl.textContent = I18N_EN["proj.7.title"];
    }
  }

  const urlLang = urlParams.get("lang");
  let currentLang = urlLang === "fa" || urlLang === "en" ? urlLang : localStorage.getItem("amirce73_lang") || "en";
  syncActiveDomainBranding();

  const TYPED_PHRASES = {
    en: [
      "AI & OpenCV Vision Engineer",
      ".NET / C# Backend Engineer",
      "Full-Stack React & Django Developer",
      "Edge-AI & Radiomics Builder"
    ],
    fa: [
      "مهندس هوش مصنوعی و بینایی ماشین (OpenCV)",
      "توسعه‌دهنده بک‌اند .NET / C#",
      "برنامه‌نویس فول‌استک React و Django",
      "طراح سامانه‌های Edge AI و پردازش تصویر"
    ]
  };

  function applyLanguage(lang) {
    currentLang = lang === "fa" ? "fa" : "en";
    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "fa" ? "rtl" : "ltr");

    const dict = currentLang === "fa" ? I18N_FA : I18N_EN;
    textNodes.forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    htmlNodes.forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    const lbl = document.getElementById("langLabel");
    if (lbl) lbl.textContent = currentLang === "fa" ? "EN" : "فارسی";
    localStorage.setItem("amirce73_lang", currentLang);
    resetTypedPhrase();
    if (typeof syncNavSlider === "function") {
      requestAnimationFrame(() => syncNavSlider());
    }
  }

  /* ------------------------------------------------------------------------
     4. THEME TOGGLE (Dark Default + Light Mode)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  let currentTheme = localStorage.getItem("amirce73_theme") || "dark";

  function renderThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.innerHTML =
      theme === "light"
        ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
        : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
  }

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", currentTheme);
    renderThemeIcon(currentTheme);
    localStorage.setItem("amirce73_theme", currentTheme);
  }

  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "fa" : "en");
    });
  }

  /* ------------------------------------------------------------------------
     5. TYPING / CODE-LIKE CYCLING EFFECT (Hero)
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById("typedText");
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let typedTimer = null;

  function resetTypedPhrase() {
    if (!typedEl) return;
    clearTimeout(typedTimer);
    phraseIdx = 0;
    const phrases = TYPED_PHRASES[currentLang];
    if (prefersReducedMotion) {
      typedEl.textContent = phrases[0];
      return;
    }
    charIdx = phrases[0].length;
    deleting = false;
    typedEl.textContent = phrases[0];
    typedTimer = setTimeout(stepType, 2200);
  }

  function stepType() {
    if (!typedEl || prefersReducedMotion) return;
    const phrases = TYPED_PHRASES[currentLang];
    const target = phrases[phraseIdx % phrases.length];
    if (!deleting) {
      charIdx++;
      typedEl.textContent = target.slice(0, charIdx);
      if (charIdx >= target.length) {
        deleting = true;
        typedTimer = setTimeout(stepType, 2100);
        return;
      }
      typedTimer = setTimeout(stepType, 48);
    } else {
      charIdx--;
      typedEl.textContent = target.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typedTimer = setTimeout(stepType, 260);
        return;
      }
      typedTimer = setTimeout(stepType, 26);
    }
  }

  if (currentLang === "fa") {
    applyLanguage("fa");
  } else {
    resetTypedPhrase();
  }

  /* ------------------------------------------------------------------------
     6. NEURAL-NETWORK PARTICLE CANVAS (Hero Background — High Performance)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("neuralCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;

    function initCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 720 ? 22 : 42;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.1
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const isLight = currentTheme === "light";
      const nodeColor = isLight ? "rgba(2, 132, 199, 0.55)" : "rgba(34, 211, 238, 0.6)";
      const maxDist = width < 720 ? 110 : 145;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isLight ? 0.22 : 0.28);
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${alpha})`
              : `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(drawFrame);
    }

    initCanvas();
    drawFrame();
    window.addEventListener("resize", initCanvas, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        drawFrame();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. FLOATING COMMAND NAVBAR, MAGNETIC SLIDER, ACTIVE TRACKER & PROGRESS
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const navProgressFill = document.getElementById("navProgressFill");
  const navSlider = document.getElementById("navSlider");
  const navContactCta = document.getElementById("navContactCta");
  const menuToggle = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  let hoveredNavLink = null;

  function moveNavSliderTo(linkEl) {
    if (!navSlider || !navLinksContainer) return;
    if (!linkEl || window.innerWidth <= 1020 || linkEl.offsetParent === null) {
      navSlider.classList.remove("visible");
      return;
    }
    const dockRect = navLinksContainer.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    const offsetX = linkRect.left - dockRect.left;
    navSlider.style.width = `${Math.round(linkRect.width)}px`;
    navSlider.style.transform = `translate3d(${Math.round(offsetX)}px, 0, 0)`;
    navSlider.classList.add("visible");
  }

  function syncNavSlider() {
    if (hoveredNavLink) {
      moveNavSliderTo(hoveredNavLink);
      return;
    }
    const activeLink = navLinksContainer ? navLinksContainer.querySelector(".nav-link.active") : null;
    if (activeLink && activeLink.offsetParent !== null) {
      moveNavSliderTo(activeLink);
    } else if (navSlider) {
      navSlider.classList.remove("visible");
    }
  }

  if (navLinksContainer && navSlider) {
    navLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => {
        hoveredNavLink = link;
        moveNavSliderTo(link);
      });
      link.addEventListener("focus", () => {
        hoveredNavLink = link;
        moveNavSliderTo(link);
      });
    });

    navLinksContainer.addEventListener("mouseleave", () => {
      hoveredNavLink = null;
      syncNavSlider();
    });

    navLinksContainer.addEventListener("focusout", (e) => {
      if (!navLinksContainer.contains(e.relatedTarget)) {
        hoveredNavLink = null;
        syncNavSlider();
      }
    });

    window.addEventListener("resize", () => {
      hoveredNavLink = null;
      syncNavSlider();
    }, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncNavSlider());
    }
  }

  const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");

  function setMobileMenuOpen(open) {
    if (!navLinksContainer || !menuToggle) return;
    navLinksContainer.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    if (mobileNavBackdrop) {
      mobileNavBackdrop.classList.toggle("open", open);
    }
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
      const nextOpen = !navLinksContainer.classList.contains("open");
      setMobileMenuOpen(nextOpen);
    });
    navLinks.forEach((a) => a.addEventListener("click", closeMobileMenu));
    navLinksContainer.querySelectorAll(".mobile-social-chip").forEach((a) =>
      a.addEventListener("click", closeMobileMenu)
    );
    if (mobileNavBackdrop) {
      mobileNavBackdrop.addEventListener("click", closeMobileMenu);
    }
    document.addEventListener("click", (e) => {
      if (
        navLinksContainer.classList.contains("open") &&
        !navLinksContainer.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1020 && navLinksContainer.classList.contains("open")) {
        closeMobileMenu();
      }
    }, { passive: true });
  }

  if (new URLSearchParams(window.location.search).get("menu") === "open") {
    setMobileMenuOpen(true);
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const timelineEl = document.getElementById("expTimeline");
  const timelineProg = document.getElementById("timelineProgress");
  const floatingTopBtn = document.getElementById("floatingTopBtn");
  const scrollRingFill = document.getElementById("scrollRingFill");
  const RING_CIRCUMFERENCE = 2 * Math.PI * 21;

  if (floatingTopBtn) {
    floatingTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 24);
    }

    if (navProgressFill) {
      navProgressFill.style.width = `${(pct * 100).toFixed(2)}%`;
    }

    let activeId = "hero";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 145) {
        activeId = sec.getAttribute("id");
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
    if (navContactCta) {
      navContactCta.classList.toggle("active", activeId === "contact");
    }
    syncNavSlider();

    if (timelineEl && timelineProg) {
      const rect = timelineEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const ratio = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / Math.max(rect.height, 1)));
      timelineProg.style.height = `${Math.round(ratio * 100)}%`;
    }

    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle("show", scrollTop > 420);
      if (scrollRingFill) {
        scrollRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct));
      }
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     8. STAGGERED SCROLL REVEAL & ANIMATED COUNTERS
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  const counterEls = document.querySelectorAll("[data-count]");

  function animateCounter(el) {
    const target = Number(el.getAttribute("data-count")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 900;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
    counterEls.forEach(animateCounter);
  } else {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 48px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const counterObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    counterEls.forEach((el) => counterObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. SUBTLE 3D CARD HOVER TILT (Desktop Pointer Only)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. PROJECT FILTERING
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach((card) => {
        const match = cat === "all" || card.getAttribute("data-category") === cat;
        card.hidden = !match;
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. UNIFIED LIGHTBOX / ARCHITECTURE SPECS / VIDEO MODAL
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("appModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  let lastFocusedEl = null;
  let activeCertIdx = -1;

  function openModal(titleText, innerHtml) {
    if (!modal || !modalTitle || !modalContent) return;
    lastFocusedEl = document.activeElement;
    modalTitle.textContent = titleText;
    modalContent.innerHTML = innerHtml;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || !modalContent) return;
    const vid = modalContent.querySelector("video");
    if (vid) vid.pause();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modalContent.innerHTML = "";
    document.body.style.overflow = "";
    activeCertIdx = -1;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  function renderCertModal(index) {
    if (index < 0) index = CERTIFICATES.length - 1;
    if (index >= CERTIFICATES.length) index = 0;
    activeCertIdx = index;
    const cert = CERTIFICATES[activeCertIdx];
    const prevLbl = currentLang === "fa" ? "قبلی" : "← Prev";
    const nextLbl = currentLang === "fa" ? "بعدی" : "Next →";

    openModal(
      cert.title[currentLang],
      `
        <img src="${cert.img}" alt="${cert.title[currentLang]}" class="modal-cert-img">
        <div class="modal-footer-bar">
          <span style="color: var(--text-muted); font-size: 0.85rem;">${cert.meta[currentLang]}</span>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="action-link ghost" data-cert-step="-1">${prevLbl}</button>
            <button type="button" class="action-link ghost" data-cert-step="1">${nextLbl}</button>
            <a href="${cert.linkUrl}" target="_blank" rel="noopener noreferrer" class="action-link">${cert.linkLabel[currentLang]}</a>
          </div>
        </div>
      `
    );

    modalContent.querySelectorAll("[data-cert-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCertModal(activeCertIdx + Number(btn.getAttribute("data-cert-step")));
      });
    });
  }

  document.querySelectorAll("[data-cert-index]").forEach((el) => {
    el.addEventListener("click", () => renderCertModal(Number(el.getAttribute("data-cert-index"))));
  });

  document.querySelectorAll("[data-spec-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const spec = PROJECT_SPECS[btn.getAttribute("data-spec-id")];
      if (!spec) return;
      activeCertIdx = -1;
      const html = spec.sections[currentLang]
        .map(
          (s) => `
          <div class="spec-section">
            <h4 class="spec-heading">${s.heading}</h4>
            <ul class="spec-list">${s.items.map((it) => `<li>${it}</li>`).join("")}</ul>
          </div>`
        )
        .join("");
      openModal(spec.title[currentLang], html);
    });
  });

  document.querySelectorAll("[data-video-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-video-src");
      activeCertIdx = -1;
      const title =
        currentLang === "fa"
          ? "دموی گیم‌پلی پروژه JAVA (PVZ4)"
          : "PVZ4 (Java & JavaFX Remake) — Gameplay Preview";
      openModal(
        title,
        `<video class="modal-video" controls autoplay playsinline><source src="${src}" type="video/mp4"></video>`
      );
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("open")) closeModal();
      else closeMobileMenu();
    } else if (modal && modal.classList.contains("open") && activeCertIdx !== -1) {
      if (e.key === "ArrowRight") renderCertModal(activeCertIdx + 1);
      if (e.key === "ArrowLeft") renderCertModal(activeCertIdx - 1);
    }
  });

  /* ------------------------------------------------------------------------
     12. COPY EMAIL FEEDBACK
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyEmailStatus");
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", async () => {
      const email = "amirmahddiii777@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      copyStatus.textContent = currentLang === "fa" ? I18N_FA["contact.copied"] : "Copied ✓";
      setTimeout(() => {
        copyStatus.textContent = currentLang === "fa" ? I18N_FA["contact.copy"] : "Copy Email";
      }, 2200);
    });
  }
})();

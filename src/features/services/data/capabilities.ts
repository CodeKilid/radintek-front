export const capabilities = [
  {
    id: "web",
    icon: "globe",
    technologies: ["Next.js", "TypeScript", "Tailwind", "WebGL"],
    fa: {
      tab: "وب",
      eyebrow: "توسعه وب",
      title: "طراحی وب و وب‌اپلیکیشن",
      description:
        "داستان هر برند از نخستین برخورد در وب آغاز می‌شود. ما وب‌سایت‌ها و پلتفرم‌های وب را با معماری مدرن Next.js و گرافیک WebGL می‌سازیم تا هم چشم‌نواز و هم زیر یک ثانیه در دسترس باشند.",
      points: [
        "معماری رندر سمت سرور (SSR) و سرعت بارگذاری فوق‌سریع",
        "طراحی تعاملی اختصاصی، ریسپانسیو و انیمیشن‌های روان ۶۰ فریم",
        "پشتیبانی بومی دوزبانه (RTL / LTR) و پنل‌های مدیریت مدرن",
      ],
      map: "نقشه فنی وب",
    },
    en: {
      tab: "Web",
      eyebrow: "Web development",
      title: "Websites & web applications",
      description:
        "Fast, responsive websites and web platforms built around your business needs.",
      points: [
        "Scalable architecture and optimized performance",
        "Modern, responsive user interfaces",
        "Persian and English language support",
      ],
      map: "Web blueprint",
    },
  },
  {
    id: "mobile",
    icon: "mobile",
    technologies: ["Flutter", "React Native", "Android", "iOS"],
    fa: {
      tab: "موبایل",
      eyebrow: "توسعه موبایل",
      title: "اپلیکیشن‌های موبایل",
      description:
        "وقتی محصول از نمایشگر دسکتاپ به دستان کاربر منتقل می‌شود، تجربه باید بی‌وقفه باشد. اپلیکیشن‌های iOS و Android ما با عملکرد نزدیک به بومی و همگام‌سازی زنده ابری، همیشه همراه مخاطب شما هستند.",
      points: [
        "توسعه یکپارچه و روان با Flutter و React Native",
        "معماری Offline-First، نوتیفیکیشن هوشمند و APIهای رمزنگاری‌شده",
        "بهینه‌سازی مصرف باتری و آماده‌سازی کامل برای انتشار",
      ],
      map: "نقشه فنی موبایل",
    },
    en: {
      tab: "Mobile",
      eyebrow: "Mobile development",
      title: "Mobile applications",
      description:
        "A seamless experience for your users, from interface design to application development.",
      points: [
        "Development for Android and iOS",
        "Interfaces designed for mobile experiences",
        "Service integrations and smart notifications",
      ],
      map: "Mobile blueprint",
    },
  },
  {
    id: "ai",
    icon: "sparkle",
    technologies: ["Python", "FastAPI", "RAG", "LLM"],
    fa: {
      tab: "هوش مصنوعی",
      eyebrow: "راهکارهای هوشمند",
      title: "هوش مصنوعی برای کسب‌وکار",
      description:
        "در این مرحله، به نرم‌افزار یک مغز متفکر می‌دهیم. از پایپ‌لاین‌های جستجوی معنایی (RAG) روی اسناد سازمانی تا ایجنت‌های هوشمند و اتوماسیون فرآیندها، هوش مصنوعی دقیقاً منطبق بر داده‌های خصوصی شما ساخته می‌شود.",
      points: [
        "طراحی ایجنت‌های هوشمند و دستیارهای متصل به پایگاه دانش شما",
        "پایپ‌لاین‌های RAG، پردازش خودکار اسناد و ارکستراسیون LLM",
        "ایزوله‌سازی کامل داده‌ها با تمرکز بر امنیت و دقت پاسخ‌ها",
      ],
      map: "نقشه فنی هوش مصنوعی",
    },
    en: {
      tab: "AI",
      eyebrow: "Intelligent solutions",
      title: "AI for your business",
      description:
        "Intelligent tools to simplify everyday work and create new experiences for your customers.",
      points: [
        "Smart assistants and conversational interfaces",
        "Search and answers grounded in your data",
        "Automation for repetitive workflows",
      ],
      map: "AI blueprint",
    },
  },
  {
    id: "software",
    icon: "code",
    technologies: ["C# / .NET", "Node.js", "PostgreSQL", "Docker"],
    fa: {
      tab: "نرم‌افزار",
      eyebrow: "توسعه نرم‌افزار",
      title: "نرم‌افزار اختصاصی شما",
      description:
        "پشت هر تجربه ساده، یک هسته مهندسی شکست‌ناپذیر قرار دارد. ما نرم‌افزارهای دسکتاپ، بک‌اندهای پرترافیک، پلتفرم‌های SaaS و سیستم‌های سازمانی را با معماری تمیز و پایدار پیاده‌سازی می‌کنیم.",
      points: [
        "توسعه هسته‌های قدرتمند با C# / .NET، Node.js و سیستم‌های ابری",
        "نرم‌افزارهای دسکتاپ و داشبوردهای سازمانی با سطوح دسترسی دقیق",
        "معماری میکروسرویس، پایگاه داده بهینه و یکپارچه‌سازی APIها",
      ],
      map: "نقشه فنی نرم‌افزار",
    },
    en: {
      tab: "Software",
      eyebrow: "Software development",
      title: "Software built around you",
      description:
        "Custom software shaped around your business workflows, with room to grow.",
      points: [
        "Business dashboards and management tools",
        "Integrated services and data",
        "Maintainable, extensible architecture",
      ],
      map: "Software blueprint",
    },
  },
  {
    id: "seo",
    icon: "search",
    technologies: ["Core Web Vitals", "Schema", "Lighthouse"],
    fa: {
      tab: "سئو فنی",
      eyebrow: "بهینه‌سازی فنی",
      title: "زیرساختی برای بهتر دیده شدن",
      description:
        "سفر ساخت محصول زمانی کامل می‌شود که مخاطبان درست آن را پیدا کنند. ما با مهندسی دقیق Core Web Vitals، داده‌های ساختاریافته و معماری خزش استاندارد، مسیر رشد ارگانیک و پایدار در نتایج جستجو را هموار می‌کنیم.",
      points: [
        "بهینه‌سازی عمیق LCP، CLS و سرعت پاسخ‌گویی سرور",
        "پیاده‌سازی اسکیماهای JSON-LD، نقشه سایت پویا و ساختار معنایی",
        "ممیزی فنی کامل برای بیشینه شدن نرخ ایندکس و رتبه‌گیری ارگانیک",
      ],
      map: "نقشه فنی سئو",
    },
    en: {
      tab: "Technical SEO",
      eyebrow: "Technical optimization",
      title: "A foundation for visibility",
      description:
        "Improve site health and speed for a better experience and easier search engine access.",
      points: [
        "Site speed and performance optimization",
        "Site architecture and structured data",
        "Indexability audits and technical fixes",
      ],
      map: "SEO blueprint",
    },
  },
] as const;

export type CapabilityId = (typeof capabilities)[number]['id']
export type CapabilitySelection = { id: CapabilityId }

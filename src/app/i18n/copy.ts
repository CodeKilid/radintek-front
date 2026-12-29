export type Panel = "work" | "services" | "team" | "articles" | "contact" | "login";
export type Locale = "fa" | "en";

export const copy = {
  fa: {
    brand: "رادین تک",
    firstLine: "، از ایده تا",
    secondStart: "محصولی",
    highlight: "ماندگار",
    description:
      "طراحی سایت، فروشگاه اینترنتی، اپلیکیشن و وب‌اپ، همراه با راهکارهای هوش مصنوعی و بلاکچین، از ایده تا اجرا.",
    booking: "رزرو جلسه‌ی رایگان",
    start: "شروع پروژه",
    language: "Switch to English",
    menu: "منو",
    mobileMenu: "راهبری موبایل",
    close: "بستن",
    chat: "گفت‌وگو با رادینو",
    greeting: "سلام! من رادینو هستم.",
    chatPrompt: "سوالی درباره‌ی پروژه‌ت داری؟",
    process: {
      label: "چرا رادین تک؟",
      conversation: ["یک مشکل پیش آمده", "بررسی و برطرف شد ✓", "یک امکان جدید می‌خواهیم", "به نرم‌افزار اضافه شد ✓"],
      steps: [
        {
          title: "اختصاصی",
          headline: "برای کار شما ساخته می‌شود",
          description: "از قالب آماده استفاده نمی‌کنیم. نرم‌افزار با روش کار شما هماهنگ می‌شود، نه برعکس.",
        },
        {
          title: "یک تیم",
          headline: "همهٔ کار با یک تیم",
          description: "سایت، اپلیکیشن، هوش مصنوعی و سئو را یک تیم انجام می‌دهد؛ لازم نیست با چند شرکت هماهنگ شوید.",
        },
        {
          title: "همراهی",
          headline: "بعد از تحویل هم هستیم",
          description: "اگر مشکلی پیش بیاید یا امکانات جدید بخواهید، همان تیم سازنده کنار شماست.",
        },
      ],
    },
    nav: {
      home: "خانه",
      work: "نمونه‌کارها",
      services: "خدمات",
      team: "تیم ما",
      articles: "مقالات",
      contact: "تماس",
      login: "ورود",
    },
    panels: {
      work: "نمونه‌کارها به‌زودی در این بخش قرار می‌گیرند.",
      services: "طراحی سایت، فروشگاه اینترنتی، اپلیکیشن و وب‌اپ.",
      team: "با اعضای تیم رادین تک آشنا شوید.",
      articles: "مقاله‌ها به‌زودی در این بخش منتشر می‌شوند.",
      contact: "رزرو آنلاین جلسه هنوز فعال نشده است.",
      login: "ورود به حساب کاربری هنوز فعال نشده است.",
    },
  },
  en: {
    brand: "Radin Tek",
    firstLine: ", from idea",
    secondStart: "to a product",
    highlight: "built to last",
    description:
      "Websites, online stores, apps, and web apps, with AI and blockchain solutions from idea to launch.",
    booking: "Book a free call",
    start: "Start a project",
    language: "تغییر زبان به فارسی",
    menu: "Menu",
    mobileMenu: "Mobile navigation",
    close: "Close",
    chat: "Chat with Radino",
    greeting: "Hi! I’m Radino.",
    chatPrompt: "Have a question about your project?",
    process: {
      label: "Why Radin Tek?",
      conversation: ["We found an issue", "Investigated and fixed ✓", "We need a new feature", "Added to the software ✓"],
      steps: [
        {
          title: "Custom-built",
          headline: "Built for the way you work",
          description: "We build from scratch. The software adapts to the way you work.",
        },
        {
          title: "One team",
          headline: "One team handles it all",
          description: "One team handles your website, app, AI, and SEO, so you only have one company to coordinate with.",
        },
        {
          title: "Ongoing support",
          headline: "We’re here after delivery",
          description: "If something goes wrong or you need a new feature, the same team that built your software is here to help.",
        },
      ],
    },
    nav: {
      home: "Home",
      work: "Our work",
      services: "Services",
      team: "Our team",
      articles: "Articles",
      contact: "Contact",
      login: "Log in",
    },
    panels: {
      work: "Project case studies are coming soon.",
      services: "Website, online store, app, and web app design.",
      team: "Meet the people at Radin Tek.",
      articles: "Articles are coming soon.",
      contact: "Online booking is not available yet.",
      login: "Account access is not available yet.",
    },
  },
};

export type SiteCopy = (typeof copy)[Locale];

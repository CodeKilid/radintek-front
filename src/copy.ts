export type Panel = "work" | "services" | "articles" | "contact" | "login";
export type Locale = "fa" | "en";

export const copy = {
  fa: {
    firstLine: "محصول دیجیتالی که",
    secondStart: "مشتری",
    highlight: "عاشقش",
    secondEnd: "می‌شود",
    description:
      "طراحی سایت، فروشگاه اینترنتی، اپلیکیشن و وب‌اپ، با رویی کنارت، از ایده تا اجرا.",
    booking: "رزرو جلسه‌ی رایگان",
    start: "شروع پروژه",
    language: "Switch to English",
    menu: "منو",
    close: "بستن",
    chat: "گفت‌وگو با رویی",
    greeting: "سلام! من رویی‌ام.",
    chatPrompt: "سوالی درباره‌ی پروژه‌ت داری؟",
    nav: {
      work: "نمونه‌کارها",
      services: "خدمات",
      articles: "مقالات",
      contact: "تماس",
      login: "ورود",
    },
    panels: {
      work: "نمونه‌کارها به‌زودی در این بخش قرار می‌گیرند.",
      services: "طراحی سایت، فروشگاه اینترنتی، اپلیکیشن و وب‌اپ.",
      articles: "مقاله‌ها به‌زودی در این بخش منتشر می‌شوند.",
      contact: "رزرو آنلاین جلسه هنوز فعال نشده است.",
      login: "ورود به حساب کاربری هنوز فعال نشده است.",
    },
  },
  en: {
    firstLine: "Digital products",
    secondStart: "your customers",
    highlight: "fall in love",
    secondEnd: "with",
    description:
      "Websites, online stores, apps, and web apps. Rooyi is by your side from idea to launch.",
    booking: "Book a free call",
    start: "Start a project",
    language: "تغییر زبان به فارسی",
    menu: "Menu",
    close: "Close",
    chat: "Chat with Rooyi",
    greeting: "Hi! I’m Rooyi.",
    chatPrompt: "Have a question about your project?",
    nav: {
      work: "Our work",
      services: "Services",
      articles: "Articles",
      contact: "Contact",
      login: "Log in",
    },
    panels: {
      work: "Project case studies are coming soon.",
      services: "Website, online store, app, and web app design.",
      articles: "Articles are coming soon.",
      contact: "Online booking is not available yet.",
      login: "Account access is not available yet.",
    },
  },
};

export type SiteCopy = (typeof copy)[Locale];

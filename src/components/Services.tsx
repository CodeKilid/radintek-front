import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "../copy";
import { Icon } from "./Icon";
import { CapabilityArtwork } from "./CapabilityArtwork";

const capabilities = [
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

export function Services({
  locale,
  onStartProject,
}: {
  locale: Locale;
  onStartProject: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigationRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const active = capabilities[activeIndex];
  const content = active[locale];
  const isPersian = locale === "fa";

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let frame = 0;
    let stopDesktopTracking: (() => void) | undefined;
    function updateActiveSkill() {
      frame = 0;
      if (mobileQuery.matches) return;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const header = document.querySelector("header");
      const headerStyle = header ? getComputedStyle(header) : null;
      const hasPinnedHeader = headerStyle?.position === "sticky" || headerStyle?.position === "fixed";
      const stageTop = hasPinnedHeader && header
        ? Math.ceil(header.getBoundingClientRect().height + (parseFloat(headerStyle.top) || 0) + 12)
        : 12;
      stage.style.setProperty("--capability-stage-top", `${stageTop}px`);
      const travel = track.offsetHeight - stage.offsetHeight;
      const progress = travel > 0 ? (stageTop - track.getBoundingClientRect().top) / travel : 0;
      const next = Math.round(Math.max(0, Math.min(1, progress)) * (capabilities.length - 1));
      setActiveIndex(next);
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActiveSkill);
    }
    function syncNavigationMode() {
      stopDesktopTracking?.();
      stopDesktopTracking = undefined;
      if (mobileQuery.matches) return;

      const observer = new ResizeObserver(scheduleUpdate);
      if (trackRef.current) observer.observe(trackRef.current);
      if (stageRef.current) observer.observe(stageRef.current);
      const header = document.querySelector("header");
      if (header) observer.observe(header);
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);
      scheduleUpdate();
      stopDesktopTracking = () => {
        window.removeEventListener("scroll", scheduleUpdate);
        window.removeEventListener("resize", scheduleUpdate);
        observer.disconnect();
        cancelAnimationFrame(frame);
        frame = 0;
      };
    }
    mobileQuery.addEventListener("change", syncNavigationMode);
    syncNavigationMode();
    return () => {
      mobileQuery.removeEventListener("change", syncNavigationMode);
      stopDesktopTracking?.();
    };
  }, []);

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [activeIndex]);

  function scrollToSkill(index: number) {
    if (window.matchMedia("(max-width: 767px)").matches) {
      setActiveIndex(index);
      return;
    }
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const travel = track.offsetHeight - stage.offsetHeight;
    window.scrollTo({
      top: track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top) + travel * index / (capabilities.length - 1),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function handleNavigationKey(event: KeyboardEvent<HTMLElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    let next = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (next < 0) return;
    if (event.key === "ArrowDown") next += 1;
    else if (event.key === "ArrowUp") next -= 1;
    else if (event.key === "ArrowRight") next += isPersian ? -1 : 1;
    else if (event.key === "ArrowLeft") next += isPersian ? 1 : -1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = capabilities.length - 1;
    else return;
    event.preventDefault();
    next = (next + capabilities.length) % capabilities.length;
    buttons[next]?.focus({ preventScroll: true });
    scrollToSkill(next);
  }

  return (
    <section id="services" className="max-w-320 mx-auto pt-5 pb-24 scroll-mt-25 max-[768px]:pt-3 max-[768px]:pb-16" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className="flex items-center flex-wrap gap-3 text-[clamp(29px,_3.4vw,_48px)] font-black leading-[1.6] tracking-[-1px] [&>span:last-child]:text-[#7748ed] max-[768px]:gap-2 max-[768px]:text-[clamp(25px,_5.3vw,_36px)] max-[768px]:tracking-[-.6px]">
        <span className="w-10 h-[3px] me-2 rounded-[2px] bg-[#bda2ff] max-[768px]:w-5.5 max-[768px]:me-0.5" aria-hidden="true" />
        {isPersian ? <>توانمندی‌های <span>رادین‌تک</span></> : <>Code Kilid <span>capabilities</span></>}
      </h2>

      <div ref={trackRef} className="h-[calc(500svh_-_24px)] mt-12 max-[768px]:h-auto max-[768px]:mt-7">
        <div ref={stageRef} className="sticky top-[var(--capability-stage-top,_12px)] grid grid-cols-[190px_minmax(0,_1fr)] gap-6 h-[calc(90svh_-_var(--capability-stage-top,_12px)_-_12px)] max-[768px]:static max-[768px]:h-auto max-[768px]:grid-cols-[minmax(0,_1fr)] max-[768px]:gap-2.5">
          <nav ref={navigationRef} className="self-center max-h-full overflow-y-auto [scrollbar-width:none] z-15 py-3.5 px-3 border border-[#e6ddf980] rounded-[32px] bg-[#f5f2fdef] [backdrop-filter:blur(16px)] flex flex-col gap-3 m-0 [&::-webkit-scrollbar]:hidden max-[768px]:grid max-[768px]:grid-cols-5 max-[768px]:max-h-none max-[768px]:overflow-visible max-[768px]:gap-1 max-[768px]:m-0 max-[768px]:py-2 max-[768px]:px-1.5 max-[768px]:rounded-[22px]" aria-label={isPersian ? "خدمات کدکلید" : "Code Kilid services"} onKeyDown={handleNavigationKey}>
            {capabilities.map((capability, index) => (
              <button key={capability.id} id={`capability-tab-${capability.id}`} type="button" aria-current={activeIndex === index ? "step" : undefined} aria-controls="capability-panel" onClick={() => scrollToSkill(index)} className="inline-flex flex-none items-center justify-start gap-3 min-h-13.5 py-2.5 px-4 border-[1.5px] border-[#e6ddf9] rounded-[18px] bg-[#ffffff9e] text-[#514968] text-[17px] font-bold whitespace-nowrap touch-manipulation select-none [transition:background_.2s,_color_.2s,_box-shadow_.2s] [&_>_*]:pointer-events-none [&_svg]:w-[23px] [&_svg]:h-[23px] [&_svg]:shrink-0 [&_svg]:text-[#9c7ce4] hover:bg-white hover:border-[#b79bed] aria-[current=step]:border-transparent aria-[current=step]:[background:linear-gradient(160deg,_#9160ff,_#7040e7)] aria-[current=step]:text-white aria-[current=step]:shadow-[0_14px_28px_-12px_#8250e866] [&[aria-current=step]_svg]:text-white max-[1101px]:px-4.5 max-[1101px]:text-[17px] max-[768px]:flex-col max-[768px]:justify-center max-[768px]:min-w-0 max-[768px]:min-h-16 max-[768px]:py-2 max-[768px]:px-0.5 max-[768px]:text-[11px] max-[768px]:gap-1.5 max-[768px]:rounded-[15px] max-[768px]:whitespace-normal max-[768px]:[&_svg]:w-[19px] max-[768px]:[&_svg]:h-[19px] motion-reduce:transition-none">
                <Icon name={capability.icon} />
                <span className="max-[768px]:text-center max-[768px]:leading-[1.5]">{capability[locale].tab}</span>
              </button>
            ))}
          </nav>

          <section ref={panelRef} id="capability-panel" aria-labelledby="capability-title" tabIndex={0} className="flex-1 min-h-0 min-w-0 [scrollbar-width:none] grid grid-cols-[1.2fr_1fr] overflow-y-auto border-[2px] border-[#ece5fa] rounded-[36px] bg-[#ffffffdb] shadow-[0_20px_50px_-30px_#a386db50] [&::-webkit-scrollbar]:hidden max-[768px]:grid-cols-[minmax(0,_1fr)] max-[768px]:grid-rows-[max-content_max-content] max-[768px]:overflow-hidden max-[768px]:rounded-[26px]" data-skill={active.id}>
            <div className="flex flex-col min-w-0 pt-9 px-8 pb-8 [&_h3]:mt-3 [&_h3]:text-[clamp(27px,_2.7vw,_39px)] [&_h3]:font-black [&_h3]:leading-[1.5] [&_h3]:tracking-[-.8px] [&_h3]:text-balance max-[1101px]:py-7 max-[1101px]:px-6 max-[768px]:py-6 max-[768px]:px-4.5 max-[768px]:[&_h3]:text-[clamp(24px,_5.6vw,_32px)]">
              <p className="text-[#7748ed] text-[19px] font-extrabold max-[768px]:text-[16px]">{content.eyebrow}</p>
              <h3 id="capability-title">{content.title}</h3>
              <p className="mt-3.5 text-[#7c748e] text-[17px] leading-[2] max-[768px]:text-[15px]">{content.description}</p>
              <ul className="grid gap-3.5 mt-9 mb-12 text-[20px] font-medium leading-[1.6] [&_li]:flex [&_li]:items-baseline [&_li]:gap-4 [&_li::before]:content-[''] [&_li::before]:w-2.5 [&_li::before]:h-2.5 [&_li::before]:shrink-0 [&_li::before]:rounded-full [&_li::before]:bg-[#7748ed] max-[1101px]:text-[18px] max-[1101px]:mt-7 max-[1101px]:mb-9 max-[768px]:gap-3.5 max-[768px]:mt-6 max-[768px]:mb-7.5 max-[768px]:text-[17px] max-[768px]:[&_li]:gap-3 max-[768px]:[&_li::before]:w-2 max-[768px]:[&_li::before]:h-2">
                {content.points.map(point => <li key={point}>{point}</li>)}
              </ul>
              <div className="flex items-center justify-between gap-4 mt-auto pt-6.5 border-t border-t-[#ece5fa] max-[1101px]:flex-wrap max-[768px]:gap-5 max-[768px]:pt-5.5">
                <ul className="flex flex-wrap gap-[7px] [&_li]:py-1.5 [&_li]:px-3 [&_li]:border-[1.5px] [&_li]:border-[#e2d9f4] [&_li]:rounded-full [&_li]:bg-[#faf8ff] [&_li]:text-[#514968] [&_li]:font-[monospace] [&_li]:text-[12px] [&_li]:leading-[1.7] [&_li]:whitespace-nowrap" aria-label={isPersian ? "فناوری‌ها" : "Technologies"}>
                  {active.technologies.map(technology => <li key={technology}><bdi>{technology}</bdi></li>)}
                </ul>
                <button type="button" className="inline-flex items-center justify-center shrink-0 gap-[9px] min-h-13.5 py-3 px-6 border border-[#a87bff44] rounded-[21px] [background:linear-gradient(160deg,_#9460ff,_#703fe5)] text-white text-[18px] font-bold shadow-[0_14px_24px_-10px_#9a72e85c] [transition:filter_.2s] [&_svg]:w-5.5 [&_svg]:h-5.5 hover:[filter:brightness(1.08)] max-[768px]:min-h-12 max-[768px]:py-2.5 max-[768px]:px-5.5 max-[768px]:rounded-[17px] max-[768px]:text-[16px] motion-reduce:transition-none" onClick={onStartProject}>
                  <Icon name="arrow" />
                  {isPersian ? "شروع پروژه" : "Start a project"}
                </button>
              </div>
            </div>
            <div className="relative grid min-w-0 min-h-117.5 items-center bg-[#f7f2ff] [background-image:linear-gradient(#e9dcff66_1px,_transparent_1px),_linear-gradient(90deg,_#e9dcff66_1px,_transparent_1px),_radial-gradient(ellipse_at_50%_60%,_#e7d8ff88,_transparent_65%)] [background-size:34px_34px,_34px_34px,_100%_100%] max-[768px]:min-h-0 max-[768px]:max-h-90 max-[768px]:overflow-hidden">
              <span className="absolute z-1 top-6 left-6 inline-flex items-center gap-[9px] py-[7px] px-3.5 border-[1.5px] border-[#e8defc] rounded-full bg-[#f9f5ffcc] text-[#7748ed] text-[16px] font-extrabold [&_>_span]:w-2.5 [&_>_span]:h-2.5 [&_>_span]:rounded-full [&_>_span]:bg-[#7748ed] max-[768px]:top-4.5 max-[768px]:left-4.5 max-[768px]:text-[13px]"><span aria-hidden="true" />{content.map}</span>
              <CapabilityArtwork key={active.id} id={active.id} />
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

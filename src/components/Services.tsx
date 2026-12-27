import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "../copy";
import { Icon } from "./Icon";
import { CapabilityArtwork } from "./CapabilityArtwork";
import "./Services.css";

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
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(".capability-tab"));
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
    <section id="services" className="capabilities" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className="capabilities-title">
        <span className="capabilities-heading-dash" aria-hidden="true" />
        {isPersian ? <>توانمندی‌های <span>رادین‌تک</span></> : <>Code Kilid <span>capabilities</span></>}
      </h2>

      <div ref={trackRef} className="capabilities-scroll-track">
        <div ref={stageRef} className="capabilities-stage">
          <nav ref={navigationRef} className="capabilities-tabs" aria-label={isPersian ? "خدمات کدکلید" : "Code Kilid services"} onKeyDown={handleNavigationKey}>
            {capabilities.map((capability, index) => (
              <button key={capability.id} id={`capability-tab-${capability.id}`} type="button" aria-current={activeIndex === index ? "step" : undefined} aria-controls="capability-panel" onClick={() => scrollToSkill(index)} className="capability-tab">
                <Icon name={capability.icon} />
                <span className="capability-tab-label">{capability[locale].tab}</span>
              </button>
            ))}
          </nav>

          <section ref={panelRef} id="capability-panel" aria-labelledby="capability-title" tabIndex={0} className="capability-panel" data-skill={active.id}>
            <div className="capability-content">
              <p className="capability-eyebrow">{content.eyebrow}</p>
              <h3 id="capability-title">{content.title}</h3>
              <p className="capability-description">{content.description}</p>
              <ul className="capability-points">
                {content.points.map(point => <li key={point}>{point}</li>)}
              </ul>
              <div className="capability-footer">
                <ul className="capability-technologies" aria-label={isPersian ? "فناوری‌ها" : "Technologies"}>
                  {active.technologies.map(technology => <li key={technology}><bdi>{technology}</bdi></li>)}
                </ul>
                <button type="button" className="capability-start" onClick={onStartProject}>
                  <Icon name="arrow" />
                  {isPersian ? "شروع پروژه" : "Start a project"}
                </button>
              </div>
            </div>
            <div className="capability-visual">
              <span className="capability-blueprint-label"><span aria-hidden="true" />{content.map}</span>
              <CapabilityArtwork key={active.id} id={active.id} />
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

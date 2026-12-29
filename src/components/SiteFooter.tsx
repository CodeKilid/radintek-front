import radinLogo from "../assets/radin-logo-128.webp";
import type { Locale, SiteCopy } from "../app/i18n/copy";
import { Icon } from "./Icon";

const footerCopy = {
  fa: {
    navigation: "نقشهٔ سایت",
    process: "فرایند همکاری",
    team: "تیم ما",
    contact: "ارتباط با ما",
    backToTop: "بازگشت به بالا",
  },
  en: {
    navigation: "Sitemap",
    process: "Our process",
    team: "Our team",
    contact: "Get in touch",
    backToTop: "Back to top",
  },
};

export function SiteFooter({
  labels,
  locale,
}: {
  labels: SiteCopy;
  locale: Locale;
}) {
  const text = footerCopy[locale];

  return (
    <footer className="overflow-clip rounded-[clamp(24px,_3.2vw,_48px)_clamp(24px,_3.2vw,_48px)_0_0] [background:radial-gradient(ellipse_at_75%_0%,_#2b2049,_transparent_64%),_#15111f] text-[#f5f0ff] [&_h2]:mb-3 [&_h2]:text-[#cdb5ff] [&_h2]:text-[15px] [&_h2]:font-extrabold [&_nav_a]:inline-block [&_nav_a]:py-1 [&_nav_a]:text-[#e2d9ef] [&_nav_a:hover]:text-white [&_nav_a:hover]:underline [&_nav_a:hover]:[text-underline-offset:.3em] [&_a:focus-visible]:[outline-color:#cdb5ff]">
      <div className="@container w-[min(1280px,_calc(100%_-_2_*_clamp(16px,_5.5vw,_90px)))] mx-auto pt-[clamp(36px,_5vw,_76px)] pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-[clamp(72px,_6vw,_112px)]">
        <div className="grid grid-cols-[minmax(0,_1.65fr)_minmax(0,_.8fr)_minmax(0,_1fr)] gap-[clamp(24px,_5vw,_80px)] max-[641px]:grid-cols-2 max-[641px]:gap-y-6.5 max-[641px]:gap-x-4">
          <div className="[&_p]:max-w-[34ch] [&_p]:mt-[15px] [&_p]:text-[#c1b6d2] [&_p]:leading-[1.85] max-[641px]:col-span-full">
            <a href="/#intro" className="inline-flex items-center gap-3 text-[23px] font-extrabold [&_img]:flex-none [&_img]:rounded-[9px]">
              <img src={radinLogo} alt="" width="36" height="36" />
              {labels.brand}
            </a>
            <p>{labels.description}</p>
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2 id="footer-navigation">{text.navigation}</h2>
            <ul>
              <li>
                <a href="/#selected-works">{labels.nav.work}</a>
              </li>
              <li>
                <a href="/#services">{labels.nav.services}</a>
              </li>
              <li>
                <a href="/#process">{text.process}</a>
              </li>
              <li>
                <a href="/#team">{text.team}</a>
              </li>
            </ul>
          </nav>

          <div>
            <h2>{text.contact}</h2>
            <a href="/#project-configurator" className="inline-flex min-h-11 items-center gap-2 py-2 px-3.5 rounded-[12px] bg-[#e1d3ff] text-[#25173f] font-extrabold hover:bg-[#f2eaff]">
              {labels.start}
              <Icon name="up" className="size-4 shrink-0 rtl:-scale-x-100" />
            </a>
          </div>
        </div>

        <div className="[&_a:hover]:text-white [&_a:hover]:underline [&_a:hover]:[text-underline-offset:.3em] flex flex-wrap justify-between items-center gap-y-2.5 gap-x-6 mt-[clamp(28px,_4vw,_60px)] py-[15px] border-t border-t-[#ffffff24] text-[#c1b6d2] text-[14px] [&_small]:[font-size:inherit] [&_a]:inline-flex [&_a]:min-h-7 [&_a]:items-center [&_a]:gap-2">
          <small dir="ltr">
            © {new Date().getFullYear()} {labels.brand}
          </small>
          <a href="#top">
            {text.backToTop}
            <Icon name="arrow" className="size-4 -rotate-90" />
          </a>
        </div>

        <div className="mt-[clamp(16px,_3vw,_44px)] [background-image:linear-gradient(180deg,_#705691_4%,_#4a365f_48%,_#251a34_91%)] bg-clip-text text-transparent font-poppins text-[22cqi] font-extrabold tracking-[-.045em] leading-[.96] text-center whitespace-nowrap select-none [&_span]:text-[#a982fa]" dir="ltr" aria-hidden="true">
          radintek<span>.</span>
        </div>
      </div>
    </footer>
  );
}

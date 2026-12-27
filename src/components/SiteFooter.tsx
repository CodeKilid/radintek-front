import radinLogo from "../assets/radin-logo-128.webp";
import type { Locale, SiteCopy } from "../copy";
import { Icon } from "./Icon";
import "./SiteFooter.css";

const footerCopy = {
  fa: {
    navigation: "نقشهٔ سایت",
    process: "فرایند همکاری",
    contact: "ارتباط با ما",
    backToTop: "بازگشت به بالا",
  },
  en: {
    navigation: "Sitemap",
    process: "Our process",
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
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <a href="#intro" className="site-footer-brand-link">
              <img src={radinLogo} alt="" width="36" height="36" />
              {labels.brand}
            </a>
            <p>{labels.description}</p>
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2 id="footer-navigation">{text.navigation}</h2>
            <ul>
              <li>
                <a href="#selected-works">{labels.nav.work}</a>
              </li>
              <li>
                <a href="#services">{labels.nav.services}</a>
              </li>
              <li>
                <a href="#process">{text.process}</a>
              </li>
            </ul>
          </nav>

          <div>
            <h2>{text.contact}</h2>
            <a href="#project-configurator" className="site-footer-cta">
              {labels.start}
              <Icon name="up" className="size-4 shrink-0 rtl:-scale-x-100" />
            </a>
          </div>
        </div>

        <div className="site-footer-meta">
          <small dir="ltr">
            © {new Date().getFullYear()} {labels.brand}
          </small>
          <a href="#intro">
            {text.backToTop}
            <Icon name="arrow" className="size-4 -rotate-90" />
          </a>
        </div>

        <div className="site-footer-wordmark" dir="ltr" aria-hidden="true">
          radintek<span>.</span>
        </div>
      </div>
    </footer>
  );
}

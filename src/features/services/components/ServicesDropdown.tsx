import type { Locale, Panel } from '../../../app/i18n/copy'
import { Icon } from '../../../components/Icon'
import type { CapabilityId } from '../data/capabilities'

const serviceCards = [
  { icon: 'bag', capability: 'web', fa: ['طراحی سایت فروشگاهی', 'فروشگاه سریع با پنل مدیریت و درگاه'], en: ['Online store design', 'Fast storefronts with an admin panel and payments'] },
  { icon: 'browser', capability: 'web', fa: ['طراحی سایت شرکتی', 'دوزبانه، رسمی و سئوشده'], en: ['Corporate website design', 'Bilingual business sites optimized for search'] },
  { icon: 'mobile', capability: 'mobile', fa: ['اپلیکیشن و وب‌اپ', 'PWA، نوتیفیکیشن و پنل اختصاصی'], en: ['Apps and web apps', 'PWAs, notifications, and custom dashboards'] },
  { icon: 'pen', capability: 'web', fa: ['طراحی UI/UX', 'دیزاین‌سیستم و پروتوتایپ تعاملی'], en: ['UI/UX design', 'Design systems and interactive prototypes'] },
  { icon: 'chip', capability: 'ai', fa: ['هوش مصنوعی و چت‌بات', 'دستیار هوشمند و اتوماسیون'], en: ['AI and chatbots', 'Intelligent assistants and automation'] },
  { icon: 'grid', capability: 'software', fa: ['سیستم مدیریت ERP', 'انبار، پرسنل، حقوق و گزارش'], en: ['ERP systems', 'Inventory, staff, payroll, and reporting'] },
  { icon: 'trend', capability: 'seo', fa: ['سئو سایت', 'سئوی فنی و محتوایی'], en: ['Website SEO', 'Technical and content SEO'] },
  { icon: 'pin', capability: 'web', fa: ['طراحی سایت در تهران', 'جلسه‌ی حضوری و پشتیبانی نزدیک'], en: ['Web design in Tehran', 'In-person meetings and local support'] },
] as const

const dropdownCopy = {
  fa: {
    more: 'بیشتر',
    all: 'همه‌ی خدمات',
    dogi: 'دوگی',
    dogiDescription: 'اکوسیستم هوشمند حیوانات خانگی',
    winsDescription: 'برنامه‌ی ۴۰ روزه‌ی رشد شخصی',
    estimateLabel: 'پروژه‌ات رو بگو',
    estimate: 'برآورد هزینه‌ی رایگان',
    estimateDetails: 'جلسه‌ی ۳۰ دقیقه‌ای · بدون تعهد',
  },
  en: {
    more: 'More',
    all: 'All services',
    dogi: 'Dogi',
    dogiDescription: 'A smart ecosystem for pets',
    winsDescription: 'A 40-day personal growth program',
    estimateLabel: 'Tell us about your project',
    estimate: 'Get a free estimate',
    estimateDetails: '30-minute call · No commitment',
  },
}

const arrowClass = 'size-3 shrink-0 rtl:-scale-x-100'
const productClass = 'flex min-h-[76px] items-center gap-3 rounded-[20px] border border-white/85 bg-white/35 p-2.5'

type ServicesDropdownProps = {
  locale: Locale
  open: boolean
  onSelectService: (capability: CapabilityId) => void
  onOpenPanel: (panel: Panel) => void
}

export function ServicesDropdown({ locale, open, onSelectService, onOpenPanel }: ServicesDropdownProps) {
  const text = dropdownCopy[locale]

  return (
    <div id="services-dropdown" className={`${open ? 'grid' : 'hidden'} gap-3 rounded-[24px] border border-white/90 bg-white/90 bg-[radial-gradient(ellipse_at_55%_48%,#d9d3e9_0%,#eee9fb99_38%,transparent_72%)] p-3 shadow-[0_24px_70px_-20px_#5940b457] backdrop-blur-2xl lg:absolute lg:left-1/2 lg:top-full lg:mt-3 lg:max-h-[calc(100dvh-6.5rem)] lg:w-[min(83rem,calc(100vw-2.5rem))] lg:-translate-x-1/2 lg:grid-cols-[minmax(0,1fr)_minmax(13rem,22.5%)] lg:overflow-y-auto lg:overscroll-contain lg:rounded-[30px] lg:p-[18px]`}>
      <ul className="grid grid-cols-2 content-start gap-2 sm:gap-3 lg:grid-cols-4">
        {serviceCards.map(({ icon, capability, [locale]: [title, description] }) => (
          <li key={icon} className="min-w-0">
            <button type="button" onClick={() => onSelectService(capability)} aria-label={title} className="flex h-full w-full flex-col items-start gap-1.5 rounded-[20px] border border-white/90 bg-linear-to-b from-white/65 to-white/10 p-3 text-start hover:bg-white/85 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#6550ea] lg:min-h-[161px] lg:p-4">
              <span className="mb-1 grid size-10 shrink-0 place-items-center rounded-[13px] border border-white bg-white/80 text-[#6550ff] shadow-[0_9px_15px_-8px_#6550db66] lg:size-11">
                <Icon name={icon} className="size-5" />
              </span>
              <span className="text-sm leading-snug font-bold text-ink lg:text-[15px]">{title}</span>
              <span className="text-xs leading-relaxed text-muted">{description}</span>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1 pt-0.5 text-xs font-bold text-[#644ce0]">
                {text.more}<Icon name="arrow" className={arrowClass} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="grid content-start gap-2.5">
        <p lang="en" className="px-1 pt-1.5 font-mono text-[10px] tracking-[.13em] text-[#5b43e6]">OUR PRODUCTS</p>
        <ul className="grid gap-2 sm:max-lg:grid-cols-2">
          <li className={productClass}>
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ff561f] text-white shadow-[0_8px_12px_-5px_#3d231e55]">
              <Icon name="dog" className="size-7" />
            </span>
            <div>
              <p className="text-sm font-extrabold">{text.dogi}</p>
              <p className="mt-1 text-xs text-muted">{text.dogiDescription}</p>
            </div>
          </li>
          <li className={productClass}>
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#4d8b73] to-[#0c2119] text-white shadow-[0_8px_12px_-5px_#14251e66]">
              <span className="grid size-8 place-items-center rounded-full border border-dashed border-white/70 font-mono text-xs font-bold">40</span>
            </span>
            <div>
              <p className="text-sm font-extrabold"><bdi lang="en" dir="ltr">40 Wins</bdi></p>
              <p className="mt-1 text-xs text-muted">{text.winsDescription}</p>
            </div>
          </li>
        </ul>
        <button type="button" onClick={() => onOpenPanel('contact')} className="grid min-h-[124px] content-center gap-2 rounded-[20px] border border-white/45 bg-linear-to-br from-[#7b69ed] to-[#7260db] p-4 text-start text-white shadow-[0_14px_23px_-10px_#6249c9b3] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6550ea]">
          <span className="text-xs text-white/90">{text.estimateLabel}</span>
          <span className="inline-flex items-center gap-1.5 text-base font-extrabold">{text.estimate}<Icon name="arrow" className={arrowClass} /></span>
          <span className="text-xs text-white/90">{text.estimateDetails}</span>
        </button>
        <button type="button" onClick={() => onOpenPanel('services')} className="flex min-h-8 items-center justify-center gap-1 rounded-lg text-xs font-extrabold text-[#5b43e6] hover:bg-[#6550ea]/10 focus-visible:outline-2 focus-visible:outline-[#6550ea]">
          {text.all}<Icon name="arrow" className={arrowClass} />
        </button>
      </div>
    </div>
  )
}

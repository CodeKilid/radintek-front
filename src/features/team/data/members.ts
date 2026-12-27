import referencePortraits from '../../../assets/team/reference-portraits.png'
import type { Locale } from '../../../app/i18n/copy'

type LocalizedText = Record<Locale, string>

export type TeamMember = {
  id: string
  name: LocalizedText
  role: LocalizedText
  description: LocalizedText
  image: { src: string; position?: string; size?: string }
}

// Sample profiles: replace with the team's real names, bios, and photos.
// Reference portraits are cropped in CSS. For an individual photo, use
// image: { src: '/team/person.webp' } without position or size.
function referencePortrait(centerX: number, centerY: number): TeamMember['image'] {
  const diameter = 176
  return {
    src: referencePortraits,
    position: `${(centerX - diameter / 2) / (1536 - diameter) * 100}% ${(centerY - diameter / 2) / (1024 - diameter) * 100}%`,
    size: `${1536 / diameter * 100}% auto`,
  }
}

export const members: TeamMember[] = [
  {
    id: 'design',
    name: { fa: 'نگار احمدی', en: 'Negar Ahmadi' },
    role: { fa: 'طراح UI/UX', en: 'UI/UX designer' },
    description: {
      fa: 'از شناخت کاربر تا آخرین جزئیات رابط؛ تجربه‌هایی ساده و دلنشین برای آدم‌ها طراحی می‌کند.',
      en: 'Turns user insights into thoughtful interfaces, making every interaction feel simple and natural.',
    },
    image: referencePortrait(1167, 560),
  },
  {
    id: 'product',
    name: { fa: 'آرمان رضایی', en: 'Arman Rezaei' },
    role: { fa: 'مدیر محصول', en: 'Product manager' },
    description: {
      fa: 'ایده‌ها را به مسیر روشن محصول تبدیل می‌کند و کنار تیم می‌ماند تا هر قدم به نیاز واقعی کاربر برسد.',
      en: 'Connects big ideas to real user needs, keeping the team focused from the first sketch to launch.',
    },
    image: referencePortrait(1039, 782),
  },
  {
    id: 'blockchain',
    name: { fa: 'مریم کریمی', en: 'Maryam Karimi' },
    role: { fa: 'توسعه‌دهنده بلاکچین', en: 'Blockchain developer' },
    description: {
      fa: 'با دقت در جزئیات و نگاه به آینده، قراردادهای هوشمند و راهکارهای غیرمتمرکز می‌سازد.',
      en: 'Builds carefully considered smart contracts and decentralized products with an eye on what comes next.',
    },
    image: referencePortrait(497, 782),
  },
  {
    id: 'ai',
    name: { fa: 'امیر حسینی', en: 'Amir Hosseini' },
    role: { fa: 'مهندس هوش مصنوعی', en: 'AI engineer' },
    description: {
      fa: 'از دل داده‌ها راه‌حل پیدا می‌کند و هوش مصنوعی را به ابزاری کاربردی برای مسائل روزمره تبدیل می‌کند.',
      en: 'Finds possibilities in data and turns machine learning into useful solutions for everyday challenges.',
    },
    image: referencePortrait(367, 560),
  },
  {
    id: 'frontend',
    name: { fa: 'سارا محمدی', en: 'Sara Mohammadi' },
    role: { fa: 'توسعه‌دهنده فرانت‌اند', en: 'Frontend developer' },
    description: {
      fa: 'طرح‌ها را به تجربه‌های زنده و روان تبدیل می‌کند؛ با علاقه به جزئیات، دسترس‌پذیری و کد تمیز.',
      en: 'Brings designs to life with fluid, accessible experiences and a love for the little details.',
    },
    image: referencePortrait(497, 340),
  },
  {
    id: 'backend',
    name: { fa: 'علی مرادی', en: 'Ali Moradi' },
    role: { fa: 'توسعه‌دهنده بک‌اند', en: 'Backend developer' },
    description: {
      fa: 'پشت صحنهٔ محصولات را می‌سازد؛ سرویس‌هایی منظم و قابل اتکا که همراه کسب‌وکار رشد می‌کنند.',
      en: 'Builds the reliable services behind the scenes, giving every product a solid foundation to grow.',
    },
    image: referencePortrait(1039, 340),
  },
]

export const teamCopy = {
  fa: {
    titleStart: 'با تیم', brand: 'رادین تک', titleEnd: 'آشنا شوید',
    subtitle: 'تخصص‌های متفاوت، یک هدف مشترک؛ ساختن ایده‌های بزرگ شما.',
    hint: 'برای آشنایی بیشتر، روی هر تصویر مکث کنید یا بزنید.',
    pause: 'توقف حرکت', resume: 'ادامهٔ حرکت', close: 'بستن معرفی',
    together: 'ایدهٔ بعدی را با هم بسازیم', people: 'اعضای تیم رادین تک',
  },
  en: {
    titleStart: 'Meet the minds at', brand: 'Radin Tek', titleEnd: '',
    subtitle: 'Different talents. One shared purpose. Bringing your next big idea to life.',
    hint: 'Hover over or tap a face to get to know us.',
    pause: 'Pause orbit', resume: 'Resume orbit', close: 'Close profile',
    together: 'Let’s build your next idea', people: 'The Radin Tek team',
  },
} satisfies Record<Locale, Record<string, string>>

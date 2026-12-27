import type { Locale } from '../../../app/i18n/copy'
import developerOne from '../../../assets/team/alireza-black-hoodie-full.svg'
import developerTwo from '../../../assets/team/friend-blue-hoodie-full.svg'

type LocalizedText = Record<Locale, string>

export type TeamMember = {
  id: string
  name: LocalizedText
  role: LocalizedText
  description: LocalizedText
  image?: { src: string; position?: string }
}

// Sample profiles: replace with the team's real names, bios, and photos.
// Add image: { src: '/team/person.webp' } to use an individual photo.
// Members without a photo use the built-in portrait placeholder.

export const members: TeamMember[] = [
  {
    id: 'design',
    name: { fa: 'نگار احمدی', en: 'Negar Ahmadi' },
    role: { fa: 'طراح UI/UX', en: 'UI/UX designer' },
    description: {
      fa: 'از شناخت کاربر تا آخرین جزئیات رابط؛ تجربه‌هایی ساده و دلنشین برای آدم‌ها طراحی می‌کند.',
      en: 'Turns user insights into thoughtful interfaces, making every interaction feel simple and natural.',
    },
  },
  {
    id: 'product',
    name: { fa: 'آرمان رضایی', en: 'Arman Rezaei' },
    role: { fa: 'مدیر محصول', en: 'Product manager' },
    description: {
      fa: 'ایده‌ها را به مسیر روشن محصول تبدیل می‌کند و کنار تیم می‌ماند تا هر قدم به نیاز واقعی کاربر برسد.',
      en: 'Connects big ideas to real user needs, keeping the team focused from the first sketch to launch.',
    },
  },
  {
    id: 'blockchain',
    name: { fa: 'مریم کریمی', en: 'Maryam Karimi' },
    role: { fa: 'توسعه‌دهنده بلاکچین', en: 'Blockchain developer' },
    description: {
      fa: 'با دقت در جزئیات و نگاه به آینده، قراردادهای هوشمند و راهکارهای غیرمتمرکز می‌سازد.',
      en: 'Builds carefully considered smart contracts and decentralized products with an eye on what comes next.',
    },
  },
  {
    id: 'ai',
    name: { fa: 'امیر حسینی', en: 'Amir Hosseini' },
    role: { fa: 'مهندس هوش مصنوعی', en: 'AI engineer' },
    description: {
      fa: 'از دل داده‌ها راه‌حل پیدا می‌کند و هوش مصنوعی را به ابزاری کاربردی برای مسائل روزمره تبدیل می‌کند.',
      en: 'Finds possibilities in data and turns machine learning into useful solutions for everyday challenges.',
    },
  },
  {
    id: 'frontend',
    image: { src: developerOne },
    name: { fa: 'سارا محمدی', en: 'Sara Mohammadi' },
    role: { fa: 'توسعه‌دهنده فرانت‌اند', en: 'Frontend developer' },
    description: {
      fa: 'طرح‌ها را به تجربه‌های زنده و روان تبدیل می‌کند؛ با علاقه به جزئیات، دسترس‌پذیری و کد تمیز.',
      en: 'Brings designs to life with fluid, accessible experiences and a love for the little details.',
    },
  },
  {
    id: 'backend',
    image: { src: developerTwo },
    name: { fa: 'علی مرادی', en: 'Ali Moradi' },
    role: { fa: 'توسعه‌دهنده بک‌اند', en: 'Backend developer' },
    description: {
      fa: 'پشت صحنهٔ محصولات را می‌سازد؛ سرویس‌هایی منظم و قابل اتکا که همراه کسب‌وکار رشد می‌کنند.',
      en: 'Builds the reliable services behind the scenes, giving every product a solid foundation to grow.',
    },
  },
]

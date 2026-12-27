import type { Locale } from '../../../app/i18n/copy'
import developerOne from '../../../assets/team/developer1.webp'
import developerTwo from '../../../assets/team/develper2.webp'
import projectManager from '../../../assets/team/project-manager.webp'
import uiUxManager from '../../../assets/team/ui-ux-manager.webp'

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
    image: { src: uiUxManager, position: 'center top' },
    name: { fa: 'امیرعباس قربانی', en: 'Amirabbas Ghorbani' },
    role: { fa: 'مدیر طراحی UI/UX', en: 'UI/UX manager' },
    description: {
      fa: 'از شناخت کاربر تا هماهنگی تیم طراحی؛ تجربه‌های یکپارچه و کاربردی را از ایده تا اجرا هدایت می‌کند.',
      en: 'Guides the design process from user research to delivery, keeping the team focused on clear and consistent experiences.',
    },
  },
  {
    id: 'product',
    image: { src: projectManager },
    name: { fa: 'مهدی یدالهی', en: 'Mehdi Yadollahi' },
    role: { fa: 'مدیر پروژه', en: 'Project manager' },
    description: {
      fa: 'برنامه‌ریزی، هماهنگی تیم و پیگیری مسیر اجرا را بر عهده دارد تا پروژه با کیفیت و در زمان مشخص پیش برود.',
      en: 'Coordinates the team, plans the work, and keeps delivery moving with a clear focus on quality and timelines.',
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
    name: { fa: 'علیرضا علی زاده', en: 'Alireza Alizadeh' },
    role: { fa: 'توسعه‌دهنده فرانت‌اند', en: 'Frontend developer' },
    description: {
      fa: 'طرح‌ها را به تجربه‌های زنده و روان تبدیل می‌کند؛ با علاقه به جزئیات، دسترس‌پذیری و کد تمیز.',
      en: 'Brings designs to life with fluid, accessible experiences and a love for the little details.',
    },
  },
  {
    id: 'backend',
    image: { src: developerTwo },
    name: { fa: 'علی الهی', en: 'Ali Elahi' },
    role: { fa: 'توسعه‌دهنده بک‌اند', en: 'Backend developer' },
    description: {
      fa: 'پشت صحنهٔ محصولات را می‌سازد؛ سرویس‌هایی منظم و قابل اتکا که همراه کسب‌وکار رشد می‌کنند.',
      en: 'Builds the reliable services behind the scenes, giving every product a solid foundation to grow.',
    },
  },
]

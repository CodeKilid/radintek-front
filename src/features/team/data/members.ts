import type { Locale } from '../../../app/i18n/copy'
import aiExpert from '../../../assets/team/ai-expert.jpg'
import developerOne from '../../../assets/team/developer1.webp'
import developerTwo from '../../../assets/team/develper2.webp'
import projectManager from '../../../assets/team/project-manager.jpg'
import techLead from '../../../assets/team/tech-lead.jpg'
import uiUxManager from '../../../assets/team/ui-ux-manager.webp'

type LocalizedText = Record<Locale, string>

export type TeamMember = {
  id: string
  name: LocalizedText
  role: LocalizedText
  description: LocalizedText
  image?: { src: string; position?: string }
}

// Team profiles and localized role descriptions.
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
    image: { src: projectManager, position: 'center top' },
    name: { fa: 'مهدی یدالهی', en: 'Mehdi Yadollahi' },
    role: { fa: 'مدیر پروژه', en: 'Project manager' },
    description: {
      fa: 'برنامه‌ریزی، هماهنگی تیم و پیگیری مسیر اجرا را بر عهده دارد تا پروژه با کیفیت و در زمان مشخص پیش برود.',
      en: 'Coordinates the team, plans the work, and keeps delivery moving with a clear focus on quality and timelines.',
    },
  },
  {
    id: 'technical-manager',
    image: { src: techLead, position: 'center top' },
    name: { fa: 'نادر یدالهی', en: 'Nader Yadollahi' },
    role: { fa: 'مدیر فنی', en: 'Technical manager' },
    description: {
      fa: 'مسیر فنی پروژه‌ها را هدایت می‌کند و بر معماری نرم‌افزار، کیفیت اجرا و هماهنگی تیم توسعه نظارت دارد.',
      en: 'Guides technical decisions, software architecture, and development quality while keeping the engineering team aligned.',
    },
  },
  {
    id: 'ai-expert',
    image: { src: aiExpert, position: 'center top' },
    name: { fa: 'امیر رضا یعقوبی', en: 'Amir Reza Yaghoubi' },
    role: { fa: 'متخصص هوش مصنوعی', en: 'AI expert' },
    description: {
      fa: 'راهکارهای هوش مصنوعی را از ایده تا اجرا توسعه می‌دهد؛ با تمرکز بر کاربردهای عملی، تحلیل داده و خودکارسازی فرایندها.',
      en: 'Develops AI solutions from concept to delivery, focusing on practical applications, data analysis, and workflow automation.',
    },
  },
  {
    id: 'frontend',
    image: { src: developerOne },
    name: { fa: 'علیرضا علی زاده', en: 'Alireza Alizadeh' },
    role: { fa: 'مهندس نرم‌افزار', en: 'Software engineer' },
    description: {
      fa: 'طرح‌ها را به تجربه‌های زنده و روان تبدیل می‌کند؛ با علاقه به جزئیات، دسترس‌پذیری و کد تمیز.',
      en: 'Brings designs to life with fluid, accessible experiences and a love for the little details.',
    },
  },
  {
    id: 'backend',
    image: { src: developerTwo },
    name: { fa: 'علی الهی', en: 'Ali Elahi' },
    role: { fa: 'مهندس نرم‌افزار', en: 'Software engineer' },
    description: {
      fa: 'پشت صحنهٔ محصولات را می‌سازد؛ سرویس‌هایی منظم و قابل اتکا که همراه کسب‌وکار رشد می‌کنند.',
      en: 'Builds the reliable services behind the scenes, giving every product a solid foundation to grow.',
    },
  },
]

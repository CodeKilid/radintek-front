import kayar1 from '../../../assets/projects/kayar1.svg'
import kayar2 from '../../../assets/projects/kayar2.svg'
import easy1 from '../../../assets/projects/easysurprise1.png'
import easy2 from '../../../assets/projects/easysurprise2.png'
import easy3 from '../../../assets/projects/easysurprise3.png'
import easy4 from '../../../assets/projects/easysurprise4.png'
import plako from '../../../assets/projects/plako1.jpg'
import code1 from '../../../assets/projects/codekilidcourse1.svg'
import code2 from '../../../assets/projects/codekilidcourse2.svg'
import estate1 from '../../../assets/projects/realstate1.png'
import estate2 from '../../../assets/projects/realstate2.png'
import estate3 from '../../../assets/projects/realstate3.png'
import estate4 from '../../../assets/projects/realstate4.png'
import estate5 from '../../../assets/projects/realstate5.png'

export const projects = [
  { id: 'codekilid', category: 'academy', fa: 'دوره‌های کد کلید', en: 'Code Kilid courses', images: [code2, code1], faDescription: 'طراحی صفحات دوره‌های آموزشی کد کلید در دسکتاپ و موبایل.', enDescription: 'Desktop and mobile course page designs for Code Kilid.' },
  { id: 'easy', category: 'app', fa: 'ایزی سورپرایز', en: 'Easy Surprise', images: [easy3, easy1, easy2, easy4], faDescription: 'طراحی صفحات و پنل مدیریت ایزی سورپرایز.', enDescription: 'Page designs and the administration dashboard for Easy Surprise.' },
  { id: 'plako', category: 'app', fa: 'پلاکو؛ دستیار هوشمند املاک', en: 'Plako · Real estate assistant', images: [plako], faDescription: 'رابط گفت‌وگو با دستیار هوشمند املاک پلاکو در مشاورینو.', enDescription: 'The conversational interface for Plako, Moshaverino’s real estate assistant.' },
  { id: 'kayar', category: 'app', fa: 'کایار', en: 'Kayar', images: [kayar2, kayar1], faDescription: 'پیش‌نمایش طراحی صفحات کایار.', enDescription: 'A preview of the Kayar page designs.' },
  { id: 'moshaverino', category: 'app', fa: 'مشاورینو', en: 'Moshaverino', images: [estate5, estate2, estate1, estate4, estate3], faDescription: 'طراحی صفحات و پنل مشاورینو برای مدیریت فایل‌های ملک و درخواست‌های مشتریان.', enDescription: 'Page and dashboard designs for managing property listings and customer requests in Moshaverino.' },
] as const

export type Project = (typeof projects)[number]

export const projectCopy = {
  fa: { title: 'کارهایی که به آن‌ها افتخار می‌کنیم', all: 'مشاهدهٔ همهٔ پروژه‌ها', close: 'بستن پیش‌نمایش پروژه', preview: 'پیش‌نمایش پروژه', contact: 'شما هم پروژه‌ای در ذهن دارید؟', action: 'درباره پروژه‌تان صحبت کنیم', categories: { app: 'وب‌اپ و پلتفرم', store: 'فروشگاه آنلاین', brand: 'برند', health: 'درمانی', academy: 'آموزشی' } },
  en: { title: 'Work we’re proud of', all: 'See all projects', close: 'Close project preview', preview: 'Project preview', contact: 'Have a project in mind?', action: 'Let’s talk about your project', categories: { app: 'Web app & platform', store: 'Online store', brand: 'Brand', health: 'Healthcare', academy: 'Education' } },
}

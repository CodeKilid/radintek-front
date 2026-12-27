export const services = [
  { id: 'web', fa: ['طراحی وب و وب‌اپلیکیشن', 'طراحی و توسعه وب‌سایت و وب‌اپلیکیشن'], en: ['Web & web applications', 'Website and web application design and development'] },
  { id: 'mobile', fa: ['اپلیکیشن موبایل', 'طراحی و توسعه اپلیکیشن اندروید و iOS'], en: ['Mobile applications', 'Android and iOS application design and development'] },
  { id: 'ai', fa: ['هوش مصنوعی اختصاصی', 'طراحی مدل‌ها و راهکارهای هوش مصنوعی'], en: ['Custom AI solutions', 'AI models, assistants, and intelligent workflows'] },
  { id: 'software', fa: ['نرم‌افزار سازمانی', 'سیستم‌های داخلی و مدیریت فرایندها'], en: ['Business software', 'Internal systems and workflow management'] },
  { id: 'seo', fa: ['سئو فنی و رشد', 'بهینه‌سازی فنی و افزایش دیده‌شدن'], en: ['Technical SEO & growth', 'Technical optimization and improved visibility'] },
] as const

export const scales = [
  { id: 'mvp', fa: ['نسخه اولیه (MVP)', 'نسخه اولیه برای اعتبارسنجی ایده'], en: ['MVP', 'An initial release to validate your idea'] },
  { id: 'business', fa: ['محصول تجاری', 'نسخه کامل با قابلیت‌های تجاری'], en: ['Business product', 'A full product with commercial features'] },
  { id: 'enterprise', fa: ['سازمانی', 'راهکار مقیاس‌پذیر برای سازمان‌ها'], en: ['Enterprise', 'A scalable solution for your organization'] },
] as const

export const modules = [
  { id: 'assistant', fa: 'دستیار هوشمند', en: 'AI assistant' },
  { id: 'admin', fa: 'پنل مدیریت', en: 'Admin dashboard' },
  { id: 'payments', fa: 'درگاه پرداخت', en: 'Payments' },
  { id: 'bilingual', fa: 'دوزبانه', en: 'Bilingual' },
  { id: 'api', fa: 'یکپارچه‌سازی API', en: 'API integration' },
  { id: 'design', fa: 'طراحی UI/UX', en: 'UI/UX design' },
] as const

export const timelines = [
  { id: 'urgent', fa: 'فوری', en: 'Urgent' },
  { id: 'standard', fa: 'استاندارد', en: 'Standard' },
  { id: 'flexible', fa: 'منعطف', en: 'Flexible' },
] as const

export const budgets = [
  { id: 'estimate', fa: 'نیاز به برآورد', en: 'Need an estimate' },
  { id: 'startup', fa: 'استارتاپ', en: 'Startup' },
  { id: 'business', fa: 'تجاری', en: 'Business' },
  { id: 'enterprise', fa: 'سازمانی', en: 'Enterprise' },
] as const

export const labels = {
  fa: {
    eyebrow: 'شروع پروژه', title: 'پیکربندی و سفارش', accent: 'نرم‌افزار', description: 'نیازهای پروژه‌تان را مشخص کنید تا پیشنهاد فنی مناسب دریافت کنید.',
    steps: ['انتخاب سرویس‌ها', 'مقیاس محصول', 'ماژول‌های تکمیلی', 'زمان‌بندی و بودجه', 'مشخصات تماس'],
    summary: 'خلاصه درخواست', proposal: 'پیشنهاد فنی پروژه', service: 'سرویس', scale: 'مقیاس', timeline: 'زمان‌بندی', budget: 'بودجه', selectedModules: 'ماژول‌های انتخاب‌شده',
    path: 'مسیر پیشنهادی', phases: ['تحلیل نیازها', 'طراحی و توسعه', 'آزمایش و تحویل'],
    timelineLabel: 'زمان‌بندی اجرا', budgetLabel: 'نوع بودجه', fullName: 'نام و نام خانوادگی', contact: 'شماره تماس یا ایمیل', brief: 'شرح کوتاه پروژه',
    namePlaceholder: 'نام و نام خانوادگی خود را وارد کنید', contactPlaceholder: 'شماره تماس یا ایمیل خود را وارد کنید', briefPlaceholder: 'توضیحی کوتاه درباره نیازها، اهداف و جزئیات کلی پروژه بنویسید…',
    submit: 'ورود و ثبت درخواست پروژه', loginHint: 'ثبت درخواست فقط برای کاربران واردشده امکان‌پذیر است.',
    noServices: 'انتخاب نشده', noModules: 'ماژولی انتخاب نشده است.', serviceError: 'حداقل یک سرویس برای پروژه انتخاب کنید.', contactError: 'یک شماره تماس یا ایمیل معتبر وارد کنید.', required: 'الزامی',
  },
  en: {
    eyebrow: 'Start a project', title: 'Configure your next', accent: 'software project', description: 'Tell us what your project needs so we can shape the right technical proposal.',
    steps: ['Choose your services', 'Product scale', 'Additional modules', 'Timeline & budget', 'Contact details'],
    summary: 'Request summary', proposal: 'Your project brief', service: 'Services', scale: 'Scale', timeline: 'Timeline', budget: 'Budget', selectedModules: 'Selected modules',
    path: 'Suggested approach', phases: ['Requirements analysis', 'Design & development', 'Testing & delivery'],
    timelineLabel: 'Delivery timeline', budgetLabel: 'Budget type', fullName: 'Full name', contact: 'Phone number or email', brief: 'A short project description',
    namePlaceholder: 'Enter your full name', contactPlaceholder: 'Enter your phone number or email', briefPlaceholder: 'Describe your needs, goals, and the main details of your project…',
    submit: 'Log in to submit your project', loginHint: 'Project requests are available to signed-in users.',
    noServices: 'Not selected', noModules: 'No additional modules selected.', serviceError: 'Choose at least one service for your project.', contactError: 'Enter a valid phone number or email address.', required: 'required',
  },
} as const

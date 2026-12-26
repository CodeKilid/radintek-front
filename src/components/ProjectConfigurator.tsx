import { useState, type FormEvent } from 'react'
import type { Locale } from '../copy'
import './ProjectConfigurator.css'

const services = [
  { id: 'web', fa: ['طراحی وب و وب‌اپلیکیشن', 'طراحی و توسعه وب‌سایت و وب‌اپلیکیشن'], en: ['Web & web applications', 'Website and web application design and development'] },
  { id: 'mobile', fa: ['اپلیکیشن موبایل', 'طراحی و توسعه اپلیکیشن اندروید و iOS'], en: ['Mobile applications', 'Android and iOS application design and development'] },
  { id: 'ai', fa: ['هوش مصنوعی اختصاصی', 'طراحی مدل‌ها و راهکارهای هوش مصنوعی'], en: ['Custom AI solutions', 'AI models, assistants, and intelligent workflows'] },
  { id: 'software', fa: ['نرم‌افزار سازمانی', 'سیستم‌های داخلی و مدیریت فرایندها'], en: ['Business software', 'Internal systems and workflow management'] },
  { id: 'seo', fa: ['سئو فنی و رشد', 'بهینه‌سازی فنی و افزایش دیده‌شدن'], en: ['Technical SEO & growth', 'Technical optimization and improved visibility'] },
] as const

const scales = [
  { id: 'mvp', fa: ['نسخه اولیه (MVP)', 'نسخه اولیه برای اعتبارسنجی ایده'], en: ['MVP', 'An initial release to validate your idea'] },
  { id: 'business', fa: ['محصول تجاری', 'نسخه کامل با قابلیت‌های تجاری'], en: ['Business product', 'A full product with commercial features'] },
  { id: 'enterprise', fa: ['سازمانی', 'راهکار مقیاس‌پذیر برای سازمان‌ها'], en: ['Enterprise', 'A scalable solution for your organization'] },
] as const

const modules = [
  { id: 'assistant', fa: 'دستیار هوشمند', en: 'AI assistant' },
  { id: 'admin', fa: 'پنل مدیریت', en: 'Admin dashboard' },
  { id: 'payments', fa: 'درگاه پرداخت', en: 'Payments' },
  { id: 'bilingual', fa: 'دوزبانه', en: 'Bilingual' },
  { id: 'api', fa: 'یکپارچه‌سازی API', en: 'API integration' },
  { id: 'design', fa: 'طراحی UI/UX', en: 'UI/UX design' },
] as const

const timelines = [
  { id: 'urgent', fa: 'فوری', en: 'Urgent' },
  { id: 'standard', fa: 'استاندارد', en: 'Standard' },
  { id: 'flexible', fa: 'منعطف', en: 'Flexible' },
] as const

const budgets = [
  { id: 'estimate', fa: 'نیاز به برآورد', en: 'Need an estimate' },
  { id: 'startup', fa: 'استارتاپ', en: 'Startup' },
  { id: 'business', fa: 'تجاری', en: 'Business' },
  { id: 'enterprise', fa: 'سازمانی', en: 'Enterprise' },
] as const

const labels = {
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

type ChoiceProps = {
  name: string
  value: string
  title: string
  description?: string
  type: 'checkbox' | 'radio'
  checked: boolean
  compact?: boolean
  onChange: () => void
}

function Choice({ name, value, title, description, type, checked, compact, onChange }: ChoiceProps) {
  return (
    <label className={`project-choice${compact ? ' project-choice--compact' : ''}`}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} />
      <span className={`project-choice-indicator project-choice-indicator--${type}`} aria-hidden="true" />
      <span className="project-choice-copy"><strong>{title}</strong>{description && <span>{description}</span>}</span>
    </label>
  )
}

function normalizeDigits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.includes(digit) ? '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit) : '٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
}

export function ProjectConfigurator({ locale, onRequireLogin }: { locale: Locale; onRequireLogin: () => void }) {
  const text = labels[locale]
  const [selectedServices, setSelectedServices] = useState<string[]>(['web'])
  const [scale, setScale] = useState('business')
  const [selectedModules, setSelectedModules] = useState<string[]>(['api', 'design'])
  const [timeline, setTimeline] = useState('standard')
  const [budget, setBudget] = useState('estimate')
  const [details, setDetails] = useState({ fullName: '', contact: '', brief: '' })
  const [serviceError, setServiceError] = useState(false)

  function toggleService(id: string) {
    setSelectedServices(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id])
    setServiceError(false)
  }

  function toggleModule(id: string) {
    setSelectedModules(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id])
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedServices.length) {
      setServiceError(true)
      event.currentTarget.querySelector<HTMLInputElement>('input[name="project-services"]')?.focus()
      return
    }
    const contactInput = event.currentTarget.elements.namedItem('project-contact') as HTMLInputElement
    const contact = normalizeDigits(details.contact.trim())
    const phone = contact.replace(/[\s().-]/g, '')
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^\+?\d{7,15}$/.test(phone)
    contactInput.setCustomValidity(isValid ? '' : text.contactError)
    if (!event.currentTarget.reportValidity()) return
    // Authentication and submission will be connected when the API is available.
    onRequireLogin()
  }

  const summaryRows = [
    { title: text.service, values: services.filter(service => selectedServices.includes(service.id)).map(service => service[locale][0]) },
    { title: text.scale, values: [scales.find(option => option.id === scale)![locale][0]] },
    { title: text.timeline, values: [timelines.find(option => option.id === timeline)![locale]] },
    { title: text.budget, values: [budgets.find(option => option.id === budget)![locale]] },
  ]

  return (
    <section id="project-configurator" className="project-configurator" aria-labelledby="project-configurator-title">
      <div className="project-configurator-heading">
        <p>{text.eyebrow}</p>
        <h2 id="project-configurator-title">{text.title} <span>{text.accent}</span></h2>
        <p className="project-configurator-description">{text.description}</p>
      </div>

      <form className="project-configurator-layout" onSubmit={submit}>
        <div className="project-configurator-fields">
          <fieldset className="project-step">
            <legend><span aria-hidden="true">{locale === 'fa' ? '۱' : '1'}</span>{text.steps[0]}</legend>
            <div className="project-services-grid">
              {services.map(service => <Choice key={service.id} name="project-services" value={service.id} title={service[locale][0]} description={service[locale][1]} type="checkbox" checked={selectedServices.includes(service.id)} onChange={() => toggleService(service.id)} />)}
            </div>
            {serviceError && <p className="project-field-error" role="alert">{text.serviceError}</p>}
          </fieldset>

          <fieldset className="project-step">
            <legend><span aria-hidden="true">{locale === 'fa' ? '۲' : '2'}</span>{text.steps[1]}</legend>
            <div className="project-scale-grid">
              {scales.map(option => <Choice key={option.id} name="project-scale" value={option.id} title={option[locale][0]} description={option[locale][1]} type="radio" checked={scale === option.id} onChange={() => setScale(option.id)} />)}
            </div>
          </fieldset>

          <fieldset className="project-step">
            <legend><span aria-hidden="true">{locale === 'fa' ? '۳' : '3'}</span>{text.steps[2]}</legend>
            <div className="project-modules-grid">
              {modules.map(option => <Choice key={option.id} name="project-modules" value={option.id} title={option[locale]} type="checkbox" checked={selectedModules.includes(option.id)} onChange={() => toggleModule(option.id)} compact />)}
            </div>
          </fieldset>

          <fieldset className="project-step">
            <legend><span aria-hidden="true">{locale === 'fa' ? '۴' : '4'}</span>{text.steps[3]}</legend>
            <div className="project-planning-row" role="group" aria-labelledby="project-timeline-label">
              <span id="project-timeline-label">{text.timelineLabel}:</span>
              <div>{timelines.map(option => <Choice key={option.id} name="project-timeline" value={option.id} title={option[locale]} type="radio" checked={timeline === option.id} onChange={() => setTimeline(option.id)} compact />)}</div>
            </div>
            <div className="project-planning-row" role="group" aria-labelledby="project-budget-label">
              <span id="project-budget-label">{text.budgetLabel}:</span>
              <div>{budgets.map(option => <Choice key={option.id} name="project-budget" value={option.id} title={option[locale]} type="radio" checked={budget === option.id} onChange={() => setBudget(option.id)} compact />)}</div>
            </div>
          </fieldset>

          <fieldset className="project-step project-contact-step">
            <legend><span aria-hidden="true">{locale === 'fa' ? '۵' : '5'}</span>{text.steps[4]}</legend>
            <div className="project-contact-grid">
              <label>{text.fullName} <span className="project-required" title={text.required}>*</span>
                <input name="project-name" autoComplete="name" required minLength={2} maxLength={120} placeholder={text.namePlaceholder} value={details.fullName} onChange={event => setDetails({ ...details, fullName: event.target.value })} />
              </label>
              <label>{text.contact} <span className="project-required" title={text.required}>*</span>
                <input name="project-contact" autoComplete="email" required maxLength={254} dir="auto" placeholder={text.contactPlaceholder} value={details.contact} onChange={event => { event.target.setCustomValidity(''); setDetails({ ...details, contact: event.target.value }) }} />
              </label>
              <label className="project-brief-field">{text.brief} <span className="project-required" title={text.required}>*</span>
                <textarea name="project-brief" required minLength={10} maxLength={5000} rows={3} placeholder={text.briefPlaceholder} value={details.brief} onChange={event => setDetails({ ...details, brief: event.target.value })} />
              </label>
            </div>
          </fieldset>
        </div>

        <aside className="project-summary" aria-labelledby="project-summary-title">
          <div className="project-summary-heading"><h3 id="project-summary-title">{text.summary}</h3><p>{text.proposal}</p></div>
          <div className="project-summary-body">
            <div aria-live="polite" aria-atomic="true">
              <dl className="project-summary-rows">
                {summaryRows.map(row => <div key={row.title}><dt>{row.title}:</dt><dd>{row.values.length ? row.values.map(value => <span key={value}>{value}</span>) : <span>{text.noServices}</span>}</dd></div>)}
              </dl>
              <h4 className="project-summary-modules-title">{text.selectedModules}:</h4>
              <ul className="project-summary-modules">{modules.filter(option => selectedModules.includes(option.id)).map(option => <li key={option.id}>{option[locale]}</li>)}</ul>
              {!selectedModules.length && <p className="project-summary-empty">{text.noModules}</p>}
            </div>
            <div className="project-summary-path"><h4>{text.path}</h4><ol>{text.phases.map(phase => <li key={phase}><span aria-hidden="true">✓</span>{phase}</li>)}</ol></div>
            <button type="submit" className="project-submit">{text.submit}</button>
            <p className="project-summary-hint">{text.loginHint}</p>
          </div>
        </aside>
      </form>
    </section>
  )
}

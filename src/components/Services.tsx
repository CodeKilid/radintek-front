import { useState, type KeyboardEvent } from 'react'
import type { Locale } from '../copy'
import { Icon } from './Icon'
import './Services.css'

const capabilities = [
  {
    id: 'web', icon: 'globe', technologies: ['Next.js', 'TypeScript', 'Tailwind', 'WebGL'],
    fa: { tab: 'وب', eyebrow: 'توسعه وب', title: 'طراحی وب و وب‌اپلیکیشن', description: 'وب‌سایت‌ها و پنل‌های تحت وب سریع، واکنش‌گرا و متناسب با نیاز کسب‌وکار شما.', points: ['معماری مقیاس‌پذیر و عملکرد بهینه', 'رابط کاربری مدرن و واکنش‌گرا', 'پشتیبانی فارسی و انگلیسی'], map: 'نقشه فنی وب' },
    en: { tab: 'Web', eyebrow: 'Web development', title: 'Websites & web applications', description: 'Fast, responsive websites and web platforms built around your business needs.', points: ['Scalable architecture and optimized performance', 'Modern, responsive user interfaces', 'Persian and English language support'], map: 'Web blueprint' },
  },
  {
    id: 'mobile', icon: 'mobile', technologies: ['React Native', 'TypeScript', 'Android', 'iOS'],
    fa: { tab: 'موبایل', eyebrow: 'توسعه موبایل', title: 'اپلیکیشن‌های موبایل', description: 'تجربه‌ای روان و یکپارچه برای کاربران شما، از طراحی رابط تا توسعه اپلیکیشن.', points: ['توسعه برای اندروید و iOS', 'طراحی متناسب با تجربه کاربری موبایل', 'اتصال به سرویس‌ها و اعلان‌های هوشمند'], map: 'نقشه فنی موبایل' },
    en: { tab: 'Mobile', eyebrow: 'Mobile development', title: 'Mobile applications', description: 'A seamless experience for your users, from interface design to application development.', points: ['Development for Android and iOS', 'Interfaces designed for mobile experiences', 'Service integrations and smart notifications'], map: 'Mobile blueprint' },
  },
  {
    id: 'ai', icon: 'sparkle', technologies: ['Python', 'FastAPI', 'RAG', 'LLM'],
    fa: { tab: 'هوش مصنوعی', eyebrow: 'راهکارهای هوشمند', title: 'هوش مصنوعی برای کسب‌وکار', description: 'ابزارهای هوشمند برای ساده‌تر کردن کارهای روزمره و خلق تجربه‌های تازه برای مشتریان.', points: ['دستیارهای هوشمند و رابط‌های گفت‌وگو', 'جست‌وجو و پاسخ‌گویی بر پایه داده‌های شما', 'خودکارسازی فرایندهای تکراری'], map: 'نقشه فنی هوش مصنوعی' },
    en: { tab: 'AI', eyebrow: 'Intelligent solutions', title: 'AI for your business', description: 'Intelligent tools to simplify everyday work and create new experiences for your customers.', points: ['Smart assistants and conversational interfaces', 'Search and answers grounded in your data', 'Automation for repetitive workflows'], map: 'AI blueprint' },
  },
  {
    id: 'software', icon: 'code', technologies: ['Node.js', 'PostgreSQL', 'Docker', 'REST API'],
    fa: { tab: 'نرم‌افزار', eyebrow: 'توسعه نرم‌افزار', title: 'نرم‌افزار اختصاصی شما', description: 'راهکارهای نرم‌افزاری متناسب با فرایندهای کسب‌وکار شما، با امکان توسعه در آینده.', points: ['طراحی پنل‌های مدیریتی و سازمانی', 'یکپارچه‌سازی سرویس‌ها و داده‌ها', 'معماری قابل نگهداری و توسعه‌پذیر'], map: 'نقشه فنی نرم‌افزار' },
    en: { tab: 'Software', eyebrow: 'Software development', title: 'Software built around you', description: 'Custom software shaped around your business workflows, with room to grow.', points: ['Business dashboards and management tools', 'Integrated services and data', 'Maintainable, extensible architecture'], map: 'Software blueprint' },
  },
  {
    id: 'seo', icon: 'search', technologies: ['Core Web Vitals', 'Schema', 'Lighthouse'],
    fa: { tab: 'سئو فنی', eyebrow: 'بهینه‌سازی فنی', title: 'زیرساختی برای بهتر دیده شدن', description: 'بهبود سلامت فنی و سرعت سایت برای تجربه‌ای بهتر و دسترسی آسان‌تر موتورهای جست‌وجو.', points: ['بررسی و بهبود سرعت و عملکرد سایت', 'بهینه‌سازی ساختار و داده‌های ساختاریافته', 'بررسی ایندکس‌پذیری و رفع خطاهای فنی'], map: 'نقشه فنی سئو' },
    en: { tab: 'Technical SEO', eyebrow: 'Technical optimization', title: 'A foundation for visibility', description: 'Improve site health and speed for a better experience and easier search engine access.', points: ['Site speed and performance optimization', 'Site architecture and structured data', 'Indexability audits and technical fixes'], map: 'SEO blueprint' },
  },
] as const

type CapabilityId = (typeof capabilities)[number]['id']

function CapabilityArtwork({ id }: { id: CapabilityId }) {
  return (
    <svg className="capability-artwork" viewBox="0 0 540 480" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="capability-glass" x1="100" y1="70" x2="400" y2="450" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#c7b2ff" stopOpacity=".25" /></linearGradient>
        <linearGradient id="capability-stroke" x1="130" y1="150" x2="440" y2="430" gradientUnits="userSpaceOnUse"><stop stopColor="#8c60fa" stopOpacity=".7" /><stop offset="1" stopColor="#ad91ff" stopOpacity=".2" /></linearGradient>
      </defs>
      <g stroke="#d5c1ff" strokeWidth="1.5" opacity=".55">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-80 + i * 36} 370l350-190M${40 + i * 36} 480l350-190`} />)}
      </g>
      <circle cx="357" cy="175" r="115" stroke="#c6acff" strokeWidth="1.5" opacity=".65" />
      <circle cx="288" cy="83" r="5" fill="#a17aff" /><circle cx="471" cy="195" r="5" fill="#a17aff" />
      <rect x="120" y="172" width="292" height="204" rx="20" transform="rotate(-13 266 274)" fill="url(#capability-glass)" stroke="#bda0ff" strokeWidth="2" />
      <rect x="147" y="145" width="296" height="177" rx="20" transform="rotate(9 295 233)" fill="url(#capability-glass)" stroke="#d3bdff" strokeWidth="2" />
      {id === 'mobile' ? <g transform="rotate(-10 285 230)" stroke="#8a5cf5" strokeWidth="2.5"><rect x="215" y="96" width="142" height="260" rx="26" fill="url(#capability-glass)" /><path d="M262 113h48m-35 224h22" strokeLinecap="round" /><rect x="232" y="146" width="108" height="72" rx="12" /><path d="M234 244h103m-103 18h76m-76 18h91" opacity=".6" /></g> : <g transform="rotate(-8 277 200)">
        <rect x="145" y="125" width="264" height="137" rx="17" fill="url(#capability-glass)" stroke="#8757f8" strokeWidth="2.3" />
        <path d="M146 153h261" stroke="#bca1ff" strokeWidth="2" />
        {[163, 177, 191].map(x => <circle key={x} cx={x} cy="139" r="4" fill="#8555ee" />)}
        {id === 'web' && <path d="M171 198c30 17 51 24 83 7s50-35 82-21 38 24 47 23" stroke="#a078fc" strokeWidth="2.5" />}
        {id === 'software' && <g stroke="#9b70f7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m241 178-22 22 22 22m74-44 22 22-22 22m-29-53-16 62" /></g>}
        {id === 'ai' && <g stroke="#9b70f7" strokeWidth="2"><path d="m278 171 10 20 22 10-22 10-10 21-10-21-22-10 22-10 10-20Z" /><circle cx="223" cy="185" r="4" /><circle cx="331" cy="219" r="4" /><path d="m227 187 20 10m63 7 17 12" /></g>}
        {id === 'seo' && <g stroke="#9b70f7" strokeWidth="3" strokeLinecap="round"><path d="M193 231v-25m27 25v-43m27 43v-61" /><circle cx="319" cy="191" r="21" /><path d="m335 207 20 20" /></g>}
      </g>}
      <rect x="302" y="275" width="112" height="130" rx="23" transform="rotate(11 358 340)" fill="url(#capability-glass)" stroke="url(#capability-stroke)" strokeWidth="2" />
      <circle cx="356" cy="311" r="15" stroke="#bea0ff" strokeWidth="2" opacity=".7" /><circle cx="356" cy="311" r="5" fill="#bea0ff" opacity=".45" />
    </svg>
  )
}

export function Services({ locale, onStartProject }: { locale: Locale; onStartProject: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = capabilities[activeIndex]
  const content = active[locale]
  const isPersian = locale === 'fa'

  function handleTabKey(event: KeyboardEvent<HTMLDivElement>) {
    let next = activeIndex
    if (event.key === 'ArrowRight') next += isPersian ? -1 : 1
    else if (event.key === 'ArrowLeft') next += isPersian ? 1 : -1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = capabilities.length - 1
    else return
    event.preventDefault()
    next = (next + capabilities.length) % capabilities.length
    setActiveIndex(next)
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <section id="services" className="capabilities" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className="capabilities-title"><span className="capabilities-heading-dash" aria-hidden="true" />{isPersian ? <>توانمندی‌های <span>کدکلید</span></> : <>Code Kilid <span>capabilities</span></>}</h2>

      <div className="capabilities-tabs" role="tablist" aria-label={isPersian ? 'خدمات کدکلید' : 'Code Kilid services'} onKeyDown={handleTabKey}>
        {capabilities.map((capability, index) => <button key={capability.id} id={`capability-tab-${capability.id}`} type="button" role="tab" aria-selected={activeIndex === index} aria-controls={`capability-panel-${capability.id}`} tabIndex={activeIndex === index ? 0 : -1} onClick={() => setActiveIndex(index)} className="capability-tab"><Icon name={capability.icon} />{capability[locale].tab}</button>)}
      </div>

      {capabilities.map((capability, index) => <div key={capability.id} id={`capability-panel-${capability.id}`} role="tabpanel" aria-labelledby={`capability-tab-${capability.id}`} hidden={activeIndex !== index} tabIndex={0} className="capability-panel">
        {activeIndex === index && <>
          <div className="capability-content">
            <p className="capability-eyebrow">{content.eyebrow}</p>
            <h3>{content.title}</h3>
            <p className="capability-description">{content.description}</p>
            <ul className="capability-points">{content.points.map(point => <li key={point}>{point}</li>)}</ul>
            <div className="capability-footer">
              <ul className="capability-technologies" aria-label={isPersian ? 'فناوری‌ها' : 'Technologies'}>{active.technologies.map(technology => <li key={technology}><bdi>{technology}</bdi></li>)}</ul>
              <button type="button" className="capability-start" onClick={onStartProject}><Icon name="arrow" />{isPersian ? 'شروع پروژه' : 'Start a project'}</button>
            </div>
          </div>
          <div className="capability-visual"><span className="capability-blueprint-label"><span aria-hidden="true" />{content.map}</span><CapabilityArtwork id={active.id} /></div>
        </>}
      </div>)}
    </section>
  )
}

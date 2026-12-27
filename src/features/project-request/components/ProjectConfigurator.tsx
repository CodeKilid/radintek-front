import { services, scales, modules, timelines, budgets, labels } from '../data/projectOptions'
import { useState, type FormEvent, type ReactNode } from 'react'
import type { Locale } from '../../../app/i18n/copy'

const contactField = 'block w-full mt-[5px] rounded-xl border-[1.5px] border-[#ded5f2] bg-white px-3 py-2 text-[13px] leading-[1.6] font-normal text-ink placeholder:text-[#8d829b] placeholder:opacity-100 focus:border-[#9766ff] max-[600px]:py-2.5 max-[600px]:text-[16px]'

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
    <label className={`relative flex min-w-0 items-center rounded-[11px] border-[1.5px] border-[#ded5f2] bg-[#ffffff9e] cursor-pointer transition-[background,border-color] duration-150 hover:border-[#b69aee] hover:bg-[#fbf8ff] has-checked:border-[#9766ff] has-checked:[background:linear-gradient(120deg,#f3edff,#ece2ffb3)] has-checked:shadow-[inset_0_0_0_2px_#ffffff90] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand has-[:focus-visible]:outline-offset-[3px] motion-reduce:transition-none ${compact ? 'min-h-9 gap-2 px-2.5 py-[5px] max-[600px]:min-h-10' : 'min-h-14 gap-3 px-3 py-[7px] max-[1200px]:gap-2 max-[1200px]:px-2.5'}`}>
      <input className="peer absolute size-px opacity-0" type={type} name={name} value={value} checked={checked} onChange={onChange} />
      <span
        className={`grid shrink-0 place-items-center border-[1.5px] border-[#b19dce] bg-white peer-checked:border-[#8350f5] peer-checked:bg-[#8350f5] peer-checked:shadow-[0_2px_6px_#9d7ad930] ${compact ? 'size-4.5' : 'size-[21px]'} ${type === 'checkbox' ? "rounded-[5px] peer-checked:after:mb-[3px] peer-checked:after:h-2.5 peer-checked:after:w-1.5 peer-checked:after:rotate-45 peer-checked:after:border-r-2 peer-checked:after:border-b-2 peer-checked:after:border-white peer-checked:after:content-['']" : "rounded-full peer-checked:after:size-[7px] peer-checked:after:rounded-full peer-checked:after:bg-white peer-checked:after:content-['']"}`}
        aria-hidden="true"
      />
      <span className="grid min-w-0 gap-px">
        <strong className={`leading-[1.5] ${compact ? 'text-[13px] font-semibold' : 'text-base font-bold max-[1200px]:text-sm max-[600px]:text-[16px]'}`}>{title}</strong>
        {description && <span className="text-xs leading-[1.6] text-[#80748f]">{description}</span>}
      </span>
    </label>
  )
}

function ProjectStep({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="relative m-0 min-w-0 rounded-[20px] border border-[#e8dff8] bg-[#ffffffed] px-5.5 pt-17 pb-4.5 shadow-[0_12px_30px_-20px_#8560c95c,0_2px_3px_#8e71bc0a] max-[1200px]:px-4 max-[600px]:rounded-[18px] max-[600px]:px-3.5 max-[600px]:pb-4">
      <legend className="absolute top-2.5 start-5.5 flex items-center gap-3 p-0 text-[21px] leading-[1.5] font-bold text-ink max-[1200px]:start-4 max-[600px]:start-3.5 max-[600px]:text-[19px]">
        <span aria-hidden="true" className="relative grid size-8.5 shrink-0 place-items-center rounded-full border border-[#9060e5] bg-[radial-gradient(circle_at_30%_15%,#bb95ff,transparent_65%),linear-gradient(150deg,#9664ec,#7140cf)] text-[18px] leading-none font-bold text-white tabular-nums shadow-[inset_0_1px_1px_#ffffff80,0_0_0_4px_#f4edff,0_5px_10px_-4px_#8253c766] [text-shadow:0_1px_2px_#4e248040] after:pointer-events-none after:absolute after:inset-[3px] after:rounded-[inherit] after:border after:border-[#ffffff30] after:content-['']">{number}</span>
        {title}
      </legend>
      {children}
    </fieldset>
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
    <section id="project-configurator" className="max-w-320 mx-auto pt-9 pb-25 scroll-mt-25 max-[600px]:pt-6 max-[600px]:pb-16" aria-labelledby="project-configurator-title">
      <div className="mb-7.5 text-center [&_>_p:first-child]:text-[#7748ed] [&_>_p:first-child]:text-[20px] [&_>_p:first-child]:font-extrabold [&_h2]:mt-2 [&_h2]:text-[clamp(30px,_3.8vw,_52px)] [&_h2]:font-black [&_h2]:leading-[1.4] [&_h2]:tracking-[-1px] [&_h2]:text-balance [&_h2_>_span]:text-[#8050f3] max-[600px]:mb-6 max-[600px]:[&_>_p:first-child]:text-[17px] max-[600px]:[&_h2]:text-[30px] max-[600px]:[&_h2]:tracking-[-.5px]">
        <p>{text.eyebrow}</p>
        <h2 id="project-configurator-title">{text.title} <span>{text.accent}</span></h2>
        <p className="mt-3 text-muted text-[17px] leading-[1.9] text-pretty max-[600px]:text-[14px]">{text.description}</p>
      </div>

      <form className="grid grid-cols-[minmax(0,_1fr)_340px] [align-items:start] gap-5 max-[1200px]:grid-cols-[minmax(0,_1fr)_300px] max-[1200px]:gap-4 max-[900px]:grid-cols-[minmax(0,_1fr)]" onSubmit={submit}>
        <div className="grid min-w-0 gap-3.5">
          <ProjectStep number={locale === 'fa' ? '۱' : '1'} title={text.steps[0]}>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 max-[600px]:grid-cols-[minmax(0,_1fr)]">
              {services.map(service => <Choice key={service.id} name="project-services" value={service.id} title={service[locale][0]} description={service[locale][1]} type="checkbox" checked={selectedServices.includes(service.id)} onChange={() => toggleService(service.id)} />)}
            </div>
            {serviceError && <p className="mt-2.5 text-[#b82e45] text-[13px] leading-[1.6]" role="alert">{text.serviceError}</p>}
          </ProjectStep>

          <ProjectStep number={locale === 'fa' ? '۲' : '2'} title={text.steps[1]}>
            <div className="grid grid-cols-3 gap-3 max-[1200px]:gap-2 max-[600px]:grid-cols-[minmax(0,_1fr)]">
              {scales.map(option => <Choice key={option.id} name="project-scale" value={option.id} title={option[locale][0]} description={option[locale][1]} type="radio" checked={scale === option.id} onChange={() => setScale(option.id)} />)}
            </div>
          </ProjectStep>

          <ProjectStep number={locale === 'fa' ? '۳' : '3'} title={text.steps[2]}>
            <div className="flex flex-wrap gap-[9px]">
              {modules.map(option => <Choice key={option.id} name="project-modules" value={option.id} title={option[locale]} type="checkbox" checked={selectedModules.includes(option.id)} onChange={() => toggleModule(option.id)} compact />)}
            </div>
          </ProjectStep>

          <ProjectStep number={locale === 'fa' ? '۴' : '4'} title={text.steps[3]}>
            <div className="flex items-center gap-4 [&_>_span]:min-w-27 [&_>_span]:text-[15px] [&_>_span]:font-bold [&_>_div]:flex [&_>_div]:flex-wrap [&_>_div]:gap-[9px] [&_label]:min-w-28 max-[1200px]:flex-wrap max-[1200px]:gap-2 max-[600px]:[&_>_div]:w-full max-[600px]:[&_>_div]:gap-2 max-[600px]:[&_label]:[flex:1_1_90px] max-[600px]:[&_label]:min-w-0 max-[600px]:[&_label]:justify-center" role="group" aria-labelledby="project-timeline-label">
              <span id="project-timeline-label">{text.timelineLabel}:</span>
              <div>{timelines.map(option => <Choice key={option.id} name="project-timeline" value={option.id} title={option[locale]} type="radio" checked={timeline === option.id} onChange={() => setTimeline(option.id)} compact />)}</div>
            </div>
            <div className="mt-2 border-t border-[#ece5f6] pt-2 flex items-center gap-4 [&_>_span]:min-w-27 [&_>_span]:text-[15px] [&_>_span]:font-bold [&_>_div]:flex [&_>_div]:flex-wrap [&_>_div]:gap-[9px] [&_label]:min-w-28 max-[1200px]:flex-wrap max-[1200px]:gap-2 max-[600px]:[&_>_div]:w-full max-[600px]:[&_>_div]:gap-2 max-[600px]:[&_label]:[flex:1_1_90px] max-[600px]:[&_label]:min-w-0 max-[600px]:[&_label]:justify-center" role="group" aria-labelledby="project-budget-label">
              <span id="project-budget-label">{text.budgetLabel}:</span>
              <div>{budgets.map(option => <Choice key={option.id} name="project-budget" value={option.id} title={option[locale]} type="radio" checked={budget === option.id} onChange={() => setBudget(option.id)} compact />)}</div>
            </div>
          </ProjectStep>

          <ProjectStep number={locale === 'fa' ? '۵' : '5'} title={text.steps[4]}>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 max-[600px]:grid-cols-1">
              <label className="min-w-0 text-[14px] font-bold">{text.fullName} <span className="text-[#dc363e]" title={text.required}>*</span>
                <input className={contactField} name="project-name" autoComplete="name" required minLength={2} maxLength={120} placeholder={text.namePlaceholder} value={details.fullName} onChange={event => setDetails({ ...details, fullName: event.target.value })} />
              </label>
              <label className="min-w-0 text-[14px] font-bold">{text.contact} <span className="text-[#dc363e]" title={text.required}>*</span>
                <input className={contactField} name="project-contact" autoComplete="email" required maxLength={254} dir="auto" placeholder={text.contactPlaceholder} value={details.contact} onChange={event => { event.target.setCustomValidity(''); setDetails({ ...details, contact: event.target.value }) }} />
              </label>
              <label className="col-span-full min-w-0 text-[14px] font-bold">{text.brief} <span className="text-[#dc363e]" title={text.required}>*</span>
                <textarea className={`${contactField} min-h-18.5 resize-y`} name="project-brief" required minLength={10} maxLength={5000} rows={3} placeholder={text.briefPlaceholder} value={details.brief} onChange={event => setDetails({ ...details, brief: event.target.value })} />
              </label>
            </div>
          </ProjectStep>
        </div>

        <aside className="sticky top-24 min-w-0 max-h-[calc(100svh_-_112px)] p-[5px] overflow-y-auto [scrollbar-width:none] border border-[#e3d8f6] rounded-[22px] bg-[#ffffffed] shadow-[0_18px_34px_-18px_#956cdb4a,_0_2px_3px_#8e71bc0a] [&::-webkit-scrollbar]:hidden max-[900px]:static max-[900px]:max-h-none" aria-labelledby="project-summary-title">
          <div className="py-3 px-4.5 border border-[#9465ff] rounded-[16px] [background:linear-gradient(130deg,_#7850e9,_#7139eb)] text-white [&_h3]:text-[24px] [&_h3]:font-bold [&_h3]:leading-[1.5] [&_p]:mt-0.5 [&_p]:text-[#eee5ff] [&_p]:text-[15px] [&_p]:font-semibold"><h3 id="project-summary-title">{text.summary}</h3><p>{text.proposal}</p></div>
          <div className="pt-3 px-3.5 pb-3.5">
            <div aria-live="polite" aria-atomic="true">
              <dl className="[&_>_div]:flex [&_>_div]:items-start [&_>_div]:justify-between [&_>_div]:gap-3 [&_>_div]:py-2.5 [&_>_div]:border-b [&_>_div]:border-b-[#e4dcef] [&_dt]:shrink-0 [&_dt]:pt-[3px] [&_dt]:text-[15px] [&_dt]:font-bold [&_dd]:flex [&_dd]:flex-wrap [&_dd]:justify-end [&_dd]:gap-[5px] [&_dd_span]:py-[3px] [&_dd_span]:px-3 [&_dd_span]:rounded-[14px] [&_dd_span]:bg-[#f0e9fc] [&_dd_span]:text-[14px] [&_dd_span]:font-semibold [&_dd_span]:leading-[1.6]">
                {summaryRows.map(row => <div key={row.title}><dt>{row.title}:</dt><dd>{row.values.length ? row.values.map(value => <span key={value}>{value}</span>) : <span>{text.noServices}</span>}</dd></div>)}
              </dl>
              <h4 className="mt-2.5 text-[15px] font-bold">{text.selectedModules}:</h4>
              <ul className="flex flex-wrap gap-2 min-h-9.5 mt-3 [&_li]:inline-flex [&_li]:items-center [&_li]:py-1 [&_li]:px-[13px] [&_li]:border [&_li]:border-[#a172ff] [&_li]:rounded-full [&_li]:bg-[#faf6ff] [&_li]:text-[#6234c6] [&_li]:text-[13px] [&_li]:font-semibold">{modules.filter(option => selectedModules.includes(option.id)).map(option => <li key={option.id}>{option[locale]}</li>)}</ul>
              {!selectedModules.length && <p className="mt-2 text-muted text-[13px]">{text.noModules}</p>}
            </div>
            <div className="mt-5.5 pt-3.5 border-t border-t-[#e4dcef] [&_h4]:text-[20px] [&_h4]:font-bold [&_ol]:grid [&_ol]:gap-3 [&_ol]:mt-4.5 [&_ol]:mb-7 [&_li]:flex [&_li]:items-center [&_li]:gap-2.5 [&_li]:text-[15px] [&_li_>_span]:grid [&_li_>_span]:w-[19px] [&_li_>_span]:h-[19px] [&_li_>_span]:place-items-center [&_li_>_span]:border-[1.5px] [&_li_>_span]:border-[#d5c1f5] [&_li_>_span]:rounded-[4px] [&_li_>_span]:bg-[#f2eaff] [&_li_>_span]:text-[#8852ec] [&_li_>_span]:text-[17px] [&_li_>_span]:font-bold [&_li_>_span]:leading-none max-[900px]:[&_ol]:grid-cols-3 max-[600px]:[&_ol]:grid-cols-[minmax(0,_1fr)]"><h4>{text.path}</h4><ol>{text.phases.map(phase => <li key={phase}><span aria-hidden="true">✓</span>{phase}</li>)}</ol></div>
            <button type="submit" className="w-full min-h-12 py-2.5 px-3 border border-[#8a56fa] rounded-[13px] [background:linear-gradient(150deg,_#8b57f1,_#6e2de8)] text-white text-[18px] font-bold shadow-[0_7px_16px_-10px_#7841cb80] [transition:filter_.2s] hover:[filter:brightness(1.08)] motion-reduce:transition-none">{text.submit}</button>
            <p className="mt-2.5 text-[#81758e] text-[12px] leading-[1.7] text-center">{text.loginHint}</p>
          </div>
        </aside>
      </form>
    </section>
  )
}

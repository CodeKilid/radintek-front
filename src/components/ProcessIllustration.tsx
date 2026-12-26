import type { SiteCopy } from '../copy'

export function ProcessIllustration({ labels, stage }: { labels: SiteCopy['process']; stage: number }) {
  return (
    <div aria-hidden="true" className="relative grid aspect-square w-full max-w-48 shrink-0 place-items-center justify-self-center rounded-full border border-brand/10 bg-radial from-brand/10 to-transparent lg:max-w-72 xl:max-w-80">
      <div className="absolute inset-[8%] rounded-full border border-dashed border-brand/20" />

      {stage === 0 && (
        <svg viewBox="0 0 232 112" className="relative w-[76%]">
          <path d="M12 5h91v33a18 18 0 1 1 0 33v33H12A12 12 0 0 1 0 92V17A12 12 0 0 1 12 5Z" fill="#624dc5" />
          <path d="M103 5h117a12 12 0 0 1 12 12v75a12 12 0 0 1-12 12H103V71a18 18 0 1 0 0-33V5Z" fill="#e1d9fa" />
          <text x="53" y="55" textAnchor="middle" dominantBaseline="middle" className="fill-white text-sm font-bold">{labels.software}</text>
          <text x="178" y="55" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-sm font-bold">{labels.business}</text>
        </svg>
      )}

      {stage === 1 && (
        <div dir="ltr" className="relative grid aspect-square w-[84%] grid-cols-2 grid-rows-2 place-items-center gap-[22%]">
          <div className="absolute inset-[18%] before:absolute before:top-1/2 before:w-full before:rotate-45 before:border-t-2 before:border-dashed before:border-brand/40 after:absolute after:top-1/2 after:w-full after:-rotate-45 after:border-t-2 after:border-dashed after:border-brand/40" />
          {labels.services.map((service) => (
            <span key={service} dir="auto" className="relative grid aspect-square w-full place-items-center rounded-full bg-[#e7dffa] text-center text-xs font-bold lg:text-sm">{service}</span>
          ))}
          <span className="absolute top-1/2 left-1/2 grid aspect-square w-[35%] -translate-1/2 place-items-center rounded-full bg-[#624dc5] px-1 text-center text-xs font-bold text-white lg:text-sm">{labels.team}</span>
        </div>
      )}

      {stage === 2 && (
        <div className="relative flex w-[87%] flex-col gap-1.5 lg:gap-2">
          {labels.conversation.map((message, index) => (
            <span
              key={message}
              className={`w-fit rounded-xl px-2 py-1.5 text-[10px] font-bold lg:px-3 lg:py-2 lg:text-xs ${index % 2 === 0 ? 'self-start rounded-ss-sm bg-[#e7dffa]' : 'self-end rounded-ee-sm bg-[#624dc5] text-white'}`}
            >
              {message}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

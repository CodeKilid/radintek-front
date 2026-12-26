import robot from '../assets/hero-robot.webp'

const card = 'absolute z-10 hidden rounded-[clamp(8px,1.8cqw,16px)] border border-white/95 bg-white/85 text-start shadow-card sm:block'
const caption = 'font-mono text-[clamp(7px,1.16cqw,11px)] font-medium tracking-wide text-[#6555a0]'

function StatusDot() {
  return <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b98177]" />
}

function OrbitDiagram() {
  return (
    <svg viewBox="0 0 656 324" fill="none" className="absolute top-1/2 left-1/2 h-auto w-[150%] max-w-none -translate-1/2 sm:inset-0 sm:size-full sm:translate-0">
      <g stroke="#dcd4f0" strokeWidth="1">
        <circle cx="328" cy="162" r="145" opacity=".58" />
        <circle cx="328" cy="162" r="120" strokeDasharray="1 5" />
        <circle cx="328" cy="162" r="94" opacity=".47" />
        <path d="M328 0v16m0 292v16M164 162h19m290 0h19" />
        <path d="M151 101h9l15-14h28m251-20h35l16-16h25M146 237h23l11 8h19m261-7h30" className="hidden sm:block" />
      </g>
      <path d="M191 207a145 145 0 0 1 32-143m218 159a122 122 0 0 0 7-92" stroke="#8a73e8" strokeWidth="1.5" opacity=".7" />
      <g fill="#8d74e8" className="hidden sm:block">
        <circle cx="203" cy="87" r="2.4" /><circle cx="197" cy="87" r="1.4" />
        <circle cx="454" cy="67" r="2.4" /><circle cx="505" cy="51" r="1.8" />
        <circle cx="196" cy="245" r="2.3" /><circle cx="460" cy="238" r="2.3" />
      </g>
    </svg>
  )
}

export function HeroArtwork() {
  return (
    <div aria-hidden="true" dir="ltr" className="@container relative mt-3 aspect-[4/3] w-full max-w-[26rem] select-none sm:mt-4 sm:aspect-[656/324] sm:w-[min(86cqw,calc(21rem+30cqw))] sm:max-w-none lg:w-[64cqw] xl:w-[65cqw] xl:[@media(max-height:900px)]:mt-2 xl:[@media(780px<height<=900px)]:w-[59cqw] xl:[@media(max-height:780px)]:w-[54cqw]">
      <div className="absolute inset-0 overflow-hidden">
        <OrbitDiagram />
      </div>
      <img src={robot} alt="" width="800" height="464" fetchPriority="high" className="absolute top-1/2 left-1/2 w-[78%] -translate-1/2 drop-shadow-[0_10px_15px_#4c358c24] sm:top-[11%] sm:w-[51%] sm:translate-y-0" />

      <div className={`${card} top-[14%] left-0 w-1/4 overflow-hidden font-mono text-[clamp(7px,1.16cqw,11px)] leading-[1.65] text-[#494254]`}>
        <div className="flex items-center justify-between border-b border-[#eae5f5] px-[1.4cqw] py-[.85cqw]">
          <div className="flex gap-[.45cqw] text-[#d9cdef]">
            <span className="size-[.8cqw] rounded-full bg-current" />
            <span className="size-[.8cqw] rounded-full bg-current" />
            <span className="size-[.8cqw] rounded-full bg-current" />
          </div>
          <span className="text-muted">webso ~ zsh</span>
        </div>
        <div className="p-[1.4cqw]">
          <p>$ webso deploy <span className="text-[#6555a0]">--prod</span></p>
          <p><span className="text-emerald-700">✓</span> build &nbsp; 2.1s</p>
          <p><span className="text-emerald-700">✓</span> pwa · seo ready</p>
          <p><span className="text-emerald-700">✓</span> live → webso.ir</p>
        </div>
      </div>

      <div className={`${card} top-[4%] right-[1.5%] w-[19.5%] p-[1.65cqw]`}>
        <div className="flex items-center justify-between gap-1">
          <span className={caption}>LIGHTHOUSE</span>
          <StatusDot />
        </div>
        <p className="mt-[.75cqw] text-right font-[system-ui] text-[clamp(14px,3.2cqw,29px)] leading-none font-extrabold text-[#7952e9]">98/100</p>
        <div className="mt-[.7cqw] flex h-[2.4cqw] items-end gap-[.32cqw]">
          {[30, 42, 48, 65, 55, 100].map((height) => (
            <span key={height} className="w-[1cqw] rounded-t-[2px] bg-linear-to-b from-[#a18aff] to-[#6847e7]" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>

      <div className={`${card} top-[63%] left-[5%] w-[20%] p-[1.55cqw]`}>
        <div className="flex items-center justify-between gap-1">
          <span className={caption}>ROOYI · AI AGENT</span>
          <StatusDot />
        </div>
        <p dir="rtl" lang="fa" className="mt-[.65cqw] text-start text-[clamp(8px,1.5cqw,14px)] font-extrabold">«سلام! پروژه‌ت چیه؟»</p>
        <p dir="rtl" lang="fa" className="mt-[.3cqw] text-start text-[clamp(7px,1.02cqw,10px)] text-muted">دستیار هوشمند وبسو</p>
      </div>

      <div className={`${card} top-[62%] right-[6.5%] w-[19.5%] p-[1.55cqw]`}>
        <div className={`${caption} flex justify-between gap-1`}><span>SHIPPED</span><span>2019–26</span></div>
        <p dir="rtl" lang="fa" className="mt-[.75cqw] text-start text-[clamp(14px,2.9cqw,27px)] leading-none font-extrabold text-[#7952e9]">۸۲+</p>
        <p dir="rtl" lang="fa" className="mt-[.65cqw] text-start text-[clamp(7px,1.02cqw,10px)] text-muted">پروژه‌ی تکمیل‌شده</p>
      </div>
    </div>
  )
}

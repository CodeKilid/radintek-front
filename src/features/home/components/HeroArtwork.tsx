import { HeroRobot } from './HeroRobot'

const card = "absolute z-10 hidden rounded-[clamp(8px,1.8cqw,16px)] border border-white/95 bg-white/85 text-start shadow-card sm:block"
const floatingCard = `${card} motion-safe:animate-[hero-card-float_5.2s_ease-in-out_var(--card-float-delay,_0s)_infinite]`
const caption = 'font-mono text-[clamp(7px,1.16cqw,11px)] font-medium tracking-wide text-[#6555a0]'

// Each line starts on the orbit and reaches the nearest edge of its card.
const connectors = [
  { path: 'M204 87H176L164 101H162', x: 204, y: 87, delay: '0s' },
  { path: 'M438 67H489L505 51H520', x: 438, y: 67, delay: '-1.1s' },
  { path: 'M209 245H180L169 237H162', x: 209, y: 245, delay: '-2.2s' },
  { path: 'M451 238H487', x: 451, y: 238, delay: '-3.3s' },
]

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
      </g>
      <g className="origin-center motion-safe:animate-spin motion-safe:[animation-duration:18s]">
        <path d="M191 207a145 145 0 0 1 32-143m218 159a122 122 0 0 0 7-92" stroke="#8a73e8" strokeWidth="1.5" opacity=".7" />
        <circle cx="223" cy="64" r="3" fill="#8a73e8" />
      </g>
      <g className="hidden sm:block">
        {connectors.map(({ path, x, y, delay }) => (
          <g key={path}>
            <path d={path} stroke="#c6b7e9" strokeWidth="1.2" strokeLinejoin="round" />
            <circle r="2.6" fill="#8d74e8" className="motion-reduce:hidden">
              <animateMotion path={path} begin={delay} dur="4.4s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1;0" keyTimes="0;0.5;1" />
            </circle>
            <circle cx={x} cy={y} r="2.6" fill="#8d74e8" className="hidden motion-reduce:block" />
          </g>
        ))}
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
      <HeroRobot />

      <div className={`${floatingCard} top-[14%] left-0 w-1/4 overflow-hidden font-mono text-[clamp(7px,1.16cqw,11px)] leading-[1.65] text-[#494254]`}>
        <div className="flex items-center justify-between border-b border-[#eae5f5] px-[1.4cqw] py-[.85cqw]">
          <div className="flex gap-[.45cqw] text-[#d9cdef]">
            <span className="size-[.8cqw] rounded-full bg-current" />
            <span className="size-[.8cqw] rounded-full bg-current" />
            <span className="size-[.8cqw] rounded-full bg-current" />
          </div>
          <span className="text-muted">radin ~ zsh</span>
        </div>
        <div className="p-[1.4cqw]">
          <p><span className="motion-safe:animate-[terminal-type_8s_steps(21,_end)_infinite] inline-block whitespace-nowrap">$ radin deploy <span className="text-[#6555a0]">--prod</span></span></p>
          <div className="motion-safe:animate-[terminal-print_8s_steps(3,_end)_infinite]">
            <p><span className="text-emerald-700">✓</span> build &nbsp; 2.1s</p>
            <p><span className="text-emerald-700">✓</span> pwa · seo ready</p>
            <p><span className="text-emerald-700">✓</span> live → radin.ir</p>
          </div>
        </div>
      </div>

      <div className={`${card} motion-safe:animate-[hero-card-float_5.2s_ease-in-out_var(--card-float-delay,_0s)_infinite,_lighthouse-rise_8s_ease-out_infinite] top-[4%] right-[1.5%] w-[19.5%] p-[1.65cqw] [--card-float-delay:-1.3s]`}>
        <div className="flex items-center justify-between gap-1">
          <span className={caption}>LIGHTHOUSE</span>
          <StatusDot />
        </div>
        <p className="motion-safe:[counter-reset:lighthouse-score_calc(var(--lighthouse-progress)_*_98)] motion-safe:tabular-nums motion-safe:[&_>_span]:hidden motion-safe:before:[content:counter(lighthouse-score)] mt-[.75cqw] text-right font-[system-ui] text-[clamp(14px,3.2cqw,29px)] leading-none font-extrabold text-[#7952e9]"><span>98</span>/100</p>
        <div className="mt-[.7cqw] flex h-[2.4cqw] items-end gap-[.32cqw]">
          {[30, 42, 48, 65, 55, 100].map((height) => (
            <span key={height} className="motion-safe:[scale:1_var(--lighthouse-progress)] w-[1cqw] origin-bottom rounded-t-[2px] bg-linear-to-b from-[#a18aff] to-[#6847e7]" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>

      <div className={`${floatingCard} top-[63%] left-[5%] w-[20%] p-[1.55cqw] [--card-float-delay:-2.6s]`}>
        <div className="flex items-center justify-between gap-1">
          <span className={caption}>RADINO · AI AGENT</span>
          <StatusDot />
        </div>
        <p dir="rtl" lang="fa" className="mt-[.65cqw] text-start text-[clamp(8px,1.5cqw,14px)] font-extrabold">به زودی</p>
        <p dir="rtl" lang="fa" className="mt-[.3cqw] text-start text-[clamp(7px,1.02cqw,10px)] text-muted">دستیار هوشمند رادین</p>
      </div>

      <div className={`${floatingCard} top-[62%] right-[6.5%] w-[19.5%] p-[1.55cqw] [--card-float-delay:-3.9s]`}>
        <div className={`${caption} flex justify-between gap-1`}><span>SHIPPED</span><span>2019–26</span></div>
        <p dir="rtl" lang="fa" className="mt-[.75cqw] text-start text-[clamp(14px,2.9cqw,27px)] leading-none font-extrabold text-[#7952e9]">۸۲+</p>
        <p dir="rtl" lang="fa" className="mt-[.65cqw] text-start text-[clamp(7px,1.02cqw,10px)] text-muted">پروژه‌ی تکمیل‌شده</p>
      </div>
    </div>
  )
}

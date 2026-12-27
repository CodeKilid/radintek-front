const technologies = ['Next.js', 'React', 'Node', 'PostgreSQL', 'OpenAI', 'PWA', 'Figma', 'Vercel']
const projects = Array.from({ length: 8 }, () => 'نمونه کار')

export function StudioStack() {
  return (
    <div className="mx-auto max-w-7xl pb-6">
      <section
        id="studio-stack"
        dir="ltr"
        lang="en"
        aria-labelledby="stack-title"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-brand/15 px-3 py-5 font-mono text-xs tracking-wide text-muted sm:gap-x-8 lg:gap-x-10 lg:py-6 lg:text-[13px]"
      >
        <h2 id="stack-title" className="shrink-0 font-normal">
          <span aria-hidden="true" className="text-brand">{'// '}</span>STACK
        </h2>
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:gap-x-8 lg:gap-x-10">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </section>

      <section id="project-ticker" lang="fa" aria-label="نمونه کار" className="border-b border-brand/15">
        <div dir="ltr" className="@container overflow-hidden mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="motion-safe:animate-[project-ticker_28s_linear_infinite] motion-safe:hover:[animation-play-state:paused] flex w-max items-center py-5 sm:py-7">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden="true"
                className={`flex min-w-[100cqw] shrink-0 justify-around ${copy === 1 ? 'motion-reduce:hidden' : ''}`}
              >
                {projects.map((name, index) => (
                  <li key={index} className="flex shrink-0 items-center gap-6 ps-6 text-sm font-bold whitespace-nowrap sm:gap-8 sm:ps-8 sm:text-base">
                    <span dir="rtl" className={index % 2 === 0 ? 'text-brand' : 'text-muted'}>{name}</span>
                    <span className="text-brand/30">·</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

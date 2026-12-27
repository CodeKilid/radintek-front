import teamWalk from '../../../assets/radin-tech-team-walk.gif'
import teamWalkStill from '../../../assets/radin-tech-team-walk-still.webp'
import type { SiteCopy } from '../../../app/i18n/copy'
import { ProcessConversation } from './ProcessConversation'
import { ProcessWorkflow } from './ProcessWorkflow'

export function ProcessIllustration({ labels, stage }: { labels: SiteCopy['process']; stage: number }) {
  return (
    <div aria-hidden="true" className="relative grid aspect-square w-full max-w-48 shrink-0 place-items-center justify-self-center rounded-full border border-brand/10 bg-radial from-brand/10 to-transparent lg:max-w-72 xl:max-w-80">
      <div className="absolute inset-[8%] rounded-full border border-dashed border-brand/20" />

      {stage === 0 && <ProcessWorkflow />}

      {stage === 1 && (
        <picture className="relative block w-[112%] lg:w-[118%]">
          <source media="(prefers-reduced-motion: reduce)" srcSet={teamWalkStill} />
          <img
            src={teamWalk}
            alt=""
            width={944}
            height={312}
            loading="lazy"
            className="block h-auto w-full rounded-xl"
          />
        </picture>
      )}

      {stage === 2 && <ProcessConversation messages={labels.conversation} />}
    </div>
  )
}

import { useState } from 'react'
import type { Panel, SiteCopy } from '../app/i18n/copy'
import { Icon } from './Icon'

export function ChatWidget({ labels, onOpenPanel }: { labels: SiteCopy; onOpenPanel: (panel: Panel) => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const [showHint, setShowHint] = useState(true)

  return (
    <aside className="relative shrink-0">
      {isOpen && (
        <div id="chat-panel" dir="auto" className="absolute bottom-[calc(100%+.75rem)] left-0 w-64 rounded-2xl border border-white bg-white p-4 text-start shadow-card">
          <p className="font-extrabold">{labels.greeting}</p>
          <p className="mt-1 text-sm text-muted">{labels.chatPrompt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(['services', 'contact'] as const).map((panel) => (
              <button key={panel} type="button" className="rounded-full bg-canvas px-3 py-1.5 text-xs font-bold text-brand hover:bg-brand/10" onClick={() => {
                setIsOpen(false)
                onOpenPanel(panel)
              }}>{labels.nav[panel]}</button>
            ))}
          </div>
        </div>
      )}

      <div dir="ltr" className="flex items-end gap-2">
        <button type="button" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? labels.close : labels.chat} aria-expanded={isOpen} aria-controls={isOpen ? 'chat-panel' : undefined} className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_6px_20px_-4px_#6144e680] transition-colors hover:bg-[#5337cf] motion-reduce:transition-none lg:size-12 lg:rounded-[17px] lg:bg-[#171420] lg:text-[#e2d7ff] lg:shadow-card lg:hover:bg-[#2b2345]">
          <Icon name={isOpen ? 'close' : 'robot'} className="size-7" />
        </button>
        {showHint && !isOpen && (
          <div className="relative hidden min-h-12 rounded-[13px] bg-[#171420] shadow-card lg:block">
            <button type="button" onClick={() => setIsOpen(true)} dir="auto" className="min-h-12 rounded-[13px] py-1.5 pr-3 pl-5 text-start text-[10px] leading-tight text-white">
              <strong className="block font-extrabold">{labels.greeting}</strong>
              <span className="mt-0.5 block text-white/75">{labels.chatPrompt}</span>
            </button>
            <button type="button" onClick={() => setShowHint(false)} aria-label={labels.close} className="absolute top-0.5 left-0.5 grid size-4 place-items-center rounded-full text-white/70 hover:text-white">
              <Icon name="close" className="size-2" />
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}

import { useEffect, useRef, useState } from 'react'

export function ProcessConversation({ messages }: { messages: readonly string[] }) {
  const conversationRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const conversation = conversationRef.current
    if (!conversation) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.4) return
      setPlaying(true)
      observer.disconnect()
    }, { threshold: 0.4 })

    observer.observe(conversation)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={conversationRef}
      data-playing={playing ? 'true' : undefined}
      className="group/conversation relative flex w-[87%] flex-col gap-1.5 lg:gap-2"
    >
      {messages.map((message, index) => (
        <span
          key={message}
          style={{ animationDelay: `${120 + index * 440}ms` }}
          className={`motion-safe:group-data-[playing=true]/conversation:[animation-play-state:running] motion-safe:animate-[process-slide-in_300ms_ease-out_both_paused] w-fit rounded-xl px-2 py-1.5 text-[10px] font-bold lg:px-3 lg:py-2 lg:text-xs ${index % 2 === 0 ? 'self-start rounded-ss-sm bg-[#e7dffa]' : 'self-end rounded-ee-sm bg-[#624dc5] text-white'}`}
        >
          {message}
        </span>
      ))}
    </div>
  )
}

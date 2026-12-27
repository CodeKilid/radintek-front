import { useEffect, useId, useRef } from 'react'

const animationDelays = ["[animation-delay:0s]", "[animation-delay:-.6s]", "[animation-delay:-1.2s]", "[animation-delay:-1.8s]"]

const motion = 'motion-reduce:animate-none [animation-play-state:paused] group-data-[motion=running]/capability:[animation-play-state:running]'

type CapabilityId = 'web' | 'mobile' | 'ai' | 'software' | 'seo'

export function CapabilityArtwork({ id }: { id: CapabilityId }) {
  const artworkId = useId()
  const glassId = `${artworkId}-glass`
  const strokeId = `${artworkId}-stroke`
  const artworkRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const artwork = artworkRef.current
    if (!artwork) return
    let visible = false
    function updatePlayback() {
      artwork?.setAttribute('data-motion', visible && !document.hidden ? 'running' : 'paused')
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    }, { threshold: 0.1 })
    observer.observe(artwork)
    document.addEventListener('visibilitychange', updatePlayback)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
    }
  }, [])

  return (
    <svg ref={artworkRef} className="group/capability motion-safe:animate-[capability-art-enter_.65s_ease-out_both] [animation-play-state:paused] data-[motion=running]:[animation-play-state:running] block w-full h-auto mt-9.5 max-[768px]:max-w-110 max-[768px]:mt-5 max-[768px]:mx-auto max-[768px]:mb-[-24px]" data-artwork={id} viewBox="0 0 540 480" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={glassId} x1="100" y1="70" x2="400" y2="450" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#c7b2ff" stopOpacity=".25" />
        </linearGradient>
        <linearGradient id={strokeId} x1="130" y1="150" x2="440" y2="430" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8c60fa" stopOpacity=".7" /><stop offset="1" stopColor="#ad91ff" stopOpacity=".2" />
        </linearGradient>
      </defs>

      <g stroke="#d5c1ff" strokeWidth="1.5" opacity=".55">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-80 + i * 36} 370l350-190M${40 + i * 36} 480l350-190`} />)}
      </g>
      <circle cx="357" cy="175" r="115" stroke="#c6acff" strokeWidth="1.5" opacity=".65" />
      <g className={`${motion} [transform-origin:357px_175px] animate-[capability-orbit_36s_linear_infinite]`}>
        <circle cx="288" cy="83" r="5" fill="#a17aff" /><circle cx="471" cy="195" r="5" fill="#a17aff" />
      </g>

      <g className={`${motion} animate-[capability-layer-drift_9s_ease-in-out_infinite]`}>
        <rect x="120" y="172" width="292" height="204" rx="20" transform="rotate(-13 266 274)" fill={`url(#${glassId})`} stroke="#bda0ff" strokeWidth="2" />
      </g>
      <g className={`${motion} animate-[capability-layer-drift_8s_ease-in-out_-3s_infinite_reverse]`}>
        <rect x="147" y="145" width="296" height="177" rx="20" transform="rotate(9 295 233)" fill={`url(#${glassId})`} stroke="#d3bdff" strokeWidth="2" />
      </g>

      <g className={`${motion} animate-[capability-device-float_6s_ease-in-out_infinite]`}>
        {id === 'mobile' ? (
          <g transform="rotate(-10 285 230)" stroke="#8a5cf5" strokeWidth="2.5">
            <rect x="215" y="96" width="142" height="260" rx="26" fill={`url(#${glassId})`} />
            <path d="M262 113h48m-35 224h22" strokeLinecap="round" />
            <rect x="232" y="146" width="108" height="72" rx="12" />
            <path className={`${motion} [stroke-dasharray:1] animate-[capability-wave-draw_5s_ease-in-out_infinite]`} d="m246 191 20-17 20 9 23-22 16 7" pathLength="1" strokeLinecap="round" />
            <path d="M234 244h103m-103 18h76m-76 18h91" opacity=".6" />
            <g className={`${motion} animate-[capability-notification_6s_ease-in-out_infinite]`}>
              <rect x="298" y="221" width="103" height="42" rx="12" fill="#fbf8ff" stroke="#b695fa" strokeWidth="1.5" />
              <circle cx="314" cy="242" r="5" fill="#a47afb" stroke="none" />
              <path d="M328 237h57m-57 10h34" stroke="#b695fa" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g className={`${motion} animate-[capability-notification_6s_ease-in-out_infinite] [animation-delay:-3s]`}>
              <rect x="179" y="286" width="103" height="36" rx="12" fill="#fbf8ff" stroke="#b695fa" strokeWidth="1.5" />
              <path d="m191 304 4 4 7-9m10 1h55m-55 9h33" stroke="#a47afb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        ) : (
          <g transform="rotate(-8 277 200)">
            <rect x="145" y="125" width="264" height="137" rx="17" fill={`url(#${glassId})`} stroke="#8757f8" strokeWidth="2.3" />
            <path d="M146 153h261" stroke="#bca1ff" strokeWidth="2" />
            {[163, 177, 191].map((x, index) => <circle key={x} className={`${motion} animate-[capability-status-pulse_3s_ease-in-out_infinite] ${animationDelays[index]}`} cx={x} cy="139" r="4" fill="#8555ee" />)}

            {id === 'web' && <g strokeWidth="2.5" strokeLinecap="round">
              <path d="M171 198c30 17 51 24 83 7s50-35 82-21 38 24 47 23" stroke="#c5acff" />
              <path className={`${motion} [stroke-dasharray:1] animate-[capability-wave-draw_5s_ease-in-out_infinite]`} d="M171 198c30 17 51 24 83 7s50-35 82-21 38 24 47 23" pathLength="1" stroke="#9262f8" />
              <g className={`${motion} animate-[capability-cursor-move_5s_ease-in-out_infinite]`} stroke="#9565ef" strokeWidth="1.7" strokeLinejoin="round">
                <path d="m327 204 2 22 6-7 9-2-17-13Z" fill="#f9f4ff" />
                <circle className={`${motion} [transform-box:fill-box] [transform-origin:center] animate-[capability-cursor-click_5s_ease-out_infinite]`} cx="327" cy="204" r="10" stroke="#a780fa" />
              </g>
            </g>}

            {id === 'ai' && <g stroke="#9b70f7" strokeWidth="2">
              <path className={`${motion} [transform-box:fill-box] [transform-origin:center] animate-[capability-ai-think_3s_ease-in-out_infinite]`} d="m278 171 10 20 22 10-22 10-10 21-10-21-22-10 22-10 10-20Z" fill="#dac8ff" fillOpacity=".4" />
              <path d="m223 185 23 12m64 7 21 15m-104 13 27-22m48-22 27-14" opacity=".35" />
              <path className={`${motion} animate-[capability-data-flow_2s_linear_infinite]`} d="m223 185 23 12m64 7 21 15m-104 13 27-22m48-22 27-14" strokeDasharray="3 7" />
              {[[223, 185], [331, 219], [227, 232], [329, 174]].map(([x, y], index) => <circle key={index} className={`${motion} [transform-box:fill-box] [transform-origin:center] animate-[capability-node-pulse_2.4s_ease-in-out_infinite] ${animationDelays[index]}`} cx={x} cy={y} r="5" fill="#a87ff8" stroke="none" />)}
            </g>}

            {id === 'software' && <g stroke="#9b70f7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path className={`${motion} animate-[capability-code-expand_3.5s_ease-in-out_infinite]`} d="m241 178-22 22 22 22" />
              <path className={`${motion} animate-[capability-code-expand-right_3.5s_ease-in-out_infinite]`} d="m315 178 22 22-22 22" />
              <path className={`${motion} animate-[capability-status-pulse_3.5s_ease-in-out_infinite]`} d="m286 169-16 62" />
              <path className={`${motion} animate-[capability-data-flow_2s_linear_infinite]`} d="M278 262v17m-72 0h144m-144 0v12m72-12v12m72-12v12" strokeWidth="1.5" strokeDasharray="3 7" opacity=".7" />
              {[182, 254, 326].map((x, index) => <g key={x}>
                <rect x={x} y="291" width="48" height="28" rx="7" fill="#f6efff" stroke="#c0a3f7" strokeWidth="1.5" />
                <circle className={`${motion} animate-[capability-status-pulse_2s_ease-in-out_infinite] ${animationDelays[index]}`} cx={x + 12} cy="305" r="3" fill="#9b70f7" stroke="none" />
                <path d={`M${x + 23} 302h14m-14 6h9`} stroke="#c0a3f7" strokeWidth="1.5" />
              </g>)}
            </g>}

            {id === 'seo' && <g stroke="#9b70f7" strokeWidth="3" strokeLinecap="round">
              <path className={`${motion} [transform-box:fill-box] [transform-origin:center_bottom] animate-[capability-bar-grow_4s_ease-in-out_infinite] [animation-delay:0s]`} d="M193 231v-25" />
              <path className={`${motion} [transform-box:fill-box] [transform-origin:center_bottom] animate-[capability-bar-grow_4s_ease-in-out_infinite] [animation-delay:-.6s]`} d="M220 231v-43" />
              <path className={`${motion} [transform-box:fill-box] [transform-origin:center_bottom] animate-[capability-bar-grow_4s_ease-in-out_infinite] [animation-delay:-1.2s]`} d="M247 231v-61" />
              <g className={`${motion} animate-[capability-search-scan_5s_ease-in-out_infinite]`}>
                <circle cx="319" cy="191" r="21" fill="#f6efff" fillOpacity=".6" />
                <path d="m335 207 20 20" />
                <path className={`${motion} animate-[capability-scan-line_2s_ease-in-out_infinite]`} d="M306 191h26" strokeWidth="1.5" opacity=".7" />
              </g>
            </g>}
          </g>
        )}
      </g>

      <g className={`${motion} animate-[capability-device-float_7s_ease-in-out_-2s_infinite_reverse]`}>
        <rect x="302" y="275" width="112" height="130" rx="23" transform="rotate(11 358 340)" fill={`url(#${glassId})`} stroke={`url(#${strokeId})`} strokeWidth="2" />
        <circle cx="356" cy="311" r="15" stroke="#bea0ff" strokeWidth="2" opacity=".7" />
        <circle className={`${motion} animate-[capability-status-pulse_3s_ease-in-out_infinite]`} cx="356" cy="311" r="5" fill="#bea0ff" opacity=".45" />
      </g>
    </svg>
  )
}

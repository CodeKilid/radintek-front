import { useEffect, useRef, useState } from 'react'
import robot from '../../../assets/hero-robot-body.webp'
import { RobotRings } from './RobotRings'

const eyeCenters = ['41.5%', '58.5%']

export function HeroRobot() {
  const frame = useRef<HTMLDivElement>(null)
  const [gaze, setGaze] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let animationFrame = 0

    function lookAt(clientX: number, clientY: number) {
      if (!frame.current) return
      const { left, top, width, height } = frame.current.getBoundingClientRect()
      const x = clientX - (left + width * 0.5)
      const y = clientY - (top + height * 0.58)
      const distance = Math.max(width * 0.7, Math.hypot(x, y), 1)

      setGaze({ x: x / distance, y: y / distance })
    }

    function trackPointer(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => lookAt(event.clientX, event.clientY))
    }

    function lookAtClick(event: MouseEvent) {
      if (event.detail === 0) return
      cancelAnimationFrame(animationFrame)
      lookAt(event.clientX, event.clientY)
    }

    window.addEventListener('pointermove', trackPointer, { passive: true })
    window.addEventListener('click', lookAtClick)
    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', trackPointer)
      window.removeEventListener('click', lookAtClick)
    }
  }, [])

  return (
    <div ref={frame} className="pointer-events-none absolute top-1/2 left-1/2 w-[78%] -translate-1/2 sm:top-[11%] sm:w-[51%] sm:translate-y-0">
      <RobotRings>
        <div
          className="relative z-10 drop-shadow-[0_10px_15px_#4c358c24] transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ transform: `perspective(650px) rotateY(${gaze.x * 13}deg) rotateX(${-gaze.y * 9}deg) rotateZ(${gaze.x * 3}deg)` }}
        >
          <img src={robot} alt="" width="800" height="464" fetchPriority="high" className="block h-auto w-full" />
          <div
            className="absolute inset-0 transition-transform duration-100 ease-out motion-reduce:transition-none"
            style={{ transform: `translate(${gaze.x * 4.5}%, ${gaze.y * 4.5}%)` }}
          >
            {eyeCenters.map((left) => (
              <span key={left} className="motion-safe:animate-[robot-blink_6.4s_ease-in-out_infinite] absolute top-[58%] h-[18.5%] w-[4.15%] -translate-1/2 rounded-full bg-[#dec3ff] shadow-[0_0_1.7cqw_0.4cqw_#b374fd99]" style={{ left }} />
            ))}
          </div>
        </div>
      </RobotRings>
    </div>
  )
}

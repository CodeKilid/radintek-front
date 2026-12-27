import { useId, type ReactNode } from 'react'

const rings = [
  { radius: 344, depth: 66, tilt: -22, motion: "motion-safe:animate-[robot-ring-outer_8s_ease-in-out_infinite]", shimmer: "motion-safe:animate-[robot-ring-light_5s_linear_infinite]" },
  { radius: 306, depth: 49, tilt: 17, motion: "motion-safe:animate-[robot-ring-inner_6.5s_ease-in-out_infinite]", shimmer: "motion-safe:animate-[robot-ring-light_5s_linear_infinite] motion-safe:[animation-direction:reverse] motion-safe:[animation-duration:4s]" },
]

export function RobotRings({ children }: { children: ReactNode }) {
  const id = useId()

  return (
    <>
      {(['back', 'front'] as const).map((layer) => (
        <svg key={layer} viewBox="0 0 800 464" className={`absolute inset-0 size-full overflow-visible ${layer === 'front' ? 'z-20' : ''}`}>
          {layer === 'back' && (
            <defs>
              <clipPath id={`${id}-back`}><rect x="-380" y="-120" width="760" height="120.5" /></clipPath>
              <clipPath id={`${id}-front`}><rect x="-380" y="0" width="760" height="120" /></clipPath>
              <linearGradient id={`${id}-chrome`} x1="0%" y1="0%" x2="95%" y2="100%">
                <stop offset="0" stopColor="#eee8fe" />
                <stop offset=".26" stopColor="#8e79b1" />
                <stop offset=".48" stopColor="#372e4b" />
                <stop offset=".7" stopColor="#c1b3e0" />
                <stop offset=".86" stopColor="#f8efff" />
                <stop offset="1" stopColor="#6b638d" />
              </linearGradient>
            </defs>
          )}
          <g transform="translate(400 320)">
            {rings.map(({ radius, depth, tilt, motion, shimmer }) => (
              <g key={motion} className={motion} style={{ rotate: `${tilt}deg` }}>
                <g clipPath={`url(#${id}-${layer})`} fill="none">
                  <ellipse rx={radius} ry={depth} stroke="#625275" strokeWidth="13" />
                  <ellipse rx={radius} ry={depth} stroke={`url(#${id}-chrome)`} strokeWidth="11" />
                  <ellipse rx={radius - 0.8} ry={depth - 1.8} stroke="#f4eaff" strokeWidth="2" opacity=".65" />
                  <ellipse className={shimmer} rx={radius} ry={depth} pathLength="100" stroke="#fff5ff" strokeWidth="4" strokeLinecap="round" strokeDasharray="9 91" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      ))}
      {children}
    </>
  )
}

import type { SVGProps } from 'react'

const paths = {
  home: <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z" />,
  appGrid: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="3" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a20 20 0 0 0 18 0M12 12v3" /></>,
  article: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7h6M9 11h6M9 15h4" /></>,
  message: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9.3 9.3 0 0 1-4-.9L3 21l1.9-5.5a9.3 9.3 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  up: <path d="M6 18 18 6M8 6h10v10" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  user: <><circle cx="12" cy="8" r="3" /><path d="M5 20v-1a7 5 0 0 1 14 0v1" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  robot: <><rect x="4" y="6" width="16" height="14" rx="5" /><path d="M12 6V3M2 12v4m20-4v4m-13-4v2m6-2v2" /></>,
  mobile: <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 5h4m-3 14h2" /></>,
  sparkle: <path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" />,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />,
  search: <><circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" /></>,
  bag: <path d="M3 7h18l-2 13H5L3 7Zm5 0a4 4 0 0 1 8 0" />,
  browser: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18" /></>,
  pen: <><path d="m3 2 14 4 2 7-6 6-7-2L3 2Zm10 17 6-6 3 3-6 6-3-3Z" /><circle cx="12" cy="11" r="2" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" /></>,
  grid: <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" />,
  trend: <path d="m3 17 6-6 4 4 8-8m-6 0h6v6" />,
  pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  building: <path d="M3 21h18M5 21V6l8-3v18m0-12h6v12M8 9h2m-2 4h2m-2 4h2m6-4h1m-1 4h1" />,
  hourglass: <path d="M5 2h14M5 22h14M7 2v3c0 3 2 5 5 7-3 2-5 4-5 7v3M17 2v3c0 3-2 5-5 7 3 2 5 4 5 7v3" />,
  comment: <><path d="M7 3h10a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5h-3l-5 4v-4H7a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z" /><path d="M8 10h.01M12 10h.01M16 10h.01" strokeWidth="2.5" /></>,
  bookmark: <path d="M6 22V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v17l-6-4-6 4Z" />,
  bookmarkAdd: <path d="M12 3H8a3 3 0 0 0-3 3v16l7-4 7 4V10m-3-5h6m-3-3v6" />,
}

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {paths[name]}
    </svg>
  )
}

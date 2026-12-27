import type { Locale } from '../../../app/i18n/copy'
import type { TeamMember } from '../data/members'

type TeamPortraitProps = {
  member: TeamMember
  locale: Locale
  className?: string
  decorative?: boolean
}

export function TeamPortrait({ member, locale, className = '', decorative = false }: TeamPortraitProps) {
  const initials = member.name[locale].split(/\s+/).slice(0, 2).map(part => part[0]).join(' ')

  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : member.name[locale]}
      aria-hidden={decorative || undefined}
      className={`block size-full bg-cover bg-center ${className}`}
      style={member.image ? { backgroundImage: `url("${member.image.src}")`, backgroundPosition: member.image.position } : undefined}
    >
      {!member.image && (
        <svg viewBox="0 0 160 160" aria-hidden="true" className="size-full rounded-[inherit] bg-[#eee8f6] text-[#b2a7c4]">
          <circle cx="80" cy="54" r="26" fill="currentColor" />
          <path d="M24 148v-12a56 56 0 0 1 112 0v12Z" fill="currentColor" />
          <text x="80" y="132" textAnchor="middle" fill="#fcfbfe" fontSize="20" fontWeight="700">{initials}</text>
        </svg>
      )}
    </span>
  )
}

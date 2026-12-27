import type { Locale } from '../../../app/i18n/copy'
import type { TeamMember } from '../data/members'

type TeamPortraitProps = {
  member: TeamMember
  locale: Locale
  className?: string
  decorative?: boolean
}

export function TeamPortrait({ member, locale, className = '', decorative = false }: TeamPortraitProps) {
  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : member.name[locale]}
      aria-hidden={decorative || undefined}
      className={`block size-full bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url("${member.image.src}")`, backgroundPosition: member.image.position, backgroundSize: member.image.size }}
    />
  )
}

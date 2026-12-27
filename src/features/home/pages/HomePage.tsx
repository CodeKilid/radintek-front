import type { Locale, Panel, SiteCopy } from '../../../app/i18n/copy'
import { Hero } from '../components/Hero'
import { SelectedWorks } from '../../projects/components/SelectedWorks'
import { Services } from '../../services/components/Services'
import { ProjectConfigurator } from '../../project-request/components/ProjectConfigurator'
import { TeamSpotlight } from '../../team/components/TeamSpotlight'

type HomePageProps = {
  labels: SiteCopy
  locale: Locale
  onOpenPanel: (panel: Panel) => void
}

export function HomePage({ labels, locale, onOpenPanel }: HomePageProps) {
  return (
    <>
      <Hero labels={labels} onOpenPanel={onOpenPanel} />
      <SelectedWorks locale={locale} onContact={() => onOpenPanel('contact')} />
      <Services locale={locale} onStartProject={() => onOpenPanel('contact')} />
      <TeamSpotlight locale={locale} />
      <ProjectConfigurator locale={locale} onRequireLogin={() => onOpenPanel('login')} />
    </>
  )
}

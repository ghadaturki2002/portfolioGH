'use client'

/**
 * 02 · PROJETS — planche de conception (CAO), trois études de cas en grand format (TUNIAOS, GenARino,
 * Crack Scout), puis l'index filtrable de toutes les réalisations.
 */
import { useLanguage } from './LanguageProvider'
import { projects } from '@/lib/content'
import { SectionHeader } from './ui/kit'
import DesignSheets from './projects/DesignSheets'
import CaseStudy from './projects/CaseStudy'
import ProjectIndex from './projects/ProjectIndex'

const flagships = projects.filter((p) => p.flagship)

export default function Projects() {
  const { t } = useLanguage()
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeader
          index={2}
          kicker={t('projects.kicker')}
          title={t('projects.title')}
          intro={t('projects.intro')}
          titleId="projects-title"
        />
        <DesignSheets />
        <div className="mt-24 space-y-28 md:mt-28 md:space-y-36">
          {flagships.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} total={flagships.length} />
          ))}
        </div>
        <ProjectIndex />
      </div>
    </section>
  )
}

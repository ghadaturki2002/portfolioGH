'use client'

/**
 * PLANCHE DE CONCEPTION : aperçu des modèles CAO et de la mise en plan.
 * Chaque vignette renvoie à l'étude de cas ou à la fiche du projet.
 */
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../LanguageProvider'
import { designSheets } from '@/lib/content'
import { Reveal } from '../ui/kit'

export default function DesignSheets() {
  const { language, t } = useLanguage()
  return (
    <div id="conception" className="mt-14 scroll-mt-24">
      <Reveal>
        <p className="label text-accent">{t('projects.sheets.kicker')}</p>
        <h3 className="heading mt-3 text-[clamp(1.6rem,3vw,2.3rem)] text-ink">{t('projects.sheets.title')}</h3>
      </Reveal>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {designSheets.map((s, i) => (
          <Reveal as="li" key={s.src} delay={(i % 3) * 60} className="card overflow-hidden transition-colors hover:border-hairline-strong">
            <a href={s.href} className="group block">
              <span className={`relative block aspect-[4/3] overflow-hidden border-b ${s.fit === 'contain' ? 'bg-white' : 'bg-surface-2'}`}>
                <Image
                  src={s.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${s.fit === 'contain' ? 'object-contain p-2' : 'object-cover'}`}
                />
              </span>
              <span className="flex items-start justify-between gap-3 p-5">
                <span>
                  <span className="heading block text-[1.05rem] text-ink">{s.title[language]}</span>
                  <span className="mono mt-1.5 block text-[0.8125rem] text-ink-soft">{s.detail[language]}</span>
                </span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

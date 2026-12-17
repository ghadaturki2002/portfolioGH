'use client'

/**
 * 07 · INTERNATIONAL — expériences internationales (Erasmus+ à Nice, AIESEC à
 * İzmit) et engagements associatifs, fidèles au CV.
 */
import Image from 'next/image'
import { ArrowUpRight, Download, Globe2, Newspaper } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import { engagements } from '@/lib/content'
import { Reveal, SectionHeader } from './ui/kit'

export default function Engagements() {
  const { language, t } = useLanguage()
  return (
    <section id="international" aria-labelledby="international-title" className="section border-t">
      <div className="container-x">
        <SectionHeader index={7} kicker={t('engagements.kicker')} title={t('engagements.title')} titleId="international-title" />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {engagements.map((e, i) => (
            <Reveal
              as="li"
              key={e.title.en}
              delay={(i % 2) * 70}
              className={`card flex flex-col p-6 ${e.international ? 'border-hairline-strong' : ''} ${e.gallery || e.press ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="mono tabular text-[0.875rem] text-ink-soft">{e.period[language]}</p>
                {e.country && (
                  <span className="label inline-flex items-center gap-1.5 rounded border px-2 py-1 text-ink-soft">
                    <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {e.country}
                  </span>
                )}
              </div>
              <h3 className="heading mt-4 text-[1.15rem] text-ink">{e.title[language]}</h3>
              <p className="mt-1 text-[0.95rem] font-medium text-ink-soft">{e.org[language]}</p>
              <p className="mt-3 leading-relaxed text-ink">{e.description[language]}</p>
              {e.gallery && (
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {e.gallery.map((g) => (
                    <li key={g.src}>
                      <a
                        href={g.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block aspect-[4/3] overflow-hidden rounded-md border bg-surface-2"
                      >
                        <Image
                          src={g.src}
                          alt={g.alt[language]}
                          fill
                          sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {e.press && (
                <a
                  href={e.press.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 block rounded-md border border-hairline-strong bg-surface-2/60 p-5 transition-colors hover:border-ink-soft"
                >
                  <span className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-accent">
                    <Newspaper className="h-4 w-4" aria-hidden="true" />
                    {t('engagements.press')}
                    <span className="text-ink-faint">{e.press.outlet[language]}</span>
                  </span>
                  <span className="heading mt-4 block text-[1.25rem] text-ink">{e.press.quote[language]}</span>
                  <span className="mt-1 block text-[0.9rem] text-ink-soft">{e.press.note[language]}</span>
                  <span lang="fr" className="mt-4 block leading-relaxed text-ink-soft">{e.press.title}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-accent group-hover:underline group-hover:underline-offset-4">
                    {t('engagements.read')}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              )}
              {e.file && (
                <a
                  href={e.file.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-4 text-[0.9rem] text-ink-soft hover:text-ink"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span className="link">{e.file.label[language]}</span>
                </a>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

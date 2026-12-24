import projectsData from '@/data/projectsData'
import { pentests } from '@/data/experienceData'
import Card from '@/components/Card'
import PageHeader from '@/components/PageHeader'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects' })

export default function Projects() {
  const years = [...new Set(pentests.map((p) => p.year))]

  return (
    <>
      <PageHeader title="Projects" />
      {projectsData.length > 0 && (
        <section className="pb-14">
          <h2 className="display mb-5 text-2xl">Tools and research</h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {projectsData.map((d) => (
              <Card
                key={d.title}
                title={d.title}
                description={d.description}
                imgSrc={d.imgSrc}
                href={d.href}
              />
            ))}
          </ul>
        </section>
      )}
      <section>
        <h2 className="display text-2xl">Pentest experience</h2>
        <p className="mb-6 mt-2 text-gray-600 dark:text-gray-400">
          Freelance engagements, listed without client names.
        </p>
        {years.map((year) => (
          <div
            key={year}
            className="grid border-t border-gray-200 py-5 dark:border-gray-800 sm:grid-cols-[8rem_1fr]"
          >
            <h3 className="display pb-2 text-xl text-gray-500 dark:text-gray-400">{year}</h3>
            <ul className="space-y-3">
              {pentests
                .filter((p) => p.year === year)
                .map(({ target, method }) => (
                  <li key={target} className="flex items-baseline justify-between gap-6">
                    <span className="font-medium">{target}</span>
                    <span className="shrink-0 text-sm text-gray-600 dark:text-gray-400">
                      {method}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}

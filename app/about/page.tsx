import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { jobs } from '@/data/experienceData'
import AuthorLayout from '@/layouts/AuthorLayout'
import { coreContent } from 'pliny/utils/contentlayer'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'About' })

export default function Page() {
  const author = allAuthors.find((p) => p.slug === 'default') as Authors
  const mainContent = coreContent(author)

  return (
    <>
      <AuthorLayout content={mainContent}>
        <MDXLayoutRenderer code={author.body.code} />
        <section className="not-prose mt-10">
          <h2 className="display text-2xl">Work experience</h2>
          <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {jobs.map(({ title, period }) => (
              <li
                key={title + period}
                className="flex flex-col gap-x-6 gap-y-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-medium">{title}</span>
                <span className="shrink-0 text-sm text-gray-600 dark:text-gray-400">{period}</span>
              </li>
            ))}
          </ul>
        </section>
      </AuthorLayout>
    </>
  )
}

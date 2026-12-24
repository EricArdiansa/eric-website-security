import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import GithubSlugger from 'github-slugger'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
}

interface TocItem {
  value: string
  url: string
  depth: number
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

function TableOfContents({ items }: { items: TocItem[] }) {
  return (
    <ul className="space-y-2.5 text-sm leading-snug">
      {items.map(({ value, url, depth }) => (
        <li key={url} className={depth > 2 ? 'pl-4' : ''}>
          <a
            href={url}
            className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
          >
            {value}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { date, title, tags, readingTime } = content
  // contentlayer types this field as string, but it holds the list of headings.
  // pliny's extractTocHeadings slugifies with a SHARED github-slugger whose counters
  // accumulate across posts and dev rebuilds, so its urls drift (e.g. #conclusion-13)
  // and stop matching the clean ids rehype-slug assigns to the headings — clicking a
  // TOC link then changes the hash but never scrolls. Re-slug here with a fresh slugger
  // (same library, per page, same heading order) so the urls line up again.
  const slugger = new GithubSlugger()
  const toc = (content.toc as unknown as TocItem[])
    .map((item) => ({ ...item, url: `#${slugger.slug(item.value)}` }))
    .filter((item) => item.depth > 1)

  return (
    <>
      <ScrollTopAndComment />
      <article>
        <header className="max-w-4xl pb-8 pt-6">
          <PageTitle>{title}</PageTitle>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-gray-600 dark:text-gray-400">
            {authorDetails.map((author) => (
              <Link
                key={author.name}
                href="/about"
                className="font-medium text-gray-900 hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400"
              >
                {author.name}
              </Link>
            ))}
            <span>
              <time dateTime={date}>
                {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
              </time>
              , {readingTime.text}
            </span>
          </div>
        </header>
        <div className="grid gap-x-16 border-t border-gray-200 dark:border-gray-800 lg:grid-cols-[minmax(0,1fr)_14rem]">
          <div className="min-w-0">
            {toc.length > 1 && (
              <details className="border-b border-gray-200 py-4 dark:border-gray-800 lg:hidden">
                <summary className="cursor-pointer font-medium">On this page</summary>
                <div className="pt-4">
                  <TableOfContents items={toc} />
                </div>
              </details>
            )}
            <div className="prose max-w-none py-8 dark:prose-invert">{children}</div>
            {tags && (
              <div className="flex flex-wrap">
                {tags.map((tag) => (
                  <Tag key={tag} text={tag} />
                ))}
              </div>
            )}
          </div>
          {toc.length > 1 && (
            <nav
              aria-label="On this page"
              className="sticky top-0 hidden max-h-screen self-start overflow-y-auto py-10 lg:block"
            >
              <p className="mb-4 font-medium">On this page</p>
              <TableOfContents items={toc} />
            </nav>
          )}
        </div>
        {(next || prev) && (
          <footer className="mt-14 grid gap-x-12 gap-y-8 border-t border-gray-200 pt-8 dark:border-gray-800 sm:grid-cols-2">
            {[
              { label: 'Older post', post: prev },
              { label: 'Newer post', post: next },
            ].map(
              ({ label, post }) =>
                post?.path && (
                  <div key={label}>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
                    <Link
                      href={`/${post.path}`}
                      className="display mt-2 block text-lg hover:text-primary-600 dark:hover:text-primary-400"
                    >
                      {post.title}
                    </Link>
                  </div>
                )
            )}
          </footer>
        )}
      </article>
    </>
  )
}

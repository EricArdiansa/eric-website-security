'use client'

import { useState } from 'react'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const prevPage = currentPage > 1
  const nextPage = currentPage < totalPages

  return (
    <nav aria-label="Pagination" className="flex justify-between pb-8 pt-6">
      {prevPage ? (
        <Link href={currentPage === 2 ? '/blog' : `/blog/page/${currentPage - 1}`} rel="prev">
          Previous
        </Link>
      ) : (
        <span className="opacity-50">Previous</span>
      )}
      <span>
        {currentPage} of {totalPages}
      </span>
      {nextPage ? (
        <Link href={`/blog/page/${currentPage + 1}`} rel="next">
          Next
        </Link>
      ) : (
        <span className="opacity-50">Next</span>
      )}
    </nav>
  )
}

function countTags(posts: CoreContent<Blog>[]) {
  const counts: Record<string, number> = {}
  posts.forEach((post) =>
    post.tags?.forEach((tag) => {
      counts[slug(tag)] = (counts[slug(tag)] || 0) + 1
    })
  )
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const [activeTag, setActiveTag] = useState('')

  const selectTag = (tag: string) => {
    setActiveTag(tag)
    window.scrollTo({ top: 0 })
  }

  // A selected topic searches all posts, not only the current page
  const pagePosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts
  const displayPosts = activeTag
    ? posts.filter((post) => post.tags?.some((tag) => slug(tag) === activeTag))
    : pagePosts

  return (
    <div className="flex pt-6 md:gap-12 lg:gap-20">
      <aside className="hidden max-h-[calc(100vh-3rem)] w-[260px] shrink-0 self-start overflow-auto rounded bg-gray-50 px-6 py-8 shadow-md dark:bg-gray-900/70 dark:shadow-gray-800/40 md:sticky md:top-6 md:block">
        <button
          onClick={() => selectTag('')}
          aria-pressed={!activeTag}
          className={`font-bold uppercase hover:text-primary-500 ${
            activeTag
              ? 'text-gray-700 dark:text-gray-300'
              : 'text-primary-600 dark:text-primary-500'
          }`}
        >
          {title}
        </button>
        <ul className="mt-3 space-y-3 pl-3">
          {countTags(posts).map(([tag, count]) => (
            <li key={tag}>
              <button
                onClick={() => selectTag(tag)}
                aria-pressed={activeTag === tag}
                className={`text-left text-sm font-medium uppercase hover:text-primary-500 dark:hover:text-primary-500 ${
                  activeTag === tag
                    ? 'text-primary-600 dark:text-primary-500'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                {`${tag} (${count})`}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="min-w-0 flex-1">
        <div className={activeTag ? 'pb-4' : 'pb-4 md:sr-only'}>
          <h1 className="display text-3xl">{activeTag ? activeTag.toUpperCase() : title}</h1>
          {activeTag && (
            <button onClick={() => selectTag('')} className="text-link mt-1">
              Show all posts
            </button>
          )}
        </div>
        <ul>
          {displayPosts.map(({ path, date, title, summary, tags }) => (
            <li key={path} className="pb-10">
              <article>
                <time
                  dateTime={date}
                  className="font-medium leading-6 text-gray-500 dark:text-gray-400"
                >
                  {formatDate(date, siteMetadata.locale)}
                </time>
                <h2 className="display mt-1 text-2xl">
                  <Link
                    href={`/${path}`}
                    className="hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {title}
                  </Link>
                </h2>
                <div className="mt-1 flex flex-wrap">
                  {tags?.map((tag) => (
                    <Tag key={tag} text={tag} onClick={() => selectTag(slug(tag))} />
                  ))}
                </div>
                <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">{summary}</p>
              </article>
            </li>
          ))}
        </ul>
        {pagination && pagination.totalPages > 1 && !activeTag && <Pagination {...pagination} />}
      </div>
    </div>
  )
}

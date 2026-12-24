import Link from '@/components/Link'
import PageHeader from '@/components/PageHeader'

export default function NotFound() {
  return (
    <PageHeader title="Page not found">
      <p>The page may have moved, or the link is wrong.</p>
      <Link href="/blog" className="text-link mt-4 inline-block">
        Go to the blog
      </Link>
    </PageHeader>
  )
}

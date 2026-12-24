'use client'

import { usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'

const NavLinks = () => {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
      {headerNavLinks.map(({ href, title }) => {
        const active = pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`border-b-2 py-1 font-medium ${
              active
                ? 'border-primary-500'
                : 'border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
            }`}
          >
            {title}
          </Link>
        )
      })}
    </nav>
  )
}

export default NavLinks

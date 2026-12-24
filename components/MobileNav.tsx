'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Dialog } from '@headlessui/react'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'

const MobileNav = () => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const close = () => setOpen(false)

  return (
    <>
      <button aria-label="Open menu" onClick={() => setOpen(true)} className="p-1 md:hidden">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-7 w-7">
          <path strokeWidth={2} strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <Dialog open={open} onClose={close} className="md:hidden">
        <Dialog.Panel className="fixed inset-0 z-20 overflow-y-auto bg-white px-4 font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100 sm:px-6">
          <div className="flex h-[109px] items-center justify-between">
            <Dialog.Title className="display text-xl">Menu</Dialog.Title>
            <button aria-label="Close menu" onClick={close} className="p-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-7 w-7">
                <path strokeWidth={2} strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Main" className="mt-4 flex flex-col">
            {headerNavLinks.map(({ href, title }) => {
              const active = pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  aria-current={active ? 'page' : undefined}
                  className={`display border-t border-gray-200 py-4 text-2xl dark:border-gray-800 ${
                    active ? 'text-primary-600 dark:text-primary-400' : ''
                  }`}
                >
                  {title}
                </Link>
              )
            })}
          </nav>
        </Dialog.Panel>
      </Dialog>
    </>
  )
}

export default MobileNav

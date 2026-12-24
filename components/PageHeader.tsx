import { ReactNode } from 'react'

interface Props {
  title: string
  children?: ReactNode
}

export default function PageHeader({ title, children }: Props) {
  return (
    <div className="pb-8 pt-6">
      <h1 className="display max-w-3xl text-3xl sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 max-w-xl text-gray-600 dark:text-gray-400">{children}</div>}
    </div>
  )
}

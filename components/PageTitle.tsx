import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return <h1 className="display text-3xl sm:text-4xl">{children}</h1>
}

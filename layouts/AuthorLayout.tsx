import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, linkedin, github } = content

  return (
    <div className="grid gap-x-16 gap-y-10 pt-6 md:grid-cols-[14rem_1fr]">
      <div>
        {avatar && (
          <Image src={avatar} alt="" width={448} height={448} priority className="w-36 md:w-full" />
        )}
        <div className="mt-6 space-y-2 text-gray-600 dark:text-gray-400">
          <p>{occupation}</p>
          {company && <p>{company}</p>}
        </div>
        <div className="mt-6 flex gap-5">
          <SocialIcon kind="mail" href={`mailto:${email}`} size={6} />
          <SocialIcon kind="github" href={github} size={6} />
          <SocialIcon kind="linkedin" href={linkedin} size={6} />
          <SocialIcon kind="twitter" href={twitter} size={6} />
        </div>
      </div>
      <div>
        <h1 className="display text-3xl sm:text-4xl">{name}</h1>
        <div className="prose mt-6 max-w-none dark:prose-invert">{children}</div>
      </div>
    </div>
  )
}

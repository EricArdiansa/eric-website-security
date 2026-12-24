import Image from './Image'
import Link from './Link'

const Card = ({ title, description, imgSrc, href }) => (
  <li className="flex gap-5 rounded-md border-2 border-gray-200 p-6 dark:border-gray-800">
    {imgSrc && (
      <Image
        alt=""
        src={imgSrc}
        className="h-12 w-12 shrink-0 rounded bg-white object-contain"
        width={96}
        height={96}
      />
    )}
    <div>
      <h2 className="display text-xl">{title}</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">{description}</p>
      {href && (
        <Link href={href} className="text-link mt-3 inline-block" aria-label={`Link to ${title}`}>
          Learn more &rarr;
        </Link>
      )}
    </div>
  </li>
)

export default Card

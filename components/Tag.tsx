interface Props {
  text: string
  onClick?: () => void
}

// Clickable in the blog list (filters it), plain text elsewhere
const Tag = ({ text, onClick }: Props) => {
  const label = text.split(' ').join('-')

  return onClick ? (
    <button
      onClick={onClick}
      className="mr-3 text-sm font-medium uppercase text-primary-600 hover:text-primary-700 dark:text-primary-500 dark:hover:text-primary-400"
    >
      {label}
    </button>
  ) : (
    <span className="mr-3 text-sm font-medium uppercase text-gray-500 dark:text-gray-400">
      {label}
    </span>
  )
}

export default Tag

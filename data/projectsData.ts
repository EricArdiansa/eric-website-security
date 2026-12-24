interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

// Tools and research. The section appears on /projects once this list has an entry, e.g.
// {
//   title: 'Tool name',
//   description: 'What it does.',
//   imgSrc: '/static/images/python.png',
//   href: 'https://github.com/EricArdiansa/...',
// },
const projectsData: Project[] = []

export default projectsData

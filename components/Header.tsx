import siteMetadata from '@/data/siteMetadata'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import NavLinks from './NavLinks'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  return (
    <header className="flex items-center justify-between gap-6 py-8">
      <Link href="/blog" aria-label={siteMetadata.headerTitle} className="flex items-center gap-3">
        {/* The logo is white, so it needs its black tile in light mode too */}
        <span className="block bg-black">
          <Logo aria-hidden="true" />
        </span>
        <span className="display hidden text-xl sm:block md:hidden lg:block">
          {siteMetadata.headerTitle}
        </span>
      </Link>
      <div className="flex items-center gap-3 md:gap-4">
        <div className="md:mr-4">
          <NavLinks />
        </div>
        <SearchButton />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header

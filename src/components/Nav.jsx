import { profile } from '../data.jsx'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-pine text-white">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#main" className="display whitespace-nowrap py-2 text-base sm:text-lg">
          {profile.business}
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-3.5 text-sm sm:gap-8 sm:text-[15px]">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="block py-2 underline-offset-8 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

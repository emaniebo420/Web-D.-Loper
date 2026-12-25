import { profile } from './data.jsx'
import Nav from './components/Nav.jsx'
import CodeRain from './components/CodeRain.jsx'
import RainToggle from './components/RainToggle.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <RainToggle />

      <main id="main">
        <Hero />
        <Work />
        <Skills />
        <Contact />
      </main>

      <footer className="relative isolate bg-pine text-onpine">
        <CodeRain />
        {/* The year is fixed at build time, so a later year must not count as a hydration error. */}
        <div className="wrap">
          <p className="border-t border-white/20 py-6 text-sm" suppressHydrationWarning>
            {`© ${new Date().getFullYear()} ${profile.name}`}
          </p>
        </div>
      </footer>
    </>
  )
}

import { contact, profile } from '../data.jsx'
import CodeRain from './CodeRain.jsx'

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-pine text-white">
      <CodeRain />
      <div className="wrap relative pb-16 pt-10 sm:pb-24 sm:pt-20">
        <h1 id="hero-title" className="display max-w-[17ch] text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.05]">
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-onpine">{profile.bio}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href={`mailto:${contact.email}`} className="button">
            Email me
          </a>
          <a href="#work" className="py-2 font-semibold underline decoration-2 underline-offset-8">
            See the work
          </a>
        </div>

        <p className="mt-10 text-sm text-onpine">{profile.status}.</p>
      </div>
    </section>
  )
}

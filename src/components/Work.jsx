import { projects } from '../data.jsx'
import CodeRain from './CodeRain.jsx'

const statusLabel = {
  live: 'Live',
  dev: 'In development',
}

const toAddress = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function Project({ name, url, status, desc, stack }) {
  const address = url ? toAddress(url) : null

  return (
    <li className="grid gap-x-10 gap-y-3 border-b border-rule py-8 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0">
        <h3 className="display break-words text-2xl">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-link underline decoration-1 underline-offset-4 hover:decoration-2">
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        {address && address !== name && <p className="mt-1 break-words text-sm text-muted">{address}</p>}
        <p className="mt-2 text-sm font-semibold">{statusLabel[status]}</p>
      </div>

      <div className="min-w-0">
        <p className="max-w-[62ch] leading-relaxed">{desc}</p>
        <p className="mt-3 text-sm text-muted">{stack.join(', ')}</p>
      </div>
    </li>
  )
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate">
      <CodeRain tone="light" />
      <div className="wrap py-16 sm:py-24">
        <h2 id="work-title" className="display section-title">
          Work
        </h2>
        <ul className="mt-8 border-t border-rule">
          {projects.map((project) => (
            <Project key={project.name} {...project} />
          ))}
        </ul>
      </div>
    </section>
  )
}

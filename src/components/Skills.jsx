import { certTrack, skills } from '../data.jsx'
import CodeRain from './CodeRain.jsx'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate bg-mist">
      <CodeRain tone="light" />
      <div className="wrap py-16 sm:py-24">
        <h2 id="skills-title" className="display section-title">
          Skills
        </h2>

        <div className="mt-8 grid gap-10 sm:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-lg font-semibold">{group}</h3>
              <ul className="mt-3 divide-y divide-rule border-y border-rule">
                {items.map((item) => (
                  <li key={item} className="py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-lg font-semibold">Certification path</h3>
        <dl className="mt-3 divide-y divide-rule border-y border-rule">
          {certTrack.map((item) => (
            <div key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
              <dt>{item.name}</dt>
              <dd className="text-muted">{item.state}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

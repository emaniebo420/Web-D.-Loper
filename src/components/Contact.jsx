import { contact } from '../data.jsx'
import CodeRain from './CodeRain.jsx'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate bg-pine text-white">
      <CodeRain />
      <div className="wrap py-16 sm:py-24">
        <h2 id="contact-title" className="display section-title">
          Contact
        </h2>
        <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-onpine">
          Send the purpose of the project, the deadline and a budget range. I will reply with a plan and a quote.
        </p>

        <a
          href={`mailto:${contact.email}`}
          className="display mt-8 inline-block max-w-full break-words py-1 text-[clamp(1.125rem,5vw,2.25rem)] underline decoration-2 underline-offset-8"
        >
          {contact.email}
        </a>

        <p className="mt-6">
          <a href={contact.github.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-onpine underline underline-offset-4">
            {contact.github.label}
          </a>
        </p>
      </div>
    </section>
  )
}

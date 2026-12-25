// All page content lives here. Edit this file to change the text on the site.

export const profile = {
  name: 'Eussef Maniebo',
  business: 'Web D. Loper',
  status: 'Open for freelance work',
  headline: 'Websites for businesses and creative professionals',
  bio: 'I am Eussef Maniebo, a web developer and a network and cybersecurity student. I work under the name Web D. Loper and maintain the websites I build after launch.',
}

// status: 'live' or 'dev'. url: null when there is nothing public to visit.
export const projects = [
  {
    name: 'ronmarinas.com',
    url: 'https://ronmarinas.com',
    status: 'live',
    desc: 'Portfolio website for painter Ron Mariñas. It has home, gallery, about and contact pages, an inquiry form and an Instagram message link.',
    stack: ['React', 'Vite', 'Tailwind', 'Vercel'],
  },
  {
    name: 'isabelmonserrat.com',
    url: 'https://isabelmonserrat.com',
    status: 'live',
    desc: 'Portfolio website for painter and sculptor Isabel Monserrat. It includes an exhibition archive, search engine optimization and image optimization.',
    stack: ['Next.js', 'Tailwind', 'Vercel'],
  },
  {
    name: 'PediChart',
    url: 'https://pedichart.vercel.app',
    status: 'live',
    desc: 'Patient records system for a pediatric clinic that works offline. It has a local sync queue, duplicate detection and CSV export.',
    stack: ['React', 'Supabase', 'PWA'],
  },
  {
    name: 'OutageRadar',
    url: 'https://outageradar-dashboard.vercel.app',
    status: 'live',
    desc: 'Status dashboard for third-party vendor services. It checks Cloudflare, GitHub, Slack, Stripe and Vercel every 5 minutes and lists services that are degraded or down.',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    name: 'TruSolar',
    url: 'https://emaniebo420.github.io/tru-solar/',
    status: 'dev',
    desc: 'Website for a solar installer, with a multi-step calculator that estimates system size and savings from household electricity use.',
    stack: ['HTML/CSS/JS', 'GitHub Pages'],
  },
  {
    name: 'Mushroom Snacks POS',
    url: null,
    status: 'dev',
    desc: 'Point-of-sale system for a king oyster mushroom snack business, intended for retail sale in Tagaytay.',
    stack: ['React', 'Inventory / Orders'],
  },
]

export const skills = {
  Development: [
    'React & Next.js',
    'Tailwind CSS',
    'Supabase (Postgres, Auth, Storage)',
    'Vercel deployment & CI',
    'Offline-first / PWA architecture',
  ],
  Security: [
    'Kali Linux lab environments',
    'Web app testing (SQLi, XSS, auth flaws)',
    'HackTheBox: Starting Point track',
    'Wireless network analysis',
    'Windows Server administration',
  ],
}

export const certTrack = [
  { name: 'HackTheBox: Starting Point', state: 'In progress' },
  { name: 'eJPT', state: 'Current target' },
  { name: 'OSCP', state: 'Goal: before 2028' },
]

export const contact = {
  email: 'eussef.maniebo@gmail.com',
  github: { label: 'github.com/emaniebo420', href: 'https://github.com/emaniebo420' },
}

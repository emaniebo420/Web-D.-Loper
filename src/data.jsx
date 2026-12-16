import React from 'react'

export const profile = {
  name: 'Eussef Maniebo',
  tabName: 'eussef-maniebo',
  role: 'Web D. Loper',
  location: 'Earth',
  status: 'Open for freelance work',
  track: 'eJPT → OSCP',
  headline: (
    <>Web developer and <span className="text-accent">security student</span>.</>
  ),
  bio: `I am a web developer. Through Web D. Loper I build websites for businesses and creative professionals and maintain them after launch.`,
}

export const projects = [
  {
    name: 'ronmarinas.com',
    url: 'https://ronmarinas.com',
    status: 'live',
    desc: 'Portfolio website for painter Ron Mariñas. It has home, gallery, about and contact pages, an inquiry form and an Instagram message link.',
    stack: ['React', 'Vite', 'Tailwind', 'Vercel'],
  },
  {
    name: 'OutageRadar',
    url: 'https://outageradar-dashboard.vercel.app',
    status: 'live',
    desc: 'Status dashboard for third-party vendor services. It checks Cloudflare, GitHub, Slack, Stripe and Vercel every 5 minutes and lists services that are degraded or down.',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    name: 'PediChart',
    url: 'https://pedichart.vercel.app',
    status: 'live',
    desc: 'Patient records system for a pediatric clinic that works offline. It has a local sync queue, duplicate detection and CSV export.',
    stack: ['React', 'Supabase', 'PWA'],
  },
  {
    name: 'isabelmonserrat.com',
    url: 'https://isabelmonserrat.com',
    status: 'live',
    desc: 'Portfolio website for painter and sculptor Isabel Monserrat. It includes an exhibition archive, search engine optimization and image optimization.',
    stack: ['Next.js', 'Tailwind', 'Vercel'],
  },
  {
    name: 'Mushroom Snacks POS',
    url: null,
    status: 'dev',
    desc: 'Point-of-sale system for a king oyster mushroom snack business, intended for retail sale in Tagaytay.',
    stack: ['React', 'Inventory / Orders'],
  },
  {
    name: 'TruSolar',
    url: 'https://emaniebo420.github.io/tru-solar/',
    status: 'dev',
    desc: 'Website for a solar installer, with a multi-step calculator that estimates system size and savings from household electricity use.',
    stack: ['HTML/CSS/JS', 'GitHub Pages'],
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
  { name: 'HackTheBox: Starting Point', state: 'in progress', done: true },
  { name: 'eJPT', state: 'current target', done: true },
  { name: 'OSCP', state: 'goal: before 2028', done: false },
]

export const contact = [
  { label: 'EMAIL', value: 'eussef.maniebo@gmail.com', href: 'mailto:eussef.maniebo@gmail.com' },
  { label: 'BUSINESS', value: 'Web D. Loper', href: null },
  { label: 'GITHUB', value: 'github.com/emaniebo420', href: 'https://github.com/emaniebo420' },
]

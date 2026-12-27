// Title and description for every page. The build writes these into each page's
// HTML (scripts/prerender.mjs) and App.jsx applies them on in-app navigation.
export const SITE_URL = 'https://accuarion.com'

export const PAGES = {
  '/': {
    title: 'Accuarion — Advancing the world, built right',
    description: 'Accuarion, Inc. builds financial software and AI infrastructure: ArcaERP, ArcaTrust, ArcaTax, ArcaCore, ArcaVouch and Tax Policy Lab.',
  },
  '/about': {
    title: 'About — Accuarion',
    description: 'Accuarion is a Utah company, established 2018, building financial software from experience in audit, FP&A and ERP implementations.',
  },
  '/products': {
    title: 'Products — Accuarion',
    description: 'ArcaERP, ArcaTrust, ArcaTax, ArcaCore, ArcaVouch and Tax Policy Lab: what each product does and where it stands.',
  },
  '/products/arcaerp': {
    title: 'ArcaERP — Accuarion',
    description: 'The ERP built for what comes after QuickBooks. Finance, supply chain, HR, CRM and compliance from $99 a month with unlimited users.',
  },
  '/products/arcatrust': {
    title: 'ArcaTrust — Accuarion',
    description: 'A household finance platform with envelope budgeting, Plaid-connected accounts and AI coaching. Pre-launch, with a waitlist.',
  },
  '/products/arcatax': {
    title: 'ArcaTax — Accuarion',
    description: 'Claude plugin for 2026 Form 1040, 1120-S and 1065 returns, with draft state income tax. Deterministic code on your computer does the math.',
  },
  '/products/arcacore': {
    title: 'ArcaCore — Accuarion',
    description: 'Power and compute built together: on-site advanced nuclear generation paired with a secure AI compute vault. Early development.',
  },
  '/contact': {
    title: 'Contact — Accuarion',
    description: 'Contact Accuarion, Inc. about ArcaERP, ArcaTrust, ArcaTax, ArcaCore, partnerships or licensing.',
  },
  '/privacy': {
    title: 'Privacy notice — Accuarion',
    description: 'How the accuarion.com website handles your information.',
  },
  '/terms': {
    title: 'Terms of use — Accuarion',
    description: 'The terms for using the accuarion.com website.',
  },
}

export const NOT_FOUND = {
  title: 'Page not found — Accuarion',
  description: 'That page does not exist on accuarion.com.',
}

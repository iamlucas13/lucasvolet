export type Theme = 'light' | 'dark'
export type Locale = 'en' | 'fr'

export type NavItem = {
  href: string
  label: string
}

export type StatItem = {
  value: string
  label: string
}

export type ServiceItem = {
  title: string
  text: string
}

export type AchievementItem = {
  value: string
  title: string
  text: string
}

export type ProjectDetailSection = {
  title: string
  text: string
  items: string[]
}

export type WorkItem = {
  slug: string
  title: string
  tag: string
  year: string
  description: string
  accent: string
  client: string
  sector: string
  duration: string
  challenge: string
  impact: string[]
  detailSections: ProjectDetailSection[]
}

export type ApproachStep = {
  label: string
  title: string
  text: string
}

export type SiteContent = {
  meta: {
    title: string
  }
  skipToContent: string
  header: {
    role: string
    navLabel: string
    languageLabel: string
    themeToggleLabel: string
    lightMode: string
    darkMode: string
  }
  nav: NavItem[]
  hero: {
    eyebrow: string
    title: string
    titleAccent: string
    description: string
    primaryCta: string
    secondaryCta: string
    photoLabel: string
    photoHint: string
  }
  stats: StatItem[]
  profile: {
    ariaLabel: string
    label: string
    availability: string
    specialtyTitle: string
    specialtyText: string
    audienceTitle: string
    audienceText: string
    outcomeTitle: string
    outcomeText: string
  }
  services: {
    eyebrow: string
    title: string
    description: string
    items: ServiceItem[]
  }
  achievements: {
    eyebrow: string
    title: string
    description: string
    items: AchievementItem[]
  }
  work: {
    eyebrow: string
    title: string
    description: string
    placeholderLabel: string
    viewProjectLabel: string
    items: WorkItem[]
  }
  projectPage: {
    backLabel: string
    challengeLabel: string
    impactLabel: string
    detailLabel: string
    clientLabel: string
    sectorLabel: string
    durationLabel: string
    notFoundTitle: string
    notFoundText: string
    notFoundCta: string
  }
  approach: {
    eyebrow: string
    title: string
    description: string
    steps: ApproachStep[]
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    email: string
    secondaryLabel: string
    secondaryHref: string
  }
  footer: string
}

import type { SiteContent } from '@/types/content'

export const en: SiteContent = {
  meta: {
    title: 'Lucas | Software engineering, data and transformation delivery',
  },
  skipToContent: 'Skip to content',
  header: {
    role: 'Software engineer and transformation consultant focused on development, architecture, data and project delivery.',
    navLabel: 'Primary navigation',
    languageLabel: 'Language switcher',
    themeToggleLabel: 'Toggle color theme',
    lightMode: 'Light',
    darkMode: 'Dark',
  },
  nav: [
    { href: '/#services', label: 'Services' },
    { href: '/#achievements', label: 'Achievements' },
    { href: '/#contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: 'Software engineer and technical lead for product, data and systems modernization initiatives.',
    title: 'Digital transitions',
    titleAccent: 'built to be governed, measured and adopted.',
    description:
      'I support nonprofits, public organizations and businesses on software development, platform engineering, project delivery and organizational reform. From assessment to production: architecture, governance, delivery and adoption.',
    primaryCta: 'View services',
    secondaryCta: 'Book a call',
    photoLabel: 'Your photo',
    photoHint: '',
  },
  stats: [
  ],
  profile: {
    ariaLabel: 'Consultant profile summary',
    label: 'Profile',
    availability: 'Open to new conversations',
    specialtyTitle: 'What I do',
    specialtyText:
      'Software development, application architecture, product framing, project management, data governance and delivery of business-critical tools. I work on both delivery strategy and hands-on technical execution.',
    audienceTitle: 'Who I work with',
    audienceText:
      'Nonprofits, foundations, public actors and businesses that need to modernize their systems without slowing operations.',
    outcomeTitle: 'Expected outcome',
    outcomeText:
      'A realistic path, clear decisions, controlled delivery and tools that teams actually use.',
  },
  services: {
    eyebrow: 'Services',
    title: 'Development, engineering and transformation delivery.',
    description:
      'Pragmatic support to move from intent to delivery across nonprofit, public and private environments.',
    items: [
      {
        title: 'Software development & architecture',
        text: 'Design and delivery of applications, APIs and integrations; architecture decisions; quality, security and evolution planning.',
      },
      {
        title: 'Project management & governance',
        text: 'Scoping, prioritization, risk management, multi-stakeholder steering, decision governance and operational tracking.',
      },
      {
        title: 'Data, process & adoption',
        text: 'Data modeling, quality controls, access governance, process simplification and enablement so change sticks.',
      },
    ],
  },
  achievements: {
    eyebrow: 'Outcomes',
    title: 'Useful, measurable and durable transformations.',
    description:
      'Core objective: improve delivery reliability, decision clarity and real-world product adoption.',
    items: [
      {
        value: 'Delivery',
        title: 'Projects back on track',
        text: 'Clear backlogs, explicit priorities and realistic milestones to ship without continuous slippage.',
      },
      {
        value: 'Engineering',
        title: 'Stronger technical foundations',
        text: 'Clearer architecture, better debt control and an explicit path for future evolution.',
      },
      {
        value: 'Adoption',
        title: 'Tools teams actually use',
        text: 'Pragmatic change support, useful documentation and effective handover to internal teams.',
      },
    ],
  },
  work: {
    eyebrow: 'Illustrative engagements',
    title: 'Three recent case studies.',
    description:
      'Representative missions combining strategy, data governance and hands-on delivery.',
    placeholderLabel: 'Detail page ready',
    viewProjectLabel: 'View details',
    items: [
      {
        slug: 'intranet-oremis',
        title: 'Collaborative intranet for OREMIS',
        tag: 'Internal product',
        year: '2026',
        description:
          'Design and delivery of a full intranet to centralize volunteer journeys, documents, procedures and day-to-day exchanges.',
        accent: 'from-amber-300 via-orange-500 to-rose-500',
        client: 'OREMIS',
        sector: 'Nonprofit support',
        duration: '8 months',
        challenge:
          'Fragmented tools, information loss and low volunteer adoption. Needed one secure, simple hub for people and content.',
        impact: [
          'Volunteer adoption above 80% within three months.',
          'Document search time reduced by 60% through improved navigation.',
          'Standardized onboarding flows with controlled permissions.',
        ],
        detailSections: [
          {
            title: 'Context',
            text: 'OREMIS coordinates dozens of volunteers across chapters. Information lived in drives, emails and tools with inconsistent access control.',
            items: [
              'Non-standard volunteer journeys',
              'Many informal channels',
              'Sensitive documents with unclear access',
            ],
          },
          {
            title: 'Intervention',
            text: 'Product framing, usage workshops, choice of components (auth, document management, internal messaging) and content governance.',
            items: [
              'Persona-based needs mapping (staff, volunteers, chapter leads)',
              'Simple architecture with SSO, roles and thematic spaces',
              'Staged rollout with measured adoption and support',
            ],
          },
          {
            title: 'Result',
            text: 'A clear, secure intranet that is actively used and ready for incremental evolution.',
            items: [
              'Single source of truth with controlled permissions',
              'Measurable, standardized volunteer journeys',
              'Foundation for future targeted workflows',
            ],
          },
        ],
      },
      {
        slug: 'ltpmg-animal-tracking',
        title: 'Animal tracking and veterinary journey for LTPMG (Overseas)',
        tag: 'Animal welfare',
        year: '2025',
        description:
          'Built a system to track animals, veterinary care and adoptions for an association operating across overseas territories.',
        accent: 'from-sky-300 via-cyan-400 to-teal-400',
        client: 'LTPMG',
        sector: 'Animal protection',
        duration: '6 months',
        challenge:
          'Trace each animal’s health history and movements between shelters and partners while keeping the tool simple for field volunteers.',
        impact: [
          'Single record per animal with full veterinary history and reminders.',
          'Fewer duplicate or erroneous entries through guided forms.',
          'Dashboards to steer care, stock and adoptions per territory.',
        ],
        detailSections: [
          {
            title: 'Context',
            text: 'LTPMG runs teams across several islands. Paper and spreadsheets made sanitary and logistical tracking fragile.',
            items: [
              'Data scattered across shelters',
              'Limited traceability of consultations',
              'Volunteers with varied digital comfort',
            ],
          },
          {
            title: 'Intervention',
            text: 'Designed a central registry, simplified mobile-first interfaces, and role/site-based access governance.',
            items: [
              'Workshops with vets and shelter leads',
              'Unified data model (animal, care, movements, adopters)',
              'Short training and quickstart guides for local teams',
            ],
          },
          {
            title: 'Result',
            text: 'Reliable, shareable sanitary tracking with operational alerts and consolidated views by territory.',
            items: [
              'Stronger traceability of care and moves',
              'Reduced sanitary risk via automated reminders',
              'Better reporting capability for partners and donors',
            ],
          },
        ],
      },
      {
        slug: 'data-governance-territories',
        title: 'Multi-level data platform for territorial and school actors',
        tag: 'Data & Governance',
        year: '2024',
        description:
          'Designed a management and reporting interface for large-scale datasets spanning regions, departments, cities and schools.',
        accent: 'from-fuchsia-300 via-violet-400 to-indigo-500',
        client: 'Network of public and nonprofit actors',
        sector: 'Territorial data',
        duration: '7 months',
        challenge:
          'Aggregate and control heterogeneous data at scale with quality, security and role-based views for each level.',
        impact: [
          'Data quality improved via validation rules and automated controls.',
          'Single portal with views by territory and institution.',
          'Stronger steering thanks to comparable indicators.',
        ],
        detailSections: [
          {
            title: 'Context',
            text: 'Data lived in disparate spreadsheets per territory, making aggregation and analysis slow and unreliable.',
            items: [
              'Multiple sources and schemas',
              'Unclear ownership of updates',
              'Hard to produce consistent reports',
            ],
          },
          {
            title: 'Intervention',
            text: 'Modeled the data, defined quality checks, and built input/reporting interfaces tailored to each decision level.',
            items: [
              'Documented multi-level data model',
              'Validation rules and controlled imports',
              'Synthesized views and exports for decision-makers',
            ],
          },
          {
            title: 'Result',
            text: 'A secure, audited data platform, adopted progressively thanks to simple interfaces and clear governance.',
            items: [
              'Shared, versioned data repository',
              'Reliable reports for regional and local steering',
              'Extensible foundation for new datasets',
            ],
          },
        ],
      },
    ],
  },
  projectPage: {
    backLabel: 'Back to projects',
    challengeLabel: 'Challenge',
    impactLabel: 'Impact',
    detailLabel: 'Project detail',
    clientLabel: 'Client',
    sectorLabel: 'Sector',
    durationLabel: 'Duration',
    notFoundTitle: 'Project not found',
    notFoundText: 'This project page does not exist yet or the slug needs to be updated.',
    notFoundCta: 'Return to work section',
  },
  approach: {
    eyebrow: 'Approach',
    title: 'Frame, deliver, stabilize.',
    description:
      'A straightforward execution method: explicit goals, visible tradeoffs, traceable decisions and tangible outcomes.',
    steps: [
      {
        label: '01',
        title: 'Assess the real context',
        text: 'Understand the current system, operational constraints, technical risks and existing blockers.',
      },
      {
        label: '02',
        title: 'Set a clear direction',
        text: 'Translate complexity into priorities, tradeoffs, ownership and an executable roadmap.',
      },
      {
        label: '03',
        title: 'Execute and transfer',
        text: 'Move delivery forward, align stakeholders and build long-term autonomy inside the team.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Need help with a software initiative, data challenge or transformation program?',
    description: 'I can contribute in discovery, delivery leadership or hands-on technical execution.',
    email: 'contact@lucasvolet.fr',
    secondaryLabel: 'GitHub',
    secondaryHref: 'https://github.com/iamlucas13',
  },
  footer: 'Lucas. Digital consulting. {year}.',
}

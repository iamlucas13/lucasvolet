import type { SiteContent } from '@/types/content'

export const fr: SiteContent = {
  meta: {
    title: 'Lucas | Ingénierie logicielle, data et pilotage de transformation',
  },
  skipToContent: 'Aller au contenu',
  header: {
    role: 'Ingénieur logiciel et consultant en transformation numérique : développement, architecture, data et pilotage de projets.',
    navLabel: 'Navigation principale',
    languageLabel: 'Choix de la langue',
    themeToggleLabel: 'Changer le thème de couleur',
    lightMode: 'Clair',
    darkMode: 'Sombre',
  },
  nav: [
    { href: '/#services', label: 'Services' },
    { href: '/#achievements', label: 'Accomplissements' },
    { href: '/#contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: 'Ingénieur logiciel et lead technique sur des sujets produits, data et modernisation des systèmes.',
    title: 'Des transformations numériques',
    titleAccent: 'conçues pour être pilotées, mesurées et adoptées.',
    description:
      'J’accompagne associations, acteurs publics et entreprises sur le développement logiciel, l’ingénierie de plateformes, la gestion de projet et les réformes organisationnelles. De l’audit à la mise en production : architecture, gouvernance, delivery et adoption.',
    primaryCta: 'Découvrir les services',
    secondaryCta: 'Planifier un échange',
    photoLabel: 'Ta photo',
    photoHint: '',
  },
  stats: [
  ],
  profile: {
    ariaLabel: 'Résumé du profil consultant',
    label: 'Profil',
    availability: 'Disponible pour échanger',
    specialtyTitle: 'Ce que je fais',
    specialtyText:
      'Développement logiciel, architecture applicative, cadrage produit, gestion de projet, gouvernance data et mise en production d’outils métiers. J’interviens autant sur la stratégie de delivery que sur l’exécution technique.',
    audienceTitle: 'Avec qui je travaille',
    audienceText:
      'Associations, fondations, acteurs publics et entreprises qui doivent moderniser leurs outils sans ralentir l’activité opérationnelle.',
    outcomeTitle: 'Résultat attendu',
    outcomeText:
      'Une trajectoire réaliste, des décisions claires, un delivery maîtrisé et des solutions réellement utilisées par les équipes.',
  },
  services: {
    eyebrow: 'Services',
    title: 'Développement, ingénierie et pilotage de transformation.',
    description:
      'Interventions pragmatiques pour passer de l’intention à la livraison, dans des contextes associatifs, publics ou privés.',
    items: [
      {
        title: 'Développement logiciel & architecture',
        text: 'Conception d’applications, d’API et d’intégrations ; choix d’architecture ; qualité, sécurité et plan d’évolution du système.',
      },
      {
        title: 'Gestion de projet & gouvernance',
        text: 'Cadrage, priorisation, gestion des risques, pilotage multi-acteurs, gouvernance décisionnelle et suivi opérationnel.',
      },
      {
        title: 'Data, processus & adoption',
        text: 'Modèle de données, qualité, droits d’accès, simplification des processus et accompagnement des équipes pour ancrer les changements.',
      },
    ],
  },
  achievements: {
    eyebrow: 'Résultats',
    title: 'Des transformations utiles, mesurables et durables.',
    description:
      'Objectif constant : fiabiliser le delivery, clarifier les décisions et améliorer l’usage réel des outils.',
    items: [
      {
        value: 'Delivery',
        title: 'Projets remis sur les rails',
        text: 'Backlogs clarifiés, priorités arbitrées et jalons réalistes pour livrer sans dérive continue.',
      },
      {
        value: 'Ingénierie',
        title: 'Socles techniques robustes',
        text: 'Architecture plus lisible, dette mieux maîtrisée et trajectoire d’évolution explicite.',
      },
      {
        value: 'Adoption',
        title: 'Outils réellement utilisés',
        text: 'Conduite du changement pragmatique, documentation utile et transferts de compétences vers les équipes.',
      },
    ],
  },
  work: {
    eyebrow: 'Missions illustratives',
    title: 'Trois études de cas récentes.',
    description:
      'Sélection de missions représentatives mêlant stratégie, gouvernance de données et mise en œuvre opérationnelle.',
    placeholderLabel: 'Page détail complète',
    viewProjectLabel: 'Voir le détail',
    items: [
      {
        slug: 'intranet-oremis',
        title: 'Intranet collaboratif pour l’association OREMIS',
        tag: 'Produit interne',
        year: '2026',
        description:
          'Conception et pilotage d’un intranet complet pour centraliser les parcours bénévoles, documents, procédures et échanges terrain.',
        accent: 'from-amber-300 via-orange-500 to-rose-500',
        client: 'OREMIS',
        sector: 'Association d’accompagnement',
        duration: '8 mois',
        challenge:
          'Multiplication d’outils dispersés, perte d’information et adoption faible des bénévoles. Besoin d’un espace unique, sécurisé et simple à utiliser.',
        impact: [
          'Taux d’adoption des bénévoles porté au-delà de 80 % en trois mois.',
          'Réduction du temps de recherche documentaire de 60 % grâce à une navigation repensée.',
          'Processus d’onboarding uniformisé avec des parcours guidés et des droits maîtrisés.',
        ],
        detailSections: [
          {
            title: 'Contexte',
            text: 'OREMIS coordonne des dizaines de bénévoles sur plusieurs antennes. Les informations étaient éclatées entre drive, mails et outils métiers, rendant la transmission et le contrôle des accès difficiles.',
            items: [
              'Parcours bénévole non uniformisés',
              'Multiplication des canaux informels',
              'Problèmes d’accès et de droits sur les documents sensibles',
            ],
          },
          {
            title: 'Intervention',
            text: 'Cadrage produit, ateliers d’usage, choix des briques (authentification, GED, messagerie interne) et gouvernance des contenus.',
            items: [
              'Cartographie des besoins par persona (salariés, bénévoles, responsables d’antenne)',
              'Design d’une architecture simple (SSO, rôles, espaces thématiques)',
              'Déploiement progressif avec mesure d’adoption et support',
            ],
          },
          {
            title: 'Résultat',
            text: 'Un intranet clair, sécurisé et réellement utilisé, qui sert de socle pour les futures évolutions métier.',
            items: [
              'Référentiel documentaire unique avec droits maîtrisés',
              'Parcours bénévoles normalisés et mesurables',
              'Base prête pour ajouter des workflows métiers ciblés',
            ],
          },
        ],
      },
      {
        slug: 'ltpmg-animal-tracking',
        title: 'Suivi des animaux et parcours vétérinaire pour LTPMG (Outre-mer)',
        tag: 'Protection animale',
        year: '2025',
        description:
          'Mise en place d’un système de suivi des animaux, des soins vétérinaires et des adoptions pour une association intervenant dans les territoires d’outre-mer.',
        accent: 'from-sky-300 via-cyan-400 to-teal-400',
        client: 'LTPMG',
        sector: 'Protection animale',
        duration: '6 mois',
        challenge:
          'Tracer l’historique sanitaire de chaque animal, suivre les déplacements entre refuges et partenaires, tout en gardant un outil simple pour les bénévoles sur le terrain.',
        impact: [
          'Dossier unique par animal avec historique vétérinaire complet et alertes de rappel.',
          'Réduction des doublons et erreurs de saisie grâce à des formulaires guidés.',
          'Tableaux de bord pour piloter soins, stocks et adoptions par territoire.',
        ],
        detailSections: [
          {
            title: 'Contexte',
            text: 'LTPMG coordonne des équipes réparties sur plusieurs îles. Les suivis papier et tableurs rendaient le pilotage sanitaire et logistique fragile.',
            items: [
              'Données dispersées entre refuges',
              'Peu de traçabilité des consultations',
              'Bénévoles avec des niveaux numériques variés',
            ],
          },
          {
            title: 'Intervention',
            text: 'Conception d’un référentiel central, interfaces mobiles simplifiées et gouvernance des accès par rôle et par site.',
            items: [
              'Ateliers avec vétérinaires et responsables de refuge',
              'Schéma de données unifié (animal, soins, mouvements, adoptants)',
              'Formation courte et guides d’usage pour les équipes locales',
            ],
          },
          {
            title: 'Résultat',
            text: 'Un suivi sanitaire fiable et partageable, avec des alertes opérationnelles et une vision consolidée par territoire.',
            items: [
              'Traçabilité renforcée des soins et déplacements',
              'Réduction des risques sanitaires grâce aux rappels automatisés',
              'Meilleure capacité de reporting pour partenaires et donateurs',
            ],
          },
        ],
      },
      {
        slug: 'data-gouvernance-territoires',
        title: 'Plateforme data multi-niveaux pour acteurs territoriaux et scolaires',
        tag: 'Data & Gouvernance',
        year: '2024',
        description:
          'Conception d’une interface de gestion et de reporting pour des données volumétriques couvrant régions, départements, villes et établissements scolaires.',
        accent: 'from-fuchsia-300 via-violet-400 to-indigo-500',
        client: 'Réseau d’acteurs publics et associatifs',
        sector: 'Données territoriales',
        duration: '7 mois',
        challenge:
          'Agrégation et contrôle de données hétérogènes à grande échelle, avec des exigences de qualité, de sécurité et de restitution adaptées à chaque échelon.',
        impact: [
          'Qualité de données améliorée via règles de validation et contrôles automatisés.',
          'Portail unique avec vues par territoire et par établissement.',
          'Capacité de pilotage renforcée grâce à des indicateurs comparables.',
        ],
        detailSections: [
          {
            title: 'Contexte',
            text: 'Les données étaient gérées dans des tableurs différents selon les territoires, rendant les agrégations et analyses lentes et peu fiables.',
            items: [
              'Sources multiples et schémas hétérogènes',
              'Manque de gouvernance claire sur les mises à jour',
              'Difficulté à produire des rapports cohérents',
            ],
          },
          {
            title: 'Intervention',
            text: 'Modélisation des données, définition des contrôles qualité, création d’interfaces de saisie et de reporting adaptées aux différents niveaux décisionnels.',
            items: [
              'Schéma de données multi-niveaux documenté',
              'Règles de validation et processus d’import contrôlé',
              'Vues synthétiques et exports pour les décideurs',
            ],
          },
          {
            title: 'Résultat',
            text: 'Une plateforme data sécurisée, auditée et adaptée aux besoins de chaque échelon, avec une adoption progressive grâce à la simplicité des interfaces.',
            items: [
              'Référentiel partagé et versionné',
              'Rapports fiables pour pilotage régional et local',
              'Capacité d’extension à de nouveaux jeux de données',
            ],
          },
        ],
      },
    ],
  },
  projectPage: {
    backLabel: 'Retour aux projets',
    challengeLabel: 'Enjeu',
    impactLabel: 'Impact',
    detailLabel: 'Détail projet',
    clientLabel: 'Client',
    sectorLabel: 'Secteur',
    durationLabel: 'Durée',
    notFoundTitle: 'Projet introuvable',
    notFoundText: 'Cette page projet n’existe pas encore ou le slug doit être mis à jour.',
    notFoundCta: 'Retourner aux références',
  },
  approach: {
    eyebrow: 'Approche',
    title: 'Cadrer, livrer, stabiliser.',
    description:
      'Une méthode simple, orientée exécution : objectifs explicites, arbitrages assumés, décisions traçables et résultats visibles.',
    steps: [
      {
        label: '01',
        title: 'Analyser le contexte réel',
        text: 'Comprendre l’existant, les contraintes opérationnelles, les risques techniques et les points de blocage.',
      },
      {
        label: '02',
        title: 'Structurer une trajectoire claire',
        text: 'Traduire la complexité en priorités, arbitrages, responsabilités et feuille de route exécutable.',
      },
      {
        label: '03',
        title: 'Exécuter et transférer',
        text: 'Faire avancer la livraison, aligner les parties prenantes et sécuriser l’autonomie des équipes sur la durée.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Un projet logiciel, un sujet data ou une transformation à piloter ?',
    description: 'Je peux intervenir en cadrage, en renfort de pilotage ou en exécution technique.',
    email: 'contact@lucasvolet.fr',
    secondaryLabel: 'GitHub',
    secondaryHref: 'https://github.com/iamlucas13',
  },
  footer: 'Lucas. Conseil numérique. {year}.',
}

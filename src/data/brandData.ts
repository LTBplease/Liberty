export type Language = 'fr' | 'en';

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  categoryNote: string;
  summary: string;
  focusPoints: string[];
}

export interface CarProfile {
  id: string;
  name: string;
  model: string;
  generation: string;
  character: string;
  image: string;
  imageAlt: string;
  specs: Array<{ label: string; value: string }>;
  narrative: string;
}

export type ProjectCategoryId = 'all' | 'cockpit' | 'touring' | 'preservation';

export interface ProjectStudy {
  id: string;
  title: string;
  categoryId: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: string;
  location: string;
  year: string;
  image: string;
  imageAlt: string;
  caption: string;
  editorialNote: string;
  featured?: boolean;
}

export interface LegalDocument {
  id: 'legal-notice' | 'privacy-policy';
  title: string;
  updated: string;
  paragraphs: string[];
}

export interface LocalizedContent {
  meta: {
    title: string;
  };
  brand: {
    name: string;
    established: string;
    mainSloganQuoted: string;
    secondarySloganQuoted: string;
    secondarySlogan: string;
    locationPlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  nav: {
    links: Array<{ label: string; href: string }>;
    inquireLabel: string;
    toggleButtonLabel: string;
    toggleAriaLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    ariaLabel: string;
    imageAlt: string;
    ctaLabel: string;
    scrollLabel: string;
    scrollAriaLabel: string;
  };
  story: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    ethosCaption: string;
    imageAlt: string;
    figureCaptionLeft: string;
    figureCaptionRight: string;
  };
  expertise: {
    kicker: string;
    heading: string;
    disclaimer: string;
    items: ExpertiseItem[];
  };
  cars: {
    kicker: string;
    heading: string;
    intro: string;
    inspectButton: string;
    inspectAriaPrefix: string;
    items: CarProfile[];
  };
  projects: {
    kicker: string;
    heading: string;
    intro: string;
    filterAriaLabel: string;
    categories: Array<{ id: ProjectCategoryId; label: string }>;
    viewStudyButton: string;
    openFullViewPrefix: string;
    studies: ProjectStudy[];
  };
  partners: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    cardKicker: string;
    cardStatus: string;
    partnerName: string;
    partnerDescription: string;
    cardFooterLeft: string;
    cardFooterRight: string;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    locationLabel: string;
    emailLabel: string;
    phoneLabel: string;
    instagramLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectOptions: string[];
      messageLabel: string;
      messagePlaceholder: string;
      originNote: string;
      submitButton: string;
      confirmationTitle: string;
      confirmationBodyPrefix: string;
      confirmationBodyMiddle: string;
      confirmationBodySuffix: string;
      replyAddressLabel: string;
      quoteOpen: string;
      quoteClose: string;
      resetButton: string;
    };
  };
  footer: {
    navigationHeading: string;
    links: Array<{ label: string; href: string }>;
    legalHeading: string;
    legalNoticeLabel: string;
    privacyPolicyLabel: string;
    copyright: string;
  };
  modals: {
    closeLightboxLabel: string;
    closeButtonLabel: string;
    legalDocs: Record<LegalDocument['id'], LegalDocument>;
  };
}

export const HERO_IMAGE = '/src/assets/images/hero_mx5_heritage_1796744507185.jpg';
export const STORY_IMAGE = '/src/assets/images/story_workshop_craft_1796744507595.jpg';

const CAR_DESTINY_IMAGE = '/src/assets/images/car_destiny_nb_1796744507771.jpg';
const CAR_LIBERTY_IMAGE = '/src/assets/images/car_liberty_na_1796744508603.jpg';
const PROJECT_COCKPIT_IMAGE = '/src/assets/images/project_detail_craft_1796744508559.jpg';
const PROJECT_TOURING_IMAGE = '/src/assets/images/project_touring_road_1796744509656.jpg';

export const CONTENT_BY_LANG: Record<Language, LocalizedContent> = {
  fr: {
    meta: {
      title: "DESTINY CLASSIC — Préserver le passé. Conduire l'avenir.",
    },
    brand: {
      name: 'DESTINY CLASSIC',
      established: 'FONDÉ EN 2026 — BELGIQUE',
      mainSloganQuoted: "« Préserver le passé. Conduire l'avenir. »",
      secondarySloganQuoted: '« Passion. Précision. Préservation. »',
      secondarySlogan: 'Passion. Précision. Préservation.',
      locationPlaceholder: 'Belgique · Atelier Privé (Adresse indicative)',
      emailPlaceholder: 'contact@destinyclassic.be',
      phonePlaceholder: '+32 (0) 00 00 00 00',
      instagramHandle: '@destinyclassic.be',
      instagramUrl: 'https://www.instagram.com/',
    },
    nav: {
      links: [
        { label: 'Histoire', href: '#story' },
        { label: 'Savoir-faire', href: '#expertise' },
        { label: 'Nos Voitures', href: '#cars' },
        { label: 'Projets', href: '#projects' },
        { label: 'Partenaires', href: '#partners' },
      ],
      inquireLabel: 'Contact',
      toggleButtonLabel: 'EN',
      toggleAriaLabel: 'Traduire le site en anglais',
      openMenuLabel: 'Ouvrir le menu de navigation',
      closeMenuLabel: 'Fermer le menu de navigation',
    },
    hero: {
      ariaLabel: 'Accueil Destiny Classic',
      imageAlt:
        'Roadster classique Mazda MX-5 British Racing Green stationné sur une route de campagne belge bordée de murets de pierre à l’aube',
      ctaLabel: 'DÉCOUVRIR NOTRE UNIVERS',
      scrollLabel: 'Défiler',
      scrollAriaLabel: "Défiler vers L'Histoire derrière Destiny",
    },
    story: {
      kicker: '01 · Héritage & Origine',
      heading: "L'Histoire derrière Destiny",
      paragraphs: [
        'Fondée en Belgique en 2026, Destiny Classic est née d’une conviction discrète : les expériences de conduite les plus pures méritent d’être préservées, entretenues avec soin et transmises vers demain.',
        'Notre esthétique puise profondément dans l’âge d’or de l’automobile britannique — où les carrosseries vert anglais, les ateliers en bois chaleureux et les escapades champêtres incarnaient la grâce mécanique. Pourtant, au cœur personnel de Destiny Classic demeure une dévotion fidèle à la Mazda MX-5 : une biplace légère et sincère qui a perpétué l’âme du roadster britannique classique.',
        'Ce qui a commencé par un lien personnel avec deux roadsters — Destiny et Liberty — s’est affirmé comme une identité automobile indépendante dédiée au savoir-faire, à la retenue visuelle et à la culture authentique des passionnés.',
      ],
      ethosCaption: 'Philosophie Fondatrice · Belgique',
      imageAlt:
        'Atelier automobile patrimonial baigné de lumière naturelle, avec établi en bois huilé, manomètres anciens et outils à main',
      figureCaptionLeft: "Étude d'Atelier · Outils Traditionnels & Cadrans",
      figureCaptionRight: 'Visuel d’Archive',
    },
    expertise: {
      kicker: '02 · Disciplines Envisagées',
      heading: 'Notre Savoir-Faire',
      disclaimer:
        'Destiny Classic façonne actuellement la direction de son atelier. Les cinq catégories ci-dessous présentent des activités automobiles potentielles à l’étude — exposées comme des axes futurs plutôt que comme des services commerciaux actifs.',
      items: [
        {
          id: 'automotive-maintenance',
          index: '01',
          title: 'Entretien Automobile',
          categoryNote: 'Discipline proposée',
          summary:
            'Soins saisonniers méthodiques, suivi des fluides et inspections préventives conçus pour des roadsters classiques légers maintenus en état de rouler.',
          focusPoints: [
            'Contrôles mécaniques périodiques',
            'Préservation des fluides et joints d’origine',
            'Inspection des soubassements et étanchéités',
          ],
        },
        {
          id: 'mechanical-services',
          index: '02',
          title: 'Services Mécaniques',
          categoryNote: 'Discipline proposée',
          summary:
            'Attention rigoureuse portée à la transmission, aux suspensions et au freinage afin de préserver la précision analogique de la direction et l’équilibre routier.',
          focusPoints: [
            'Géométrie du châssis et remise à neuf des suspensions',
            'Mise au point moteur et fiabilité du refroidissement',
            'Recherche de composants conformes à l’époque',
          ],
        },
        {
          id: 'restoration-projects',
          index: '03',
          title: 'Projets de Restauration',
          categoryNote: 'Discipline proposée',
          summary:
            'Remise en valeur patiente et documentée de la carrosserie, des chromes et de l’habitacle — en honorant les proportions d’usine sans effacer le caractère.',
          focusPoints: [
            'Soin respectueux de la carrosserie et des peintures',
            'Détail des cuirs classiques et boiseries',
            'Réfection de la quincaillerie et de la visserie',
          ],
        },
        {
          id: 'vehicle-preparation',
          index: '04',
          title: 'Préparation de Véhicules',
          categoryNote: 'Discipline proposée',
          summary:
            'Préparation attentive avant les rallyes touristiques, les sorties de week-end en Ardenne ou les présentations concours, alliant prestance et fiabilité mécanique.',
          focusPoints: [
            'Vérifications de fiabilité avant grand tourisme',
            'Présentation intérieure et extérieure',
            'Préparation au stockage saisonnier',
          ],
        },
        {
          id: 'automotive-consulting',
          index: '05',
          title: 'Conseil Automobile',
          categoryNote: 'Discipline proposée',
          summary:
            'Accompagnement indépendant entre passionnés explorant les roadsters de première et deuxième générations, leur authenticité et leurs priorités de préservation.',
          focusPoints: [
            'Conseil visuel préalable à l’acquisition',
            'Planification entre préservation et restauration',
            'Accompagnement de collections de passionnés',
          ],
        },
      ],
    },
    cars: {
      kicker: '03 · Collection Personnelle',
      heading: 'Nos Voitures',
      intro:
        'Deux Mazda MX-5 personnelles forment le socle vivant de Destiny Classic — chacune incarnant un chapitre singulier du grand tourisme analogique léger.',
      inspectButton: 'Voir la planche',
      inspectAriaPrefix: 'Inspecter la photographie de',
      items: [
        {
          id: 'destiny-nb',
          name: 'DESTINY',
          model: 'Mazda MX-5 NB',
          generation: 'Roadster Deuxième Génération',
          character: 'British Racing Green · Sellerie Tan',
          image: CAR_DESTINY_IMAGE,
          imageAlt:
            'DESTINY — Mazda MX-5 NB British Racing Green stationnée dans la cour pavée d’un domaine belge à l’heure dorée',
          specs: [
            { label: 'Modèle', value: 'Mazda MX-5 (NB)' },
            { label: 'Teinte', value: 'British Racing Green' },
            { label: 'Esprit', value: 'Élégance Grand Tourisme' },
            { label: 'Rôle', value: 'Voiture Fondatrice' },
          ],
          narrative:
            'L’éponyme de Destiny Classic. Habillée d’un profond British Racing Green sur une sellerie tan chaleureuse, Destiny incarne la sophistication discrète des roadsters britanniques classiques interprétée avec la pureté mécanique japonaise. Conçue pour les départs paisibles à l’aube sur les pavés et vallées belges.',
        },
        {
          id: 'liberty-na',
          name: 'LIBERTY',
          model: 'Mazda MX-5 NA',
          generation: 'Roadster Première Génération',
          character: 'Blanc Ivoire · Phares Escamotables',
          image: CAR_LIBERTY_IMAGE,
          imageAlt:
            'LIBERTY — Mazda MX-5 NA Blanc Ivoire à phares escamotables stationnée au bord d’une route forestière sinueuse en Ardenne',
          specs: [
            { label: 'Modèle', value: 'Mazda MX-5 (NA)' },
            { label: 'Teinte', value: 'Blanc Ivoire' },
            { label: 'Esprit', value: 'Pureté Analogique' },
            { label: 'Rôle', value: 'Voiture de Collection Personnelle' },
          ],
          narrative:
            'Avec ses phares escamotables emblématiques et son équilibre poids plume, Liberty célèbre l’origine authentique du renouveau du roadster moderne. Minimaliste, tactile et profondément sincère sur l’asphalte sinueux des forêts, elle ancre l’engagement de la marque envers la conduite analogique pure.',
        },
      ],
    },
    projects: {
      kicker: '04 · Monographie Visuelle',
      heading: 'Nos Projets',
      intro:
        'Études photographiques choisies documentant les proportions des roadsters classiques, les habitacles tactiles et les routes de campagne belges.',
      filterAriaLabel: 'Filtrer les études du portfolio',
      categories: [
        { id: 'all', label: 'Tous' },
        { id: 'cockpit', label: 'Habitacle & Sellerie' },
        { id: 'touring', label: 'Route & Grand Tourisme' },
        { id: 'preservation', label: 'Préservation' },
      ],
      viewStudyButton: "Voir l'étude",
      openFullViewPrefix: 'Ouvrir en grand format :',
      studies: [
        {
          id: 'study-cockpit-craft',
          title: 'Étude d’Habitacle & Volant Bois',
          categoryId: 'cockpit',
          categoryLabel: 'Habitacle & Sellerie',
          location: 'Belgique',
          year: '2026',
          image: PROJECT_COCKPIT_IMAGE,
          imageAlt:
            'Gros plan éditorial sur un volant bois poli, des compteurs analogiques chromés et une sellerie en cuir cognac surpiqué',
          caption:
            'Jante en bois chaleureux, cadrans analogiques et cuir surpiqué — le cœur sensoriel de tout roadster classique.',
          editorialNote:
            'Une étude visuelle de clarté ergonomique et de matériaux tactiles inspirée des grand tourisme britanniques du milieu du siècle. Chaque point de contact — volant, pommeau, cerclage de compteur — invite à une connexion apaisée entre conducteur et machine.',
          featured: true,
        },
        {
          id: 'study-ardennes-mist',
          title: 'Traversée à l’Aube — Chemin d’Ardenne',
          categoryId: 'touring',
          categoryLabel: 'Route & Grand Tourisme',
          location: 'Wallonie, Belgique',
          year: '2026',
          image: HERO_IMAGE,
          imageAlt:
            'Mazda MX-5 NA British Racing Green stationnée au lever du jour le long d’une route champêtre bordée de murets de pierre sèche',
          caption:
            'Brume matinale entre murets de pierre sèche, là où l’équilibre de la légèreté compte davantage que la puissance brute.',
          editorialNote:
            'Photographiée aux premières lueurs sur les petites routes de campagne belges. La silhouette d’une petite biplace ouverte entourée de pierre moussue et de chênes capture l’essence paisible de Destiny Classic.',
        },
        {
          id: 'study-atelier-bench',
          title: 'L’Établi Silencieux — Esprit de Préservation',
          categoryId: 'preservation',
          categoryLabel: 'Préservation',
          location: 'Belgique',
          year: '2026',
          image: STORY_IMAGE,
          imageAlt:
            'Établi d’atelier historique en bois garni de manomètres mécaniques d’époque, clés et outils à main sous la lumière naturelle',
          caption:
            'La patience mesurée en manomètres de laiton, bois huilé et attention mécanique sans précipitation.',
          editorialNote:
            'La véritable préservation commence avant même qu’une clé ne tourne. Notre langage visuel rend hommage aux ateliers européens traditionnels où la propreté, la lumière du jour et le respect de l’ingénierie d’origine donnent le rythme.',
        },
        {
          id: 'study-autumn-touring',
          title: 'Ruban d’Automne — Héritage Léger',
          categoryId: 'touring',
          categoryLabel: 'Route & Grand Tourisme',
          location: 'Campagne Européenne',
          year: '2026',
          image: PROJECT_TOURING_IMAGE,
          imageAlt:
            'Roadster deux places vert foncé négociant une courbe forestière automnale dans la brume matinale',
          caption:
            'Inspirée des campagnes sportives britanniques historiques — grand air, asphalte humide et lignes intemporelles.',
          editorialNote:
            'Puisant directement dans l’âge d’or photographique d’Aston Martin et de Jaguar, ce cadre honore la lignée ininterrompue reliant les roadsters britanniques du milieu du siècle à la Mazda MX-5.',
        },
      ],
    },
    partners: {
      kicker: '05 · Communauté & Dialogue',
      heading: 'Nos Partenaires',
      paragraphs: [
        'La préservation de la culture automobile classique s’épanouit grâce au partage de connaissances et au respect mutuel entre communautés de roadsters dédiées. Destiny Classic maintient un espace ouvert et sélectif pour de futures collaborations en Belgique et en Europe.',
        'Aucun partenariat commercial officiel n’est annoncé pour le moment ; l’espace ci-contre est soigneusement préparé pour de prochains échanges communautaires.',
      ],
      cardKicker: 'Espace de Collaboration Préparé',
      cardStatus: 'Statut · Réservé',
      partnerName: 'Miata Planet',
      partnerDescription:
        'Espace de présentation dédié réservé à d’éventuels échanges futurs avec Miata Planet autour de l’héritage Mazda MX-5, de la culture du grand tourisme et des récits de passionnés. Toute collaboration reste soumise à confirmation et autorisation officielles.',
      cardFooterLeft: 'Espace Communauté Passionnée',
      cardFooterRight: 'En attente d’autorisation',
    },
    contact: {
      kicker: '06 · Correspondance',
      heading: 'Prendre Contact',
      intro:
        'Que vous souhaitiez partager une histoire autour d’une MX-5 classique, explorer une conversation éditoriale ou présenter votre passion pour la préservation automobile, nous accueillons chaque message avec attention.',
      locationLabel: 'Localisation',
      emailLabel: 'Courriel (Indicatif)',
      phoneLabel: 'Téléphone (Indicatif)',
      instagramLabel: 'Journal Instagram',
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Henri Van Der Berg',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'nom@exemple.be',
        subjectLabel: 'Objet',
        subjectOptions: [
          'Correspondance Générale',
          'Héritage Mazda MX-5',
          'Collaboration Envisagée',
          'Éditorial & Presse',
        ],
        messageLabel: 'Message',
        messagePlaceholder: "Partagez vos pensées, votre question ou l'histoire de votre roadster...",
        originNote: 'Belgique · Fondé en 2026',
        submitButton: 'Envoyer le message',
        confirmationTitle: 'Correspondance Préparée',
        confirmationBodyPrefix: 'Merci,',
        confirmationBodyMiddle: 'Votre note concernant',
        confirmationBodySuffix: 'a bien été enregistrée dans cette session d’aperçu.',
        replyAddressLabel: 'Adresse de réponse',
        quoteOpen: '« ',
        quoteClose: ' »',
        resetButton: 'Envoyer un autre message',
      },
    },
    footer: {
      navigationHeading: 'Navigation',
      links: [
        { label: 'Histoire', href: '#story' },
        { label: 'Savoir-faire', href: '#expertise' },
        { label: 'Nos Voitures', href: '#cars' },
        { label: 'Projets', href: '#projects' },
        { label: 'Partenaires', href: '#partners' },
        { label: 'Contact', href: '#contact' },
      ],
      legalHeading: 'Mentions & Confidentialité',
      legalNoticeLabel: 'Mentions Légales',
      privacyPolicyLabel: 'Politique de Confidentialité',
      copyright: '© 2026 Destiny Classic · Belgique. Tous droits réservés.',
    },
    modals: {
      closeLightboxLabel: 'Fermer la visionneuse',
      closeButtonLabel: 'Fermer',
      legalDocs: {
        'legal-notice': {
          id: 'legal-notice',
          title: 'Mentions Légales',
          updated: 'Édition 2026 · Belgique',
          paragraphs: [
            'Destiny Classic est une identité automobile indépendante fondée en Belgique en 2026. Ce site présente la vision personnelle, la direction éditoriale et les roadsters patrimoniaux associés au nom Destiny Classic.',
            'L’ensemble des activités automobiles proposées sur ce site — entretien, services mécaniques, projets de restauration, préparation de véhicules et conseil — représente des disciplines futures potentielles et des concepts éditoriaux plutôt que des offres commerciales confirmées.',
            'Les références à des plateformes ou communautés tierces, y compris l’espace de collaboration dédié réservé à Miata Planet, ne constituent ni un partenariat confirmé, ni un aval, ni un accord commercial contraignant sauf annonce officielle.',
            'Les coordonnées affichées sur ce site servent d’informations indicatives structurées dans l’attente du lancement public complet.',
          ],
        },
        'privacy-policy': {
          id: 'privacy-policy',
          title: 'Politique de Confidentialité',
          updated: 'Édition 2026 · Belgique',
          paragraphs: [
            'Destiny Classic respecte la vie privée de chaque visiteur et passionné d’automobile. Les informations soumises via le formulaire de contact sur ce site d’aperçu sont traitées uniquement au sein de votre session actuelle afin d’illustrer l’acheminement des demandes.',
            'Aucune donnée personnelle n’est vendue, partagée avec des annonceurs tiers ni conservée dans des profils de suivi externes. Si des activités commerciales formelles venaient à débuter, une notice complète conforme au RGPD selon les droits belge et européen serait publiée ici.',
            'Pour toute question concernant les communications de la marque ou la confidentialité, veuillez utiliser le canal de contact prévu sur cette page.',
          ],
        },
      },
    },
  },
  en: {
    meta: {
      title: 'DESTINY CLASSIC — Preserving the past. Driving the future.',
    },
    brand: {
      name: 'DESTINY CLASSIC',
      established: 'EST. 2026 — BELGIUM',
      mainSloganQuoted: '“Preserving the past. Driving the future.”',
      secondarySloganQuoted: '“Passion. Precision. Preservation.”',
      secondarySlogan: 'Passion. Precision. Preservation.',
      locationPlaceholder: 'Belgium · Private Atelier (Address Placeholder)',
      emailPlaceholder: 'contact@destinyclassic.be',
      phonePlaceholder: '+32 (0) 00 00 00 00',
      instagramHandle: '@destinyclassic.be',
      instagramUrl: 'https://www.instagram.com/',
    },
    nav: {
      links: [
        { label: 'Story', href: '#story' },
        { label: 'Expertise', href: '#expertise' },
        { label: 'Our Cars', href: '#cars' },
        { label: 'Projects', href: '#projects' },
        { label: 'Partners', href: '#partners' },
      ],
      inquireLabel: 'Inquire',
      toggleButtonLabel: 'FR',
      toggleAriaLabel: 'Switch website to French',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    hero: {
      ariaLabel: 'Destiny Classic Hero',
      imageAlt:
        'British Racing Green classic Mazda MX-5 roadster resting on a misty stone-walled Belgian countryside lane at dawn',
      ctaLabel: 'DISCOVER OUR WORLD',
      scrollLabel: 'Scroll',
      scrollAriaLabel: 'Scroll to The Story Behind Destiny',
    },
    story: {
      kicker: '01 · Our Heritage & Origin',
      heading: 'The Story Behind Destiny',
      paragraphs: [
        'Born in Belgium in 2026, Destiny Classic emerged from a quiet conviction: that the purest driving experiences deserve to be remembered, cared for, and carried thoughtfully into tomorrow.',
        'Our aesthetic draws deeply from the golden age of British motoring—where dark green coachwork, warm timber workshops, and unhurried countryside touring defined mechanical grace. Yet at the personal heart of Destiny Classic sits an enduring devotion to the Mazda MX-5: a lightweight, honest two-seater that kept the spirit of the classic British roadster alive for a new generation.',
        'What began as a personal bond with two roadsters—Destiny and Liberty—grew into an independent automotive identity devoted to craftsmanship, visual restraint, and authentic enthusiast culture.',
      ],
      ethosCaption: 'Founding Ethos · Belgium',
      imageAlt:
        'Quiet heritage automotive workshop featuring an oiled timber workbench, analog gauges, and hand tools under natural window light',
      figureCaptionLeft: 'Workshop Atmosphere Study · Traditional Hand Tools & Dials',
      figureCaptionRight: 'Archival Visual',
    },
    expertise: {
      kicker: '02 · Prospective Disciplines',
      heading: 'Our Expertise',
      disclaimer:
        'Destiny Classic is currently shaping its atelier direction. The five categories below outline potential areas of automotive care and curation under consideration—presented as future pillars rather than active commercial services.',
      items: [
        {
          id: 'automotive-maintenance',
          index: '01',
          title: 'Automotive Maintenance',
          categoryNote: 'Proposed Discipline',
          summary:
            'Methodical seasonal care, fluid stewardship, and preventive inspection conceived for lightweight classic roadsters kept in active driving condition.',
          focusPoints: [
            'Periodic mechanical check-ups',
            'OEM-grade fluid & seal preservation',
            'Underbody & weather-seal inspection',
          ],
        },
        {
          id: 'mechanical-services',
          index: '02',
          title: 'Mechanical Services',
          categoryNote: 'Proposed Discipline',
          summary:
            'Respectful drivetrain, suspension, and braking attention aimed at preserving crisp analog steering feel and reliable grand-touring composure.',
          focusPoints: [
            'Chassis geometry & suspension refresh',
            'Engine bay tuning & cooling reliability',
            'Period-correct component sourcing',
          ],
        },
        {
          id: 'restoration-projects',
          index: '03',
          title: 'Restoration Projects',
          categoryNote: 'Proposed Discipline',
          summary:
            'Patient, documented rejuvenation of bodywork, brightwork, and cabin trim—honoring original factory proportions without erasing character.',
          focusPoints: [
            'Sympathetic bodywork & paint care',
            'Classic leather & timber trim detailing',
            'Hardware & fastener refurbishment',
          ],
        },
        {
          id: 'vehicle-preparation',
          index: '04',
          title: 'Vehicle Preparation',
          categoryNote: 'Proposed Discipline',
          summary:
            'Thoughtful preparation ahead of scenic touring rallies, weekend Ardennes drives, or concours presentation, balancing poise with mechanical readiness.',
          focusPoints: [
            'Pre-touring reliability checks',
            'Interior & exterior presentation',
            'Seasonal storage readiness',
          ],
        },
        {
          id: 'automotive-consulting',
          index: '05',
          title: 'Automotive Consulting',
          categoryNote: 'Proposed Discipline',
          summary:
            'Independent enthusiast guidance for fellow collectors exploring first- and second-generation roadsters, provenance evaluation, and preservation priorities.',
          focusPoints: [
            'Pre-acquisition visual guidance',
            'Preservation vs. restoration planning',
            'Enthusiast collection stewardship',
          ],
        },
      ],
    },
    cars: {
      kicker: '03 · Personal Collection',
      heading: 'Our Cars',
      intro:
        'Two personal Mazda MX-5 roadsters form the living foundation of Destiny Classic—each embodying a distinct chapter of lightweight analog touring.',
      inspectButton: 'Inspect Plate',
      inspectAriaPrefix: 'Inspect photograph for',
      items: [
        {
          id: 'destiny-nb',
          name: 'DESTINY',
          model: 'Mazda MX-5 NB',
          generation: 'Second Generation Roadster',
          character: 'British Racing Green · Tan Cabin',
          image: CAR_DESTINY_IMAGE,
          imageAlt:
            'DESTINY — British Racing Green Mazda MX-5 NB roadster parked in a historic Belgian stone courtyard at golden hour',
          specs: [
            { label: 'Model', value: 'Mazda MX-5 (NB)' },
            { label: 'Palette', value: 'British Racing Green' },
            { label: 'Spirit', value: 'Grand Touring Poise' },
            { label: 'Role', value: 'Founding Personal Vehicle' },
          ],
          narrative:
            'The namesake of Destiny Classic. Finished in deep British Racing Green over warm tan upholstery, Destiny embodies the quiet sophistication of classic British roadsters interpreted through Japanese mechanical purity. Built for unhurried dawn departures across Belgian cobbles and tree-lined valleys.',
        },
        {
          id: 'liberty-na',
          name: 'LIBERTY',
          model: 'Mazda MX-5 NA',
          generation: 'First Generation Roadster',
          character: 'Ivory White · Pop-Up Headlights',
          image: CAR_LIBERTY_IMAGE,
          imageAlt:
            'LIBERTY — Ivory White Mazda MX-5 NA roadster with pop-up headlights resting beside a winding Ardennes forest road',
          specs: [
            { label: 'Model', value: 'Mazda MX-5 (NA)' },
            { label: 'Palette', value: 'Ivory White' },
            { label: 'Spirit', value: 'Pure Analog Simplicity' },
            { label: 'Role', value: 'Personal Collection Vehicle' },
          ],
          narrative:
            'With its unmistakable pop-up headlights and featherweight balance, Liberty celebrates the unfiltered origin of the modern roadster revival. Minimalist, tactile, and deeply honest on winding forest tarmac, it anchors the brand’s commitment to preserving pure analog driving.',
        },
      ],
    },
    projects: {
      kicker: '04 · Visual Monograph',
      heading: 'Our Projects',
      intro:
        'Curated photographic studies documenting classic roadster proportions, tactile interiors, and Belgian countryside touring.',
      filterAriaLabel: 'Filter portfolio studies',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'cockpit', label: 'Cockpit & Trim' },
        { id: 'touring', label: 'Road & Touring' },
        { id: 'preservation', label: 'Preservation' },
      ],
      viewStudyButton: 'View Study',
      openFullViewPrefix: 'Open full view for',
      studies: [
        {
          id: 'study-cockpit-craft',
          title: 'Tactile Cockpit & Timber Wheel Study',
          categoryId: 'cockpit',
          categoryLabel: 'Cockpit & Trim',
          location: 'Belgium',
          year: '2026',
          image: PROJECT_COCKPIT_IMAGE,
          imageAlt:
            'Close-up editorial photograph of a polished wooden steering wheel, chrome analog gauges, and hand-stitched tan leather cockpit',
          caption:
            'Warm wood rim, analog dials, and stitched leather—the sensory heart of every classic roadster.',
          editorialNote:
            'A visual study of ergonomic clarity and tactile materials inspired by mid-century British grand tourers. Every touchpoint—wheel, gear knob, instrument bezel—invites unhurried connection between driver and machine.',
          featured: true,
        },
        {
          id: 'study-ardennes-mist',
          title: 'Dawn Crossing — Ardennes Lane',
          categoryId: 'touring',
          categoryLabel: 'Road & Touring',
          location: 'Wallonia, Belgium',
          year: '2026',
          image: HERO_IMAGE,
          imageAlt:
            'Classic British Racing Green Mazda MX-5 NA parked along a misty stone-walled countryside road at sunrise',
          caption:
            'Early morning mist between dry-stone walls where lightweight balance matters more than horsepower.',
          editorialNote:
            'Photographed at first light along narrow Belgian country lanes. The silhouette of a small open two-seater surrounded by mossy stone and oak trees captures the quiet essence of Destiny Classic.',
        },
        {
          id: 'study-atelier-bench',
          title: 'The Quiet Bench — Preservation Ethos',
          categoryId: 'preservation',
          categoryLabel: 'Preservation',
          location: 'Belgium',
          year: '2026',
          image: STORY_IMAGE,
          imageAlt:
            'Historic workshop timber bench lined with vintage mechanical dials, wrenches, and hand tools in natural window light',
          caption:
            'Patience measured in brass gauges, oiled timber, and unhurried mechanical attention.',
          editorialNote:
            'True preservation begins before a wrench turns. Our visual language honors traditional European workshops where cleanliness, daylight, and respect for original engineering set the pace.',
        },
        {
          id: 'study-autumn-touring',
          title: 'Autumn Ribbon — Lightweight Heritage',
          categoryId: 'touring',
          categoryLabel: 'Road & Touring',
          location: 'European Countryside',
          year: '2026',
          image: PROJECT_TOURING_IMAGE,
          imageAlt:
            'Classic dark green open-top two-seat roadster sweeping through an autumn forest curve in morning fog',
          caption:
            'Inspired by historic British sports car campaigns—open air, damp tarmac, and timeless lines.',
          editorialNote:
            'Drawing directly from the golden era of Aston Martin and Jaguar touring photography, this frame honors the unbroken lineage connecting mid-century British roadsters to the Mazda MX-5.',
        },
      ],
    },
    partners: {
      kicker: '05 · Community & Dialogue',
      heading: 'Our Partners',
      paragraphs: [
        'Preserving classic automotive culture thrives on shared knowledge and mutual respect among dedicated roadster communities. Destiny Classic maintains an open, selective space for meaningful future collaborations across Belgium and Europe.',
        'No formal commercial partnerships are currently announced; spaces below are thoughtfully prepared for upcoming community dialogue.',
      ],
      cardKicker: 'Prepared Collaboration Space',
      cardStatus: 'Status · Reserved',
      partnerName: 'Miata Planet',
      partnerDescription:
        'Dedicated showcase area reserved for potential future dialogue with Miata Planet around Mazda MX-5 heritage, touring culture, and enthusiast storytelling. Collaboration remains pending official confirmation and mutual authorization.',
      cardFooterLeft: 'Enthusiast Community Space',
      cardFooterRight: 'Pending Authorization',
    },
    contact: {
      kicker: '06 · Correspondence',
      heading: 'Get in Touch',
      intro:
        'Whether sharing a story about a classic MX-5, exploring an editorial conversation, or introducing your passion for automotive preservation, we welcome thoughtful correspondence.',
      locationLabel: 'Location',
      emailLabel: 'Email (Placeholder)',
      phoneLabel: 'Telephone (Placeholder)',
      instagramLabel: 'Instagram Journal',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Henri Van Der Berg',
        emailLabel: 'Email Address',
        emailPlaceholder: 'name@example.be',
        subjectLabel: 'Subject',
        subjectOptions: [
          'General Correspondence',
          'Mazda MX-5 Heritage',
          'Prospective Collaboration',
          'Editorial & Press',
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Share your thoughts, inquiry, or roadster story...',
        originNote: 'Belgium · Est. 2026',
        submitButton: 'Send Message',
        confirmationTitle: 'Correspondence Prepared',
        confirmationBodyPrefix: 'Thank you,',
        confirmationBodyMiddle: 'Your note regarding',
        confirmationBodySuffix: 'has been recorded in this preview session.',
        replyAddressLabel: 'Reply Address',
        quoteOpen: '“',
        quoteClose: '”',
        resetButton: 'Send Another Note',
      },
    },
    footer: {
      navigationHeading: 'Navigation',
      links: [
        { label: 'Story', href: '#story' },
        { label: 'Expertise', href: '#expertise' },
        { label: 'Our Cars', href: '#cars' },
        { label: 'Projects', href: '#projects' },
        { label: 'Partners', href: '#partners' },
        { label: 'Contact', href: '#contact' },
      ],
      legalHeading: 'Legal & Notices',
      legalNoticeLabel: 'Legal Notice',
      privacyPolicyLabel: 'Privacy Policy',
      copyright: '© 2026 Destiny Classic · Belgium. All rights reserved.',
    },
    modals: {
      closeLightboxLabel: 'Close photograph viewer',
      closeButtonLabel: 'Close',
      legalDocs: {
        'legal-notice': {
          id: 'legal-notice',
          title: 'Legal Notice',
          updated: '2026 Edition · Belgium',
          paragraphs: [
            'Destiny Classic is an independent automotive brand identity established in Belgium in 2026. The website showcases the personal vision, editorial direction, and heritage roadsters associated with the Destiny Classic name.',
            'All proposed automotive activities presented on this website—including maintenance, mechanical services, restoration projects, vehicle preparation, and consulting—represent potential future disciplines and editorial concepts rather than confirmed commercial service offerings.',
            'References to third-party platforms or communities, including the dedicated collaboration space reserved for Miata Planet, do not constitute a confirmed partnership, endorsement, or binding commercial agreement unless formally announced.',
            'Contact details displayed on this site serve as structured placeholders pending full public launch.',
          ],
        },
        'privacy-policy': {
          id: 'privacy-policy',
          title: 'Privacy Policy',
          updated: '2026 Edition · Belgium',
          paragraphs: [
            'Destiny Classic respects the privacy of every visitor and fellow automotive enthusiast. Information submitted through the contact inquiry form on this preview site is handled purely within your current session to demonstrate inquiry routing.',
            'No personal data is sold, shared with third-party advertisers, or stored in external tracking profiles. Should formal commercial operations commence, a complete GDPR-compliant data controller notice under Belgian and European law will be published here.',
            'For questions regarding brand communications or privacy expectations, please use the contact channel provided on this page.',
          ],
        },
      },
    },
  },
};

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
    mainSlogan: string;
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
      mainSlogan: "Préserver le passé. Conduire l'avenir.",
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
        'Fondée en Belgique en 2026, Destiny Classic est née d’une conviction discrète : les sensations de conduite les plus pures méritent d’être préservées, entretenues avec respect et transmises vers demain.',
        'Notre esthétique puise directement dans l’âge d’or de l’automobile britannique — où les carrosseries vert anglais, les ateliers en bois patiné et les échappées champêtres incarnaient la grâce mécanique. Au cœur intime de Destiny Classic bat pourtant une passion fidèle pour la Mazda MX-5 : un roadster léger et sincère qui a su perpétuer l’âme des sportives anglaises classiques.',
        'Ce qui a commencé par un attachement personnel à deux roadsters — Destiny et Liberty — s’est affirmé comme une identité automobile indépendante dédiée à l’artisanat, à la sobriété et à la culture authentique des passionnés.',
      ],
      ethosCaption: 'Philosophie Fondatrice · Belgique',
      imageAlt:
        "Atelier automobile patrimonial baigné de lumière naturelle, avec établi en bois huilé, manomètres anciens et outils à main",
      figureCaptionLeft: "Étude d'Atelier · Outils Traditionnels & Cadrans",
      figureCaptionRight: 'Visuel d’Archive',
    },
    expertise: {
      kicker: '02 · Disciplines Envisagées',
      heading: 'Notre Savoir-Faire',
      disclaimer:
        'Destiny Classic façonne actuellement sa ligne directrice. Les cinq domaines ci-dessous présentent des activités automobiles potentielles à l’étude — exposées à titre de pistes futures et non comme des prestations commerciales actives.',
      items: [
        {
          id: 'automotive-maintenance',
          index: '01',
          title: 'Entretien Automobile',
          categoryNote: 'Discipline proposée',
          summary:
            'Soins saisonniers méthodiques, suivi des fluides et inspections préventives pensés pour des roadsters légers conservés en état de rouler.',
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
            'Attention rigoureuse portée à la transmission, aux trains roulants et au freinage afin de préserver la précision analogique du châssis.',
          focusPoints: [
            'Géométrie et mise au point des suspensions',
            'Fiabilisation moteur et refroidissement',
            'Recherche de composants conformes à l’époque',
          ],
        },
        {
          id: 'restoration-projects',
          index: '03',
          title: 'Projets de Restauration',
          categoryNote: 'Discipline proposée',
          summary:
            'Remise en valeur patiente et documentée de la carrosserie, des chromes et de l’habitacle — dans le respect des proportions d’origine.',
          focusPoints: [
            'Soin respectueux de la carrosserie et des vernis',
            'Cuirs classiques et boiseries d’habitacle',
            'Réfection de la visserie et des garnitures',
          ],
        },
        {
          id: 'vehicle-preparation',
          index: '04',
          title: 'Préparation de Véhicules',
          categoryNote: 'Discipline proposée',
          summary:
            'Préparation soignée avant les balades touristiques, sorties en Ardenne ou présentations de collection, entre élégance et sérénité mécanique.',
          focusPoints: [
            'Vérifications complètes avant grand tourisme',
            'Présentation intérieure et extérieure',
            'Mise en hivernage et stockage soigné',
          ],
        },
        {
          id: 'automotive-consulting',
          index: '05',
          title: 'Conseil Automobile',
          categoryNote: 'Discipline proposée',
          summary:
            'Accompagnement indépendant entre passionnés autour des roadsters de première et deuxième générations, de leur authenticité et de leur préservation.',
          focusPoints: [
            'Regard esthétique et technique pré-acquisition',
            'Arbitrage entre préservation et restauration',
            'Suivi de collection pour amateurs éclairés',
          ],
        },
      ],
    },
    cars: {
      kicker: '03 · Collection Personnelle',
      heading: 'Nos Voitures',
      intro:
        'Deux Mazda MX-5 personnelles constituent le socle vivant de Destiny Classic — chacune incarnant un chapitre singulier du roadster analogique léger.',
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
            'L’éponyme de Destiny Classic. Habillée d’un profond British Racing Green rehaussé d’un habitacle beige chaleureux, Destiny incarne la sophistication feutrée des roadsters britanniques classiques interprétée avec la pureté mécanique japonaise. Taillée pour les départs à l’aube sur les pavés et vallées belges.',
        },
        {
          id: 'liberty-na',
          name: 'LIBERTY',
          model: 'Mazda MX-5 NA',
          generation: 'Roadster Première Génération',
          character: 'Blanc Ivoire · Phares Escamotables',
          image: CAR_LIBERTY_IMAGE,
          imageAlt:
            'LIBERTY — Mazda MX-5 NA Blanc Ivoire à phares escamotables au bord d’une route forestière sinueuse en Ardenne',
          specs: [
            { label: 'Modèle', value: 'Mazda MX-5 (NA)' },
            { label: 'Teinte', value: 'Blanc Ivoire' },
            { label: 'Esprit', value: 'Pureté Analogique' },
            { label: 'Rôle', value: 'Voiture de Collection Personnelle' },
          ],
          narrative:
            'Avec ses phares escamotables emblématiques et son équilibre poids plume, Liberty célèbre la genèse du renouveau du roadster. Minimaliste, tactile et d’une sincérité rare sur les rubans d’asphalte forestiers, elle ancre l’attachement de la marque à la conduite pure.',
        },
      ],
    },
    projects: {
      kicker: '04 · Monographie Visuelle',
      heading: 'Nos Projets',
      intro:
        'Études photographiques choisies mettant en lumière les lignes classiques du roadster, le travail des matières et les routes de campagne belges.',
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
            'Une étude dédiée à la lisibilité ergonomique et aux matériaux nobles inspirés des grand tourisme britanniques du milieu du siècle. Chaque point de contact invite à une relation apaisée entre le conducteur et la mécanique.',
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
            'Mazda MX-5 NA British Racing Green stationnée au lever du jour entre des murets de pierre sèche en campagne belge',
          caption:
            'Brume matinale entre murets de pierre sèche, là où la légèreté prime toujours sur la puissance brute.',
          editorialNote:
            'Saisie aux premières lueurs du jour sur les petites routes belges. La silhouette d’une biplace ouverte bordée de chênes et de pierre moussue résume l’essence paisible de Destiny Classic.',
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
            'Établi en bois ancien garni de manomètres d’époque, clés et outils à main sous une verrière d’atelier',
          caption:
            'La patience mesurée en manomètres de laiton, bois huilé et attention mécanique sans précipitation.',
          editorialNote:
            'La préservation authentique commence avant même le premier tour de clé. Notre regard rend hommage aux ateliers européens traditionnels où la lumière naturelle et le respect de l’ingénierie dictent le rythme.',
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
            'Dans la lignée des grandes campagnes sportives anglaises — air libre, asphalte humide et courbes intemporelles.',
          editorialNote:
            'Inspirée par l’âge d’or photographique d’Aston Martin et de Jaguar, cette image salue la filiation directe reliant les roadsters britanniques classiques à la Mazda MX-5.',
        },
      ],
    },
    partners: {
      kicker: '05 · Communauté & Dialogue',
      heading: 'Nos Partenaires',
      paragraphs: [
        'La préservation de la culture automobile classique s’épanouit grâce au partage de connaissances et au respect mutuel entre communautés passionnées. Destiny Classic ménage un espace sélectif pour de futures collaborations en Belgique et en Europe.',
        'Aucun partenariat commercial officiel n’est annoncé à ce jour ; l’emplacement ci-contre est soigneusement réservé aux échanges communautaires à venir.',
      ],
      cardKicker: 'Espace de Collaboration Préparé',
      cardStatus: 'Statut · Réservé',
      partnerName: 'Miata Planet',
      partnerDescription:
        'Espace dédié réservé à d’éventuels échanges futurs avec Miata Planet autour de l’univers Mazda MX-5, du grand tourisme et du récit passionné. Toute collaboration reste soumise à confirmation et autorisation officielles.',
      cardFooterLeft: 'Espace Communauté Passionnée',
      cardFooterRight: 'En attente d’autorisation',
    },
    contact: {
      kicker: '06 · Correspondance',
      heading: 'Prendre Contact',
      intro:
        'Que vous souhaitiez partager l’histoire d’une MX-5 classique, engager un dialogue éditorial ou échanger autour de la préservation automobile, nous lisons chaque message avec attention.',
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
          'Échange & Collaboration',
          'Éditorial & Presse',
        ],
        messageLabel: 'Message',
        messagePlaceholder: "Partagez votre message, votre question ou l'histoire de votre roadster...",
        originNote: 'Belgique · Fondé en 2026',
        submitButton: 'Envoyer le message',
        confirmationTitle: 'Message Préparé',
        confirmationBodyPrefix: 'Merci,',
        confirmationBodyMiddle: 'Votre note concernant «',
        confirmationBodySuffix: '» a bien été enregistrée dans cette session d’aperçu.',
        replyAddressLabel: 'Adresse de réponse',
        resetButton: 'Envoyer un autre message',
      },
    },
    footer: {
      navigationHeading: 'Navigation',
      links: [
        { label: 'Notre Histoire', href: '#story' },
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
            'Destiny Classic est une identité automobile indépendante créée en Belgique en 2026. Ce site présente la vision personnelle, la direction éditoriale et les roadsters associés au nom Destiny Classic.',
            'L’ensemble des disciplines automobiles présentées dans la rubrique Savoir-Faire — entretien, services mécaniques, projets de restauration, préparation et conseil — constitue des axes envisagés et des concepts éditoriaux, et non des prestations commerciales confirmées.',
            'La mention d’entités tierces, y compris l’espace réservé à Miata Planet, ne vaut ni partenariat confirmé, ni affiliation commerciale tant qu’aucune annonce officielle n’est publiée.',
            'Les coordonnées affichées sur ce site font office d’informations indicatives en attente du lancement complet.',
          ],
        },
        'privacy-policy': {
          id: 'privacy-policy',
          title: 'Politique de Confidentialité',
          updated: 'Édition 2026 · Belgique',
          paragraphs: [
            'Destiny Classic accorde la plus grande importance à la confidentialité de ses visiteurs. Les informations saisies dans le formulaire de contact sur cet aperçu sont traitées uniquement dans votre session locale afin d’illustrer la prise de contact.',
            'Aucune donnée personnelle n’est vendue, transmise à des tiers publicitaires ni enregistrée sur un traceur externe. En cas d’ouverture d’activités formelles, une notice complète conforme au RGPD selon le droit belge et européen sera publiée ici.',
            'Pour toute question relative aux échanges de la marque, vous pouvez utiliser le canal de contact présent sur cette page.',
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
      mainSlogan: 'Preserving the past. Driving the future.',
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
        resetButton: 'Send Another Note',
      },
    },
    footer: {
      navigationHeading: 'Navigation',
      links: [
        { label: 'Our Story', href: '#story' },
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

(function () {
  'use strict';

  var LANGUAGE_STORAGE_KEY = 'destiny_classic_lang';

  var HERO_IMAGE = './src/assets/images/hero_mx5_heritage_1796744507185.jpg';
  var STORY_IMAGE = './src/assets/images/story_workshop_craft_1796744507595.jpg';
  var CAR_DESTINY_IMAGE = './src/assets/images/car_destiny_nb_1796744507771.jpg';
  var CAR_LIBERTY_IMAGE = './src/assets/images/car_liberty_na_1796744508603.jpg';
  var PROJECT_COCKPIT_IMAGE = './src/assets/images/project_detail_craft_1796744508559.jpg';
  var PROJECT_TOURING_IMAGE = './src/assets/images/project_touring_road_1796744509656.jpg';

  var CONTENT_BY_LANG = {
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
        toggleFullLabel: 'English',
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
          messagePlaceholder:
            "Partagez vos pensées, votre question ou l'histoire de votre roadster...",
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
        validation: {
          nameRequired: 'Veuillez indiquer votre nom.',
          emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
          messageRequired: 'Veuillez saisir un message.',
          messageTooShort: 'Veuillez détailler légèrement votre message (au moins 10 caractères).',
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
        toggleFullLabel: 'Français',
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
        validation: {
          nameRequired: 'Please provide your name.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please enter an inquiry message.',
          messageTooShort: 'Please share a brief note (at least 10 characters).',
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

  function validateContactForm(values, lang) {
    var activeLang = lang === 'en' ? 'en' : 'fr';
    var copy = CONTENT_BY_LANG[activeLang].contact.validation;
    var errors = {};
    var trimmedName = (values && values.name ? String(values.name) : '').trim();
    var trimmedEmail = (values && values.email ? String(values.email) : '').trim();
    var trimmedMessage = (values && values.message ? String(values.message) : '').trim();

    if (!trimmedName) {
      errors.name = copy.nameRequired;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      errors.email = copy.emailInvalid;
    }

    if (!trimmedMessage) {
      errors.message = copy.messageRequired;
    } else if (trimmedMessage.length < 10) {
      errors.message = copy.messageTooShort;
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  function filterProjectStudies(studies, categoryId) {
    if (categoryId === 'all') {
      return studies;
    }
    return studies.filter(function (study) {
      return study.categoryId === categoryId;
    });
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderEditorialImageHtml(src, alt, className, isPriority) {
    return (
      '<img src="' +
      escapeHtml(src) +
      '" alt="' +
      escapeHtml(alt) +
      '" class="' +
      escapeHtml(className || '') +
      '" loading="eager" decoding="async"' +
      (isPriority ? ' fetchpriority="high"' : '') +
      ' onerror="this.outerHTML = window.__destinyFallbackImg(\'' +
      escapeHtml(alt).replace(/'/g, "\\'") +
      '\')" />'
    );
  }

  if (typeof window !== 'undefined') {
    window.__destinyFallbackImg = function (altText) {
      return (
        '<div class="image-fallback" role="img" aria-label="' +
        escapeHtml(altText) +
        '">' +
        '<svg width="48" height="24" viewBox="0 0 48 24" fill="none" aria-hidden="true">' +
        '<path d="M4 17H44M10 17C10 13.5 13.5 9 19 8.5L26 6C30 5.5 34.5 7.5 38 11.5L42 13.5V17" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"></path>' +
        '<circle cx="13" cy="17" r="3" stroke="currentColor" stroke-width="1.25"></circle>' +
        '<circle cx="35" cy="17" r="3" stroke="currentColor" stroke-width="1.25"></circle>' +
        '</svg>' +
        '<span class="image-fallback-title">Destiny Classic Archive</span>' +
        '<span class="image-fallback-alt">' +
        escapeHtml(altText) +
        '</span>' +
        '</div>'
      );
    };
  }

  function getInitialLanguage() {
    try {
      var saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'en' || saved === 'fr') {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors (e.g. strict file:// contexts)
    }
    return 'fr';
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage access errors
    }
  }

  function initApp() {
    var state = {
      lang: getInitialLanguage(),
      mobileOpen: false,
      activeExpertiseId: 'automotive-maintenance',
      activeProjectCategory: 'all',
      lightboxTarget: null,
      activeLegalDocId: null,
      submittedPayload: null,
      hasValidationErrors: false,
      formValues: {
        name: '',
        email: '',
        subjectIndex: 0,
        message: '',
      },
    };

    var els = {
      header: document.getElementById('site-header'),
      brandWordmark: document.getElementById('brand-wordmark'),
      primaryNav: document.getElementById('primary-nav'),
      langToggleBtn: document.getElementById('lang-toggle-btn'),
      langFullLabel: document.getElementById('lang-full-label'),
      langShortLabel: document.getElementById('lang-short-label'),
      headerCta: document.getElementById('header-cta'),
      burgerBtn: document.getElementById('burger-btn'),
      burgerIconMenu: document.getElementById('burger-icon-menu'),
      burgerIconClose: document.getElementById('burger-icon-close'),
      mobileDrawer: document.getElementById('mobile-navigation-drawer'),
      mobileDrawerList: document.getElementById('mobile-drawer-list'),

      heroSection: document.getElementById('hero'),
      heroImage: document.getElementById('hero-image'),
      heroEstablished: document.getElementById('hero-established'),
      heroTitle: document.getElementById('hero-title'),
      heroSlogan: document.getElementById('hero-slogan'),
      heroCta: document.getElementById('hero-cta'),
      heroScroll: document.getElementById('hero-scroll'),
      heroScrollLabel: document.getElementById('hero-scroll-label'),

      storyKicker: document.getElementById('story-kicker'),
      storyHeading: document.getElementById('story-heading'),
      storyParagraphs: document.getElementById('story-paragraphs'),
      storyEthosQuote: document.getElementById('story-ethos-quote'),
      storyEthosCaption: document.getElementById('story-ethos-caption'),
      storyImageFrame: document.getElementById('story-image-frame'),
      storyCaptionLeft: document.getElementById('story-caption-left'),
      storyCaptionRight: document.getElementById('story-caption-right'),

      expertiseKicker: document.getElementById('expertise-kicker'),
      expertiseHeading: document.getElementById('expertise-heading'),
      expertiseDisclaimer: document.getElementById('expertise-disclaimer'),
      expertiseGrid: document.getElementById('expertise-grid'),

      carsKicker: document.getElementById('cars-kicker'),
      carsHeading: document.getElementById('cars-heading'),
      carsIntro: document.getElementById('cars-intro'),
      carsList: document.getElementById('cars-list'),

      projectsKicker: document.getElementById('projects-kicker'),
      projectsHeading: document.getElementById('projects-heading'),
      projectsIntro: document.getElementById('projects-intro'),
      projectsFilters: document.getElementById('projects-filters'),
      projectsGrid: document.getElementById('projects-grid'),

      partnersKicker: document.getElementById('partners-kicker'),
      partnersHeading: document.getElementById('partners-heading'),
      partnersParagraphs: document.getElementById('partners-paragraphs'),
      partnersCardKicker: document.getElementById('partners-card-kicker'),
      partnersCardStatus: document.getElementById('partners-card-status'),
      partnersName: document.getElementById('partners-name'),
      partnersDesc: document.getElementById('partners-desc'),
      partnersFooterLeft: document.getElementById('partners-footer-left'),
      partnersFooterRight: document.getElementById('partners-footer-right'),

      contactKicker: document.getElementById('contact-kicker'),
      contactHeading: document.getElementById('contact-heading'),
      contactIntro: document.getElementById('contact-intro'),
      contactLocationLabel: document.getElementById('contact-location-label'),
      contactLocationValue: document.getElementById('contact-location-value'),
      contactEmailLabel: document.getElementById('contact-email-label'),
      contactEmailLink: document.getElementById('contact-email-link'),
      contactPhoneLabel: document.getElementById('contact-phone-label'),
      contactPhoneValue: document.getElementById('contact-phone-value'),
      contactInstagramLabel: document.getElementById('contact-instagram-label'),
      contactInstagramHandle: document.getElementById('contact-instagram-handle'),
      contactInstagramLink: document.getElementById('contact-instagram-link'),

      contactForm: document.getElementById('contact-form'),
      contactConfirmation: document.getElementById('contact-confirmation'),
      labelName: document.getElementById('label-name'),
      inputName: document.getElementById('contact-name'),
      errorName: document.getElementById('error-name'),
      labelEmail: document.getElementById('label-email'),
      inputEmail: document.getElementById('contact-email'),
      errorEmail: document.getElementById('error-email'),
      labelSubject: document.getElementById('label-subject'),
      selectSubject: document.getElementById('contact-subject'),
      labelMessage: document.getElementById('label-message'),
      inputMessage: document.getElementById('contact-message'),
      errorMessage: document.getElementById('error-message'),
      formOriginNote: document.getElementById('form-origin-note'),
      formSubmitBtn: document.getElementById('form-submit-btn'),
      confirmationTitle: document.getElementById('confirmation-title'),
      confirmationBody: document.getElementById('confirmation-body'),
      confirmationMeta: document.getElementById('confirmation-meta'),
      formResetBtn: document.getElementById('form-reset-btn'),

      footerBrand: document.getElementById('footer-brand'),
      footerEstablished: document.getElementById('footer-established'),
      footerSlogan: document.getElementById('footer-slogan'),
      footerNavHeading: document.getElementById('footer-nav-heading'),
      footerNavList: document.getElementById('footer-nav-list'),
      footerLegalHeading: document.getElementById('footer-legal-heading'),
      footerLegalNoticeBtn: document.getElementById('footer-legal-notice-btn'),
      footerPrivacyBtn: document.getElementById('footer-privacy-btn'),
      footerCopyright: document.getElementById('footer-copyright'),
      footerSecondarySlogan: document.getElementById('footer-secondary-slogan'),

      lightboxModal: document.getElementById('lightbox-modal'),
      lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
      lightboxSubtitle: document.getElementById('lightbox-subtitle'),
      lightboxStage: document.getElementById('lightbox-stage'),
      lightboxTitle: document.getElementById('lightbox-title'),
      lightboxDesc: document.getElementById('lightbox-desc'),

      legalModal: document.getElementById('legal-modal'),
      legalUpdated: document.getElementById('legal-updated'),
      legalTitle: document.getElementById('legal-title'),
      legalCloseIconBtn: document.getElementById('legal-close-icon-btn'),
      legalParagraphs: document.getElementById('legal-paragraphs'),
      legalCloseTextBtn: document.getElementById('legal-close-text-btn'),
    };

    function getContent() {
      return CONTENT_BY_LANG[state.lang];
    }

    function updateHeaderScroll() {
      var scrolled = window.scrollY > 48;
      if (scrolled || state.mobileOpen) {
        els.header.classList.add('is-scrolled');
      } else {
        els.header.classList.remove('is-scrolled');
      }
      if (state.mobileOpen) {
        els.header.classList.add('is-menu-open');
      } else {
        els.header.classList.remove('is-menu-open');
      }
    }

    function setMobileOpen(open) {
      state.mobileOpen = Boolean(open);
      els.mobileDrawer.classList.toggle('is-hidden', !state.mobileOpen);
      els.burgerBtn.setAttribute('aria-expanded', state.mobileOpen ? 'true' : 'false');
      var nav = getContent().nav;
      els.burgerBtn.setAttribute(
        'aria-label',
        state.mobileOpen ? nav.closeMenuLabel : nav.openMenuLabel
      );
      els.burgerIconMenu.classList.toggle('is-hidden', state.mobileOpen);
      els.burgerIconClose.classList.toggle('is-hidden', !state.mobileOpen);
      updateHeaderScroll();
    }

    function renderNavigation(content) {
      els.brandWordmark.textContent = content.brand.name;
      els.primaryNav.innerHTML = content.nav.links
        .map(function (link) {
          return (
            '<a href="' +
            escapeHtml(link.href) +
            '" class="nav-link">' +
            escapeHtml(link.label) +
            '</a>'
          );
        })
        .join('');

      els.mobileDrawerList.innerHTML = content.nav.links
        .map(function (link) {
          return (
            '<li><a href="' +
            escapeHtml(link.href) +
            '" class="mobile-drawer-link">' +
            escapeHtml(link.label) +
            '</a></li>'
          );
        })
        .join('');

      els.langToggleBtn.setAttribute('aria-label', content.nav.toggleAriaLabel);
      els.langToggleBtn.setAttribute('title', content.nav.toggleAriaLabel);
      els.langFullLabel.textContent = content.nav.toggleFullLabel;
      els.langShortLabel.textContent = content.nav.toggleButtonLabel;
      els.headerCta.textContent = content.nav.inquireLabel;
      els.burgerBtn.setAttribute(
        'aria-label',
        state.mobileOpen ? content.nav.closeMenuLabel : content.nav.openMenuLabel
      );
    }

    function renderHero(content) {
      els.heroSection.setAttribute('aria-label', content.hero.ariaLabel);
      if (els.heroImage) {
        els.heroImage.setAttribute('alt', content.hero.imageAlt);
      }
      els.heroEstablished.textContent = content.brand.established;
      els.heroTitle.textContent = content.brand.name;
      els.heroSlogan.textContent = content.brand.mainSloganQuoted;
      els.heroCta.textContent = content.hero.ctaLabel;
      els.heroScroll.setAttribute('aria-label', content.hero.scrollAriaLabel);
      els.heroScrollLabel.textContent = content.hero.scrollLabel;
    }

    function renderStory(content) {
      els.storyKicker.textContent = content.story.kicker;
      els.storyHeading.textContent = content.story.heading;
      els.storyParagraphs.innerHTML = content.story.paragraphs
        .map(function (p) {
          return '<p>' + escapeHtml(p) + '</p>';
        })
        .join('');
      els.storyEthosQuote.textContent = content.brand.secondarySloganQuoted;
      els.storyEthosCaption.textContent = content.story.ethosCaption;
      els.storyImageFrame.innerHTML = renderEditorialImageHtml(
        STORY_IMAGE,
        content.story.imageAlt,
        '',
        false
      );
      els.storyCaptionLeft.textContent = content.story.figureCaptionLeft;
      els.storyCaptionRight.textContent = content.story.figureCaptionRight;
    }

    function renderExpertise(content) {
      els.expertiseKicker.textContent = content.expertise.kicker;
      els.expertiseHeading.textContent = content.expertise.heading;
      els.expertiseDisclaimer.textContent = content.expertise.disclaimer;

      els.expertiseGrid.innerHTML = content.expertise.items
        .map(function (item) {
          var isActive = state.activeExpertiseId === item.id;
          return (
            '<button type="button" class="expertise-card' +
            (isActive ? ' is-active' : '') +
            '" data-expertise-id="' +
            escapeHtml(item.id) +
            '" aria-pressed="' +
            (isActive ? 'true' : 'false') +
            '">' +
            '<div>' +
            '<div class="expertise-card-top">' +
            '<span class="expertise-index">' +
            escapeHtml(item.index) +
            '</span>' +
            '<span class="expertise-note">' +
            escapeHtml(item.categoryNote) +
            '</span>' +
            '</div>' +
            '<h3 class="expertise-title">' +
            escapeHtml(item.title) +
            '</h3>' +
            '<p class="expertise-summary">' +
            escapeHtml(item.summary) +
            '</p>' +
            '</div>' +
            '<ul class="expertise-points">' +
            item.focusPoints
              .map(function (pt) {
                return (
                  '<li class="expertise-point">' +
                  '<span class="expertise-dash" aria-hidden="true">—</span>' +
                  '<span>' +
                  escapeHtml(pt) +
                  '</span>' +
                  '</li>'
                );
              })
              .join('') +
            '</ul>' +
            '</button>'
          );
        })
        .join('');
    }

    function renderCars(content) {
      els.carsKicker.textContent = content.cars.kicker;
      els.carsHeading.textContent = content.cars.heading;
      els.carsIntro.textContent = content.cars.intro;

      els.carsList.innerHTML = content.cars.items
        .map(function (car, idx) {
          var isReversed = idx % 2 === 1;
          return (
            '<article class="car-spread' +
            (isReversed ? ' is-reversed' : '') +
            '" aria-labelledby="car-title-' +
            escapeHtml(car.id) +
            '">' +
            '<div class="car-frame">' +
            '<div class="car-image-ratio">' +
            renderEditorialImageHtml(car.image, car.imageAlt, '', false) +
            '</div>' +
            '<button type="button" class="car-inspect-btn" data-inspect-car="' +
            escapeHtml(car.id) +
            '" aria-label="' +
            escapeHtml(content.cars.inspectAriaPrefix + ' ' + car.name + ' ' + car.model) +
            '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8"></path><path d="M3 16.2V21m0 0h4.8M3 21l6-6"></path><path d="M21 7.8V3m0 0h-4.8M21 3l-6 6"></path><path d="M3 7.8V3m0 0h4.8M3 3l6 6"></path>' +
            '</svg>' +
            '<span>' +
            escapeHtml(content.cars.inspectButton) +
            '</span>' +
            '</button>' +
            '</div>' +
            '<div class="car-profile">' +
            '<div>' +
            '<div class="car-meta">' +
            '<span>' +
            escapeHtml(car.generation) +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' +
            escapeHtml(car.character) +
            '</span>' +
            '</div>' +
            '<h3 id="car-title-' +
            escapeHtml(car.id) +
            '" class="car-name">' +
            escapeHtml(car.name) +
            '</h3>' +
            '<p class="car-model">' +
            escapeHtml(car.model) +
            '</p>' +
            '<div class="car-divider" aria-hidden="true"></div>' +
            '<p class="car-narrative">' +
            escapeHtml(car.narrative) +
            '</p>' +
            '</div>' +
            '<dl class="car-specs">' +
            car.specs
              .map(function (spec) {
                return (
                  '<div>' +
                  '<dt class="car-spec-label">' +
                  escapeHtml(spec.label) +
                  '</dt>' +
                  '<dd class="car-spec-value">' +
                  escapeHtml(spec.value) +
                  '</dd>' +
                  '</div>'
                );
              })
              .join('') +
            '</dl>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    function renderProjects(content) {
      els.projectsKicker.textContent = content.projects.kicker;
      els.projectsHeading.textContent = content.projects.heading;
      els.projectsIntro.textContent = content.projects.intro;
      els.projectsFilters.setAttribute('aria-label', content.projects.filterAriaLabel);

      els.projectsFilters.innerHTML = content.projects.categories
        .map(function (cat) {
          var isActive = state.activeProjectCategory === cat.id;
          return (
            '<button type="button" class="filter-btn' +
            (isActive ? ' is-active' : '') +
            '" data-project-category="' +
            escapeHtml(cat.id) +
            '" aria-pressed="' +
            (isActive ? 'true' : 'false') +
            '">' +
            escapeHtml(cat.label) +
            '</button>'
          );
        })
        .join('');

      var visibleStudies = filterProjectStudies(
        content.projects.studies,
        state.activeProjectCategory
      );

      els.projectsGrid.innerHTML = visibleStudies
        .map(function (study, idx) {
          var isHero = state.activeProjectCategory === 'all' && idx === 0;
          return (
            '<article class="project-card' +
            (isHero ? ' is-hero' : '') +
            '">' +
            '<button type="button" class="project-image-btn" data-select-study="' +
            escapeHtml(study.id) +
            '" aria-label="' +
            escapeHtml(content.projects.openFullViewPrefix + ' ' + study.title) +
            '">' +
            '<div class="project-ratio">' +
            renderEditorialImageHtml(study.image, study.imageAlt, '', false) +
            '</div>' +
            '</button>' +
            '<div class="project-body">' +
            '<div>' +
            '<div class="project-meta">' +
            '<span>' +
            escapeHtml(study.categoryLabel) +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' +
            escapeHtml(study.location) +
            '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span class="project-year">' +
            escapeHtml(study.year) +
            '</span>' +
            '</div>' +
            '<h3 class="project-title">' +
            escapeHtml(study.title) +
            '</h3>' +
            '<p class="project-caption">' +
            escapeHtml(study.caption) +
            '</p>' +
            '</div>' +
            '<div class="project-footer">' +
            '<button type="button" class="project-study-btn" data-select-study="' +
            escapeHtml(study.id) +
            '">' +
            '<span>' +
            escapeHtml(content.projects.viewStudyButton) +
            '</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M7 7h10v10"></path><path d="M7 17 17 7"></path>' +
            '</svg>' +
            '</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    function renderPartners(content) {
      els.partnersKicker.textContent = content.partners.kicker;
      els.partnersHeading.textContent = content.partners.heading;
      els.partnersParagraphs.innerHTML = content.partners.paragraphs
        .map(function (p) {
          return '<p>' + escapeHtml(p) + '</p>';
        })
        .join('');
      els.partnersCardKicker.textContent = content.partners.cardKicker;
      els.partnersCardStatus.textContent = content.partners.cardStatus;
      els.partnersName.textContent = content.partners.partnerName;
      els.partnersDesc.textContent = content.partners.partnerDescription;
      els.partnersFooterLeft.textContent = content.partners.cardFooterLeft;
      els.partnersFooterRight.textContent = content.partners.cardFooterRight;
    }

    function renderValidationErrors(errors) {
      var hasNameErr = Boolean(errors.name);
      els.errorName.textContent = hasNameErr ? errors.name : '';
      els.errorName.classList.toggle('is-hidden', !hasNameErr);
      els.inputName.setAttribute('aria-invalid', hasNameErr ? 'true' : 'false');

      var hasEmailErr = Boolean(errors.email);
      els.errorEmail.textContent = hasEmailErr ? errors.email : '';
      els.errorEmail.classList.toggle('is-hidden', !hasEmailErr);
      els.inputEmail.setAttribute('aria-invalid', hasEmailErr ? 'true' : 'false');

      var hasMsgErr = Boolean(errors.message);
      els.errorMessage.textContent = hasMsgErr ? errors.message : '';
      els.errorMessage.classList.toggle('is-hidden', !hasMsgErr);
      els.inputMessage.setAttribute('aria-invalid', hasMsgErr ? 'true' : 'false');
    }

    function renderContact(content) {
      els.contactKicker.textContent = content.contact.kicker;
      els.contactHeading.textContent = content.contact.heading;
      els.contactIntro.textContent = content.contact.intro;
      els.contactLocationLabel.textContent = content.contact.locationLabel;
      els.contactLocationValue.textContent = content.brand.locationPlaceholder;
      els.contactEmailLabel.textContent = content.contact.emailLabel;
      els.contactEmailLink.textContent = content.brand.emailPlaceholder;
      els.contactEmailLink.setAttribute('href', 'mailto:' + content.brand.emailPlaceholder);
      els.contactPhoneLabel.textContent = content.contact.phoneLabel;
      els.contactPhoneValue.textContent = content.brand.phonePlaceholder;
      els.contactInstagramLabel.textContent = content.contact.instagramLabel;
      els.contactInstagramHandle.textContent = content.brand.instagramHandle;
      els.contactInstagramLink.setAttribute('href', content.brand.instagramUrl);

      var f = content.contact.form;
      els.labelName.textContent = f.nameLabel;
      els.inputName.setAttribute('placeholder', f.namePlaceholder);
      els.labelEmail.textContent = f.emailLabel;
      els.inputEmail.setAttribute('placeholder', f.emailPlaceholder);
      els.labelSubject.textContent = f.subjectLabel;

      els.selectSubject.innerHTML = f.subjectOptions
        .map(function (opt, idx) {
          return (
            '<option value="' +
            idx +
            '"' +
            (idx === state.formValues.subjectIndex ? ' selected' : '') +
            '>' +
            escapeHtml(opt) +
            '</option>'
          );
        })
        .join('');

      els.labelMessage.textContent = f.messageLabel;
      els.inputMessage.setAttribute('placeholder', f.messagePlaceholder);
      els.formOriginNote.textContent = f.originNote;
      els.formSubmitBtn.textContent = f.submitButton;

      if (state.hasValidationErrors) {
        var check = validateContactForm(state.formValues, state.lang);
        renderValidationErrors(check.errors);
      } else {
        renderValidationErrors({});
      }

      if (state.submittedPayload) {
        var activeSubject = f.subjectOptions[state.submittedPayload.subjectIndex] || f.subjectOptions[0];
        els.contactForm.classList.add('is-hidden');
        els.contactConfirmation.classList.remove('is-hidden');
        els.confirmationTitle.textContent = f.confirmationTitle;
        els.confirmationBody.innerHTML =
          escapeHtml(f.confirmationBodyPrefix) +
          ' <strong>' +
          escapeHtml(state.submittedPayload.name) +
          '</strong>. ' +
          escapeHtml(f.confirmationBodyMiddle) +
          ' <strong>' +
          escapeHtml(activeSubject) +
          '</strong> ' +
          escapeHtml(f.confirmationBodySuffix);
        els.confirmationMeta.innerHTML =
          '<p>' +
          escapeHtml(f.replyAddressLabel) +
          ': ' +
          escapeHtml(state.submittedPayload.email) +
          '</p>' +
          '<p class="form-confirmation-quote">' +
          escapeHtml(f.quoteOpen) +
          escapeHtml(state.submittedPayload.message) +
          escapeHtml(f.quoteClose) +
          '</p>';
        els.formResetBtn.textContent = f.resetButton;
      } else {
        els.contactForm.classList.remove('is-hidden');
        els.contactConfirmation.classList.add('is-hidden');
      }
    }

    function renderFooter(content) {
      els.footerBrand.textContent = content.brand.name;
      els.footerEstablished.textContent = content.brand.established;
      els.footerSlogan.textContent = content.brand.mainSloganQuoted;
      els.footerNavHeading.textContent = content.footer.navigationHeading;
      els.footerNavList.innerHTML = content.footer.links
        .map(function (link) {
          return (
            '<li><a href="' +
            escapeHtml(link.href) +
            '">' +
            escapeHtml(link.label) +
            '</a></li>'
          );
        })
        .join('');
      els.footerLegalHeading.textContent = content.footer.legalHeading;
      els.footerLegalNoticeBtn.textContent = content.footer.legalNoticeLabel;
      els.footerPrivacyBtn.textContent = content.footer.privacyPolicyLabel;
      els.footerCopyright.textContent = content.footer.copyright;
      els.footerSecondarySlogan.textContent = content.brand.secondarySlogan;
    }

    function renderModals(content) {
      var payload = null;
      if (state.lightboxTarget && state.lightboxTarget.kind === 'car') {
        var car = content.cars.items.find(function (c) {
          return c.id === state.lightboxTarget.id;
        });
        if (car) {
          payload = {
            title: car.name + ' — ' + car.model,
            subtitle: car.generation + ' · ' + car.character,
            image: car.image,
            imageAlt: car.imageAlt,
            description: car.narrative,
          };
        }
      } else if (state.lightboxTarget && state.lightboxTarget.kind === 'study') {
        var study = content.projects.studies.find(function (s) {
          return s.id === state.lightboxTarget.id;
        });
        if (study) {
          payload = {
            title: study.title,
            subtitle: study.categoryLabel + ' · ' + study.location + ' · ' + study.year,
            image: study.image,
            imageAlt: study.imageAlt,
            description: study.editorialNote,
          };
        }
      }

      if (payload) {
        els.lightboxModal.classList.remove('is-hidden');
        els.lightboxSubtitle.textContent = payload.subtitle;
        els.lightboxStage.innerHTML = renderEditorialImageHtml(
          payload.image,
          payload.imageAlt,
          '',
          false
        );
        els.lightboxTitle.textContent = payload.title;
        els.lightboxDesc.textContent = payload.description;
        els.lightboxCloseBtn.setAttribute('aria-label', content.modals.closeLightboxLabel);
      } else {
        els.lightboxModal.classList.add('is-hidden');
      }

      var legalDoc = state.activeLegalDocId
        ? content.modals.legalDocs[state.activeLegalDocId]
        : null;
      if (legalDoc) {
        els.legalModal.classList.remove('is-hidden');
        els.legalUpdated.textContent = legalDoc.updated;
        els.legalTitle.textContent = legalDoc.title;
        els.legalCloseIconBtn.setAttribute('aria-label', content.modals.closeButtonLabel);
        els.legalCloseTextBtn.textContent = content.modals.closeButtonLabel;
        els.legalParagraphs.innerHTML = legalDoc.paragraphs
          .map(function (p) {
            return '<p>' + escapeHtml(p) + '</p>';
          })
          .join('');
      } else {
        els.legalModal.classList.add('is-hidden');
      }

      document.body.classList.toggle('modal-open', Boolean(payload || legalDoc));
    }

    function renderAll() {
      var content = getContent();
      document.documentElement.lang = state.lang;
      document.title = content.meta.title;

      renderNavigation(content);
      renderHero(content);
      renderStory(content);
      renderExpertise(content);
      renderCars(content);
      renderProjects(content);
      renderPartners(content);
      renderContact(content);
      renderFooter(content);
      renderModals(content);
    }

    // Event listeners
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    var pcMediaQuery = window.matchMedia('(min-width: 900px)');
    function handlePcMediaChange() {
      if (pcMediaQuery.matches && state.mobileOpen) {
        setMobileOpen(false);
      }
    }
    if (pcMediaQuery.addEventListener) {
      pcMediaQuery.addEventListener('change', handlePcMediaChange);
    } else if (pcMediaQuery.addListener) {
      pcMediaQuery.addListener(handlePcMediaChange);
    }

    els.langToggleBtn.addEventListener('click', function () {
      state.lang = state.lang === 'fr' ? 'en' : 'fr';
      saveLanguage(state.lang);
      renderAll();
    });

    els.burgerBtn.addEventListener('click', function () {
      setMobileOpen(!state.mobileOpen);
    });

    els.mobileDrawerList.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMobileOpen(false);
      }
    });

    els.expertiseGrid.addEventListener('click', function (event) {
      var card = event.target.closest('[data-expertise-id]');
      if (!card) return;
      state.activeExpertiseId = card.getAttribute('data-expertise-id');
      renderExpertise(getContent());
    });

    els.carsList.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-inspect-car]');
      if (!btn) return;
      state.lightboxTarget = {
        kind: 'car',
        id: btn.getAttribute('data-inspect-car'),
      };
      renderModals(getContent());
    });

    els.projectsFilters.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-project-category]');
      if (!btn) return;
      state.activeProjectCategory = btn.getAttribute('data-project-category');
      renderProjects(getContent());
    });

    els.projectsGrid.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-select-study]');
      if (!trigger) return;
      state.lightboxTarget = {
        kind: 'study',
        id: trigger.getAttribute('data-select-study'),
      };
      renderModals(getContent());
    });

    els.inputName.addEventListener('input', function (event) {
      state.formValues.name = event.target.value;
      if (state.hasValidationErrors) {
        renderValidationErrors(validateContactForm(state.formValues, state.lang).errors);
      }
    });

    els.inputEmail.addEventListener('input', function (event) {
      state.formValues.email = event.target.value;
      if (state.hasValidationErrors) {
        renderValidationErrors(validateContactForm(state.formValues, state.lang).errors);
      }
    });

    els.selectSubject.addEventListener('change', function (event) {
      var idx = Number(event.target.value);
      state.formValues.subjectIndex = Number.isNaN(idx) ? 0 : idx;
    });

    els.inputMessage.addEventListener('input', function (event) {
      state.formValues.message = event.target.value;
      if (state.hasValidationErrors) {
        renderValidationErrors(validateContactForm(state.formValues, state.lang).errors);
      }
    });

    els.contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var validation = validateContactForm(state.formValues, state.lang);
      if (!validation.isValid) {
        state.hasValidationErrors = true;
        renderValidationErrors(validation.errors);
        return;
      }

      state.hasValidationErrors = false;
      renderValidationErrors({});
      state.submittedPayload = {
        name: state.formValues.name.trim(),
        email: state.formValues.email.trim(),
        subjectIndex: state.formValues.subjectIndex,
        message: state.formValues.message.trim(),
      };
      state.formValues = {
        name: '',
        email: '',
        subjectIndex: 0,
        message: '',
      };
      els.inputName.value = '';
      els.inputEmail.value = '';
      els.inputMessage.value = '';
      renderContact(getContent());
    });

    els.formResetBtn.addEventListener('click', function () {
      state.submittedPayload = null;
      state.hasValidationErrors = false;
      renderContact(getContent());
    });

    els.footerLegalNoticeBtn.addEventListener('click', function () {
      state.activeLegalDocId = 'legal-notice';
      renderModals(getContent());
    });

    els.footerPrivacyBtn.addEventListener('click', function () {
      state.activeLegalDocId = 'privacy-policy';
      renderModals(getContent());
    });

    els.lightboxCloseBtn.addEventListener('click', function () {
      state.lightboxTarget = null;
      renderModals(getContent());
    });

    els.lightboxModal.addEventListener('click', function (event) {
      if (event.target === els.lightboxModal) {
        state.lightboxTarget = null;
        renderModals(getContent());
      }
    });

    els.legalCloseIconBtn.addEventListener('click', function () {
      state.activeLegalDocId = null;
      renderModals(getContent());
    });

    els.legalCloseTextBtn.addEventListener('click', function () {
      state.activeLegalDocId = null;
      renderModals(getContent());
    });

    els.legalModal.addEventListener('click', function (event) {
      if (event.target === els.legalModal) {
        state.activeLegalDocId = null;
        renderModals(getContent());
      }
    });

    window.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (state.lightboxTarget) {
        state.lightboxTarget = null;
        renderModals(getContent());
      } else if (state.activeLegalDocId) {
        state.activeLegalDocId = null;
        renderModals(getContent());
      } else if (state.mobileOpen) {
        setMobileOpen(false);
      }
    });

    updateHeaderScroll();
    renderAll();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      CONTENT_BY_LANG: CONTENT_BY_LANG,
      validateContactForm: validateContactForm,
      filterProjectStudies: filterProjectStudies,
    };
  }
})();

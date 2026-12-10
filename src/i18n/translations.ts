export type Lang = 'fr' | 'en';

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  header: {
    logoAlt: string;
    primaryNav: { label: string; href: string }[];
    fullMenuNav: { label: string; href: string }[];
    langAriaLabel: string;
    menuLabel: string;
    navAriaPrimary: string;
    navAriaFull: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    cardTitle: string;
    cardSubtitle: string;
    principles: {
      title: string;
      description: string;
    }[];
  };
  problem: {
    eyebrow: string;
    title: string;
    lead: string;
    cardTitle: string;
    constraints: {
      number: string;
      title: string;
      description: string;
    }[];
    highlightTitle: string;
    highlightBody: string;
  };
  solution: {
    eyebrow: string;
    title: string;
    patch: {
      badge: string;
      title: string;
      bodyBefore: string;
      motto: string;
      bodyAfter: string;
      measuresLabel: string;
      measures: string[];
      measuresNote: string;
      imageAlt: string;
    };
    ai: {
      badge: string;
      title: string;
      body: string;
    };
    interfaceBlock: {
      badge: string;
      title: string;
      body: string;
    };
    keyMessage: string;
    regulatoryLabel: string;
    regulatoryBody: string;
  };
  pathway: {
    eyebrow: string;
    title: string;
    fiveSteps: {
      number: string;
      title: string;
      detail: string;
    }[];
    circuitsTitle: string;
    circuitsSubtitle: string;
    habitual: {
      badge: string;
      context: string;
      steps: { title: string; description: string }[];
    };
    alert: {
      badge: string;
      context: string;
      steps: { title: string; description: string }[];
    };
    precisionLabel: string;
    precisionText: string;
    noteLabel: string;
    noteText: string;
  };
  indication: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: {
      title: string;
      body: string;
    }[];
    precision: string;
  };
  figures: {
    eyebrow: string;
    title: string;
    bigNumbers: {
      value: string;
      label: string;
    }[];
    barChartTitle: string;
    barChartAria: string;
    targetedCancers: {
      name: string;
      cases: number;
      formatted: string;
      year: string;
    }[];
    comparisonTitle: string;
    perUnit: string;
    incidenceRates: {
      group: string;
      value: number;
      formatted: string;
    }[];
    prostateNote: string;
    sourceText: string;
    europeTitle: string;
    marketTitle: string;
  };
  charts: {
    unavailable: string;
    enlargeAria: string;
    closeAria: string;
    items: Record<
      1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9,
      {
        title: string;
        caption: string;
      }
    >;
  };
  benefits: {
    eyebrow: string;
    title: string;
    lead: string;
    cardTag: string;
    pillars: {
      index: string;
      audience: string;
      points: string[];
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    valuesTitle: string;
    values: {
      title: string;
      body: string;
    }[];
  };
  team: {
    eyebrow: string;
    title: string;
    members: {
      initials: string;
      name: string;
      role: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    healthNotice: string;
    labels: {
      name: string;
      email: string;
      facility: string;
      profile: string;
      subject: string;
      message: string;
      consent: string;
    };
    placeholders: {
      name: string;
      email: string;
      facility: string;
      profileSelect: string;
      subjectSelect: string;
      message: string;
    };
    profileOptions: { value: string; label: string }[];
    subjectOptions: { value: string; label: string }[];
    errors: {
      missing: string;
      invalidEmail: string;
      consentRequired: string;
      sendFailed: string;
    };
    submitButton: string;
    submittingButton: string;
    successTitle: string;
    successBodyDirect: string;
    successBodyMailto: string;
    mailtoFallbackLink: string;
    resetButton: string;
  };
  footer: {
    copyright: string;
    formNotice: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationContent> = {
  fr: {
    meta: {
      title: 'ONCORYTHM — Administrer le traitement au moment adapté à chaque patient',
      description:
        "ONCORYTHM — Un patch connecté et une IA d'aide à la décision, au service des oncologues.",
    },
    header: {
      logoAlt: 'Logo ONCORYTHM',
      primaryNav: [
        { label: 'La solution', href: '#solution' },
        { label: 'Le parcours', href: '#parcours' },
        { label: 'Qui sommes-nous', href: '#qui-sommes-nous' },
        { label: 'Équipe', href: '#equipe' },
        { label: 'Contact', href: '#contact' },
      ],
      fullMenuNav: [
        { label: 'Accueil', href: '#accueil' },
        { label: 'Le problème', href: '#probleme' },
        { label: 'La solution', href: '#solution' },
        { label: 'Le parcours en 5 étapes', href: '#parcours' },
        { label: 'Indication pilote', href: '#indication' },
        { label: 'Le cancer en France en chiffres', href: '#chiffres' },
        { label: 'Ce que ONCORYTHM apporte', href: '#benefices' },
        { label: 'Qui sommes-nous', href: '#qui-sommes-nous' },
        { label: 'Équipe', href: '#equipe' },
        { label: 'Contact', href: '#contact' },
      ],
      langAriaLabel: 'Sélecteur de langue',
      menuLabel: 'Menu',
      navAriaPrimary: 'Navigation principale',
      navAriaFull: 'Sommaire complet de la page',
    },
    hero: {
      eyebrow: 'ONCORYTHM · Chronothérapie personnalisée en oncologie',
      title: 'Administrer le traitement au moment adapté à chaque patient',
      subtitle:
        "Un patch connecté et une IA d'aide à la décision, au service des oncologues.",
      ctaPrimary: 'Nous contacter',
      ctaSecondary: 'Découvrir la solution',
      cardTitle: 'Principes de fonctionnement',
      cardSubtitle:
        'Pensé pour les établissements de santé, les équipes soignantes et le confort du patient.',
      principles: [
        {
          title: 'Côté patient : poser, porter, vivre',
          description:
            'Le patient pose et porte le patch à domicile avant la cure, sans consulter aucune donnée.',
        },
        {
          title: 'Côté établissement : interface web sur site',
          description:
            "Installée sur les serveurs de l'hôpital ou de la clinique avec l'IA intégrée, pour les oncologues et le secrétariat médical.",
        },
        {
          title: 'Décision médicale préservée',
          description: "L'oncologue définit le protocole et tranche chaque alerte.",
        },
      ],
    },
    problem: {
      eyebrow: 'Le problème',
      title: 'Une planification dictée par la logistique plutôt que par la biologie',
      lead: "En pratique, l'heure d'injection d'un traitement en oncologie répond avant tout à des impératifs d'organisation hospitalière.",
      cardTitle: "Ce qui fixe aujourd'hui l'heure d'administration",
      constraints: [
        {
          number: '01',
          title: 'Hôpital de jour et fauteuils',
          description:
            'Les créneaux sont attribués selon le remplissage du service et la rotation des places disponibles.',
        },
        {
          number: '02',
          title: 'Préparation en pharmacie',
          description:
            'Les horaires dépendent des cycles de préparation et de livraison des traitements anticancéreux.',
        },
        {
          number: '03',
          title: 'Transports et flux',
          description:
            'L’organisation des arrivées et des départs suit des contraintes de transport collectif ou individuel.',
        },
      ],
      highlightTitle:
        'Ce que cette organisation ignore : le rythme biologique du patient',
      highlightBody:
        "Le rythme biologique n'est pas identique pour tout le monde. Il varie d'un patient à l'autre, mais évolue aussi d'une cure à l'autre chez un même patient. Administrer un traitement sans tenir compte de cette variabilité prive l'équipe soignante d'un repère individuel utile.",
    },
    solution: {
      eyebrow: 'La solution',
      title:
        "Trois briques complémentaires, du domicile jusqu'au serveur de l'établissement",
      patch: {
        badge: '01 · Dispositif porté à domicile',
        title: 'Le patch',
        bodyBefore:
          'Porté à domicile avant la cure, discret et confortable, il repose sur un principe simple : ',
        motto: '« poser, porter, vivre »',
        bodyAfter:
          '. Le patient ne consulte aucune donnée : il pose et porte le patch à domicile avant la cure. Il mesure en continu la température de la peau et plusieurs marqueurs du liquide situé sous la peau (liquide interstitiel).',
        measuresLabel: 'Paramètres mesurés en continu :',
        measures: [
          'Température cutanée',
          'Glucose interstitiel',
          'Lactate interstitiel',
          'pH et électrolytes',
          'Marqueurs inflammatoires, par exemple IL-6',
        ],
        measuresNote:
          "Certains marqueurs (pH, électrolytes, marqueurs inflammatoires) sont encore à l'étude et ne seront retenus que si les capteurs sont suffisamment fiables.",
        imageAlt: 'Patch connecté ONCORYTHM',
      },
      ai: {
        badge: '02 · Analyse personnalisée',
        title: "L'IA",
        body: "Elle compare les mesures du patient à ses propres valeurs de référence, les croise avec le profil biologique de la tumeur et le médicament prescrit, puis propose une fenêtre horaire d'administration adaptée.",
      },
      interfaceBlock: {
        badge: '03 · Déploiement sur site',
        title: "L'interface clinique",
        body: "Interface web hébergée directement sur les serveurs de l'hôpital ou de la clinique, dans laquelle l'IA est intégrée. Elle affiche des recommandations explicables aux oncologues et au secrétariat médical.",
      },
      keyMessage: "L'oncologue définit le protocole et tranche chaque alerte.",
      regulatoryLabel: 'Cadre prévu :',
      regulatoryBody:
        "Le dispositif devra obtenir le marquage CE médical (règlement européen MDR) avant toute commercialisation. Les données de santé relèvent du RGPD, et l'IA devra respecter le règlement européen sur l'IA (explicabilité et validation clinique).",
    },
    pathway: {
      eyebrow: 'Le parcours',
      title: 'Un fonctionnement structuré en 5 étapes',
      fiveSteps: [
        {
          number: '01',
          title: 'Bilan médical initial par l’oncologue',
          detail: 'Définition du protocole adapté au patient.',
        },
        {
          number: '02',
          title: 'Port du patch avant la cure',
          detail: 'Le patient pose et porte le patch à domicile.',
        },
        {
          number: '03',
          title: 'Récupération des données',
          detail: 'Transmission vers l’interface de l’établissement.',
        },
        {
          number: '04',
          title: 'Calcul par l’IA',
          detail: 'Analyse des mesures et proposition de fenêtre horaire.',
        },
        {
          number: '05',
          title: 'Organisation des rendez-vous',
          detail: 'Planification par le secrétariat médical.',
        },
      ],
      circuitsTitle: "Deux circuits selon l'évolution des mesures",
      circuitsSubtitle:
        "L'orientation entre les deux circuits repose sur la comparaison aux valeurs de référence propres à chaque patient.",
      habitual: {
        badge: 'Circuit habituel',
        context:
          'Lorsque les mesures du patient restent dans ses valeurs de référence habituelles.',
        steps: [
          {
            title: 'Récupération des données',
            description:
              'Les mesures du patch sont transmises à l’interface de l’établissement.',
          },
          {
            title: 'Calcul par l’IA',
            description:
              'L’IA propose une fenêtre horaire d’administration sur l’interface web.',
          },
          {
            title: 'Organisation des rendez-vous',
            description:
              'Le secrétariat médical planifie les rendez-vous selon cette fenêtre, dans le cadre du protocole défini par l’oncologue.',
          },
        ],
      },
      alert: {
        badge: "Circuit d'alerte",
        context:
          'Lorsque les mesures du patient sortent de ses seuils de référence.',
        steps: [
          {
            title: 'Récupération des données',
            description:
              'Les mesures du patch sont transmises à l’interface de l’établissement.',
          },
          {
            title: 'Calcul par l’IA',
            description:
              'L’IA repère la sortie des seuils de référence et déclenche une alerte.',
          },
          {
            title: 'Examen par l’oncologue',
            description: 'L’oncologue examine l’alerte et la valide ou non.',
          },
          {
            title: 'Recalcul par l’IA',
            description:
              'L’IA recalcule les rendez-vous des autres patients du jour, non urgents, en retirant les créneaux validés pour les cas urgents.',
          },
          {
            title: 'Organisation des rendez-vous',
            description: 'Le secrétariat médical planifie les rendez-vous.',
          },
        ],
      },
      precisionLabel: 'Précision :',
      precisionText:
        "Une alerte est déclenchée lorsque les mesures d'un patient passent au-dessus ou en dessous de ses seuils de référence, avec pour objectif de le faire jusqu'à 24 h en amont.",
      noteLabel: 'Note :',
      noteText: 'Les estimations sont réactualisées à chaque cure.',
    },
    indication: {
      eyebrow: 'Indication pilote',
      title: 'Indication pilote : les cancers avec mutation BRCA',
      intro:
        'Notre première cible : les cancers dont les cellules réparent mal leur ADN, notamment en cas de mutation des gènes BRCA1 et BRCA2.',
      cards: [
        {
          title: 'Les gènes BRCA',
          body: 'BRCA1 et BRCA2 sont des gènes protecteurs : ils aident les cellules à réparer leur ADN. Lorsqu’ils sont mutés, cette réparation fonctionne moins bien.',
        },
        {
          title: 'Un point faible des cellules tumorales',
          body: 'Ces cellules, déjà fragilisées, dépendent davantage de ce qui leur reste de capacité de réparation. Certains traitements, comme les inhibiteurs de PARP ou les chimiothérapies au platine, exploitent cette fragilité.',
        },
        {
          title: 'Pourquoi le moment compte',
          body: "Les cellules ne se divisent pas au même moment de la journée. ONCORYTHM étudie si le choix de l'heure d'administration peut améliorer la tolérance du traitement.",
        },
      ],
      precision:
        "Cancers concernés : sein, prostate, ovaire et pancréas. L'indication pilote pourra être élargie après validation.",
    },
    figures: {
      eyebrow: 'Contexte épidémiologique',
      title: 'Le cancer en France en chiffres',
      bigNumbers: [
        { value: '433 136', label: 'nouveaux cas en 2023' },
        { value: 'environ 1 200', label: 'nouveaux cas par jour' },
        { value: '387 440', label: 'patients sous traitement médicamenteux en 2023' },
      ],
      barChartTitle: 'Nouveaux cas des cancers ciblés',
      barChartAria: 'Nouveaux cas des cancers ciblés',
      targetedCancers: [
        { name: 'Sein', cases: 61214, formatted: '61 214', year: '2023' },
        { name: 'Prostate', cases: 59885, formatted: '59 885', year: '2018' },
        { name: 'Pancréas', cases: 15991, formatted: '15 991', year: '2023' },
        { name: 'Ovaire', cases: 5348, formatted: '5 348', year: '2023' },
      ],
      comparisonTitle: "Taux d'incidence standardisé monde, tous cancers, 2023",
      perUnit: 'pour 100 000',
      incidenceRates: [
        { group: 'Hommes', value: 354.9, formatted: '354,9' },
        { group: 'Femmes', value: 274.0, formatted: '274,0' },
      ],
      prostateNote: 'Prostate : dernières données disponibles de 2018.',
      sourceText:
        'Source : Institut national du cancer (INCa), Panorama des cancers en France.',
      europeTitle: 'En Europe',
      marketTitle: 'Un marché potentiel',
    },
    charts: {
      unavailable: 'Visuel du graphique indisponible.',
      enlargeAria: 'Agrandir le graphique',
      closeAria: 'Fermer',
      items: {
        1: {
          title: 'Incidence des quatre cancers ciblés en France',
          caption:
            'Incidence des quatre localisations ciblées en France.',
        },
        2: {
          title: 'Répartition des quatre cancers en Europe',
          caption:
            'Répartition des quatre localisations ciblées à l’échelle européenne.',
        },
        3: {
          title: 'Les patients concernés par les traitements anticancéreux',
          caption:
            'Patients concernés par les traitements médicamenteux anticancéreux.',
        },
        4: {
          title: "Le marché potentiel d'ONCORYTHM dans le monde",
          caption: '',
        },
        5: {
          title: 'Les mutations BRCA dans les cancers ciblés',
          caption: '',
        },
        6: {
          title: "Les objectifs de développement d'ONCORYTHM",
          caption:
            "Jalons et objectifs de développement du dispositif ONCORYTHM.",
        },
        7: {
          title: 'Les effets indésirables graves de la chimiothérapie',
          caption:
            'Enjeux liés aux effets indésirables graves lors des traitements de chimiothérapie.',
        },
        8: {
          title: 'Comment fonctionne ONCORYTHM ?',
          caption:
            "Articulation entre le patch connecté, l'IA et l'interface clinique.",
        },
        9: {
          title: 'Les paramètres biologiques surveillés par le patch',
          caption:
            'Paramètres cutanés et interstitiels suivis par le patch.',
        },
      },
    },
    benefits: {
      eyebrow: 'Objectifs visés',
      title: 'Ce que ONCORYTHM apporte',
      lead: "Les apports ci-dessous constituent les objectifs visés par la solution ONCORYTHM, sans promesse de résultat clinique à ce stade.",
      cardTag: 'Objectif visé',
      pillars: [
        {
          index: '01',
          audience: 'Aux patients',
          points: [
            'Confort et autonomie à domicile grâce à un patch discret à poser et porter simplement.',
            'Moins de trajets mal coordonnés liés aux aléas de programmation.',
          ],
        },
        {
          index: '02',
          audience: 'Aux équipes soignantes',
          points: [
            'Un repère exploitable à temps pour l’oncologue, directement dans l’interface clinique.',
            'Une intégration pensée pour s’adapter au fonctionnement du service sans le désorganiser.',
          ],
        },
        {
          index: '03',
          audience: 'Aux établissements',
          points: [
            'Moins d’effets secondaires sévères et de réhospitalisations évitables.',
            'Une programmation plus fluide des séances en hôpital de jour.',
          ],
        },
      ],
    },
    about: {
      eyebrow: 'Qui sommes-nous',
      title: 'Qui sommes-nous',
      intro:
        "ONCORYTHM conçoit une solution de chronothérapie personnalisée en oncologie. Notre mission : aider les équipes soignantes à choisir le meilleur moment pour administrer les traitements anticancéreux existants, en tenant compte du rythme biologique de chaque patient. Nous ne développons pas de nouvelle molécule. Notre solution s'adresse aux établissements de santé.",
      valuesTitle: 'Nos valeurs',
      values: [
        {
          title: 'La décision reste médicale',
          body: "L'IA est une aide, jamais un substitut : l'oncologue définit le protocole et tranche chaque alerte.",
        },
        {
          title: 'Des recommandations explicables',
          body: 'Nous refusons la boîte noire : chaque recommandation doit pouvoir être comprise et discutée.',
        },
        {
          title: "Le patient d'abord",
          body: 'Un dispositif discret, confortable et simple, qui ne crée ni contrainte inutile ni anxiété.',
        },
        {
          title: 'Des données protégées',
          body: "Les données de santé sont sensibles : nous visons la conformité au RGPD, avec une interface hébergée sur les serveurs de l'établissement.",
        },
        {
          title: 'La rigueur scientifique',
          body: 'Nos bénéfices sont des objectifs à valider par des études cliniques, pas des promesses.',
        },
      ],
    },
    team: {
      eyebrow: 'Équipe',
      title: 'Notre équipe',
      members: [
        {
          initials: 'CF',
          name: 'Clara FARES',
          role: 'Équipe marketing, communication',
        },
        {
          initials: 'LA',
          name: 'Lilou ANSART',
          role: 'Responsable gestion de projet, analyse de données',
        },
        {
          initials: 'ZD',
          name: 'Zoé DEVILLERS',
          role: 'Responsable gestion de projet, secrétaire',
        },
        {
          initials: 'AN',
          name: 'Aichatou NDAO',
          role: 'Responsable données et analyse',
        },
        {
          initials: 'JJ',
          name: 'Jeanne JANAS',
          role: 'Responsable business developer en e-santé ; équipe marketing, communication',
        },
        {
          initials: 'MT',
          name: 'Marylou TARTARIN',
          role: 'Responsable ergonomie',
        },
        {
          initials: 'PD',
          name: 'Paul DUBUIS',
          role: 'Équipe marketing, porte-parole',
        },
        {
          initials: 'ST',
          name: 'Sana TARAFI',
          role: "Chef d'équipe marketing et communication",
        },
        {
          initials: 'SJ',
          name: 'Shahad JAWA',
          role: 'Responsable analyste statistique de données de santé',
        },
        {
          initials: 'IG',
          name: 'Issac GAMARDINE',
          role: 'Responsable qualité et gestion de risques',
        },
        {
          initials: 'JD',
          name: 'Julie DESMET',
          role: 'Responsable gestion de projet',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: "Échanger avec l'équipe ONCORYTHM",
      lead: "Vous représentez un établissement de santé, une équipe d'oncologie ou un investisseur ? Transmettez-nous votre demande via le formulaire ci-dessous.",
      healthNotice: 'Merci de ne communiquer aucune donnée de santé.',
      labels: {
        name: 'Nom',
        email: 'E-mail',
        facility: 'Établissement ou organisation',
        profile: 'Profil',
        subject: 'Objet',
        message: 'Message',
        consent:
          "J'accepte que mes données soient utilisées pour répondre à ma demande.",
      },
      placeholders: {
        name: 'Votre nom et prénom',
        email: 'nom@etablissement.fr',
        facility:
          'Hôpital, clinique, centre de lutte contre le cancer ou organisation',
        profileSelect: 'Sélectionner votre profil',
        subjectSelect: 'Sélectionner un objet',
        message: 'Précisez votre demande',
      },
      profileOptions: [
        { value: 'etablissement_sante', label: 'Établissement de santé' },
        { value: 'oncologue', label: 'Oncologue' },
        { value: 'investisseur', label: 'Investisseur' },
        { value: 'autre', label: 'Autre' },
      ],
      subjectOptions: [
        { value: 'demande_demonstration', label: 'Demande de démonstration' },
        { value: 'projet_pilote', label: 'Projet pilote' },
        { value: 'investissement', label: 'Investissement' },
        { value: 'autre', label: 'Autre' },
      ],
      errors: {
        missing: 'Merci de renseigner l’ensemble des champs obligatoires.',
        invalidEmail: 'Merci d’indiquer une adresse e-mail valide.',
        consentRequired:
          'Merci d’accepter l’utilisation de vos données pour traiter votre demande.',
        sendFailed:
          "L'envoi direct n'a pas abouti depuis cet environnement. Vous pouvez ouvrir votre messagerie via le lien ci-dessous pour finaliser l'envoi.",
      },
      submitButton: 'Envoyer le message',
      submittingButton: 'Envoi en cours...',
      successTitle: 'Votre message a bien été transmis',
      successBodyDirect:
        'Merci pour votre prise de contact. Notre équipe reviendra vers vous dans les meilleurs délais.',
      successBodyMailto:
        'Votre client de messagerie a été sollicité avec votre message pré-rempli. Si la fenêtre ne s’est pas ouverte automatiquement, utilisez le lien ci-dessous.',
      mailtoFallbackLink: 'Ouvrir mon client de messagerie',
      resetButton: 'Envoyer un autre message',
    },
    footer: {
      copyright: '© 2026 ONCORYTHM. Tous droits réservés.',
      formNotice:
        'Les informations saisies dans le formulaire servent uniquement à répondre à votre demande.',
    },
  },
  en: {
    meta: {
      title: 'ONCORYTHM — Administering treatment at the right time for each patient',
      description:
        'ONCORYTHM — A connected patch and an AI decision-support tool, serving oncologists.',
    },
    header: {
      logoAlt: 'ONCORYTHM Logo',
      primaryNav: [
        { label: 'The solution', href: '#solution' },
        { label: 'Care pathway', href: '#parcours' },
        { label: 'About us', href: '#qui-sommes-nous' },
        { label: 'Team', href: '#equipe' },
        { label: 'Contact', href: '#contact' },
      ],
      fullMenuNav: [
        { label: 'Home', href: '#accueil' },
        { label: 'The problem', href: '#probleme' },
        { label: 'The solution', href: '#solution' },
        { label: 'The 5-step pathway', href: '#parcours' },
        { label: 'Pilot indication', href: '#indication' },
        { label: 'Cancer in France in figures', href: '#chiffres' },
        { label: 'What ONCORYTHM brings', href: '#benefices' },
        { label: 'About us', href: '#qui-sommes-nous' },
        { label: 'Team', href: '#equipe' },
        { label: 'Contact', href: '#contact' },
      ],
      langAriaLabel: 'Language selector',
      menuLabel: 'Menu',
      navAriaPrimary: 'Main navigation',
      navAriaFull: 'Full page contents',
    },
    hero: {
      eyebrow: 'ONCORYTHM · Personalized chronotherapy in oncology',
      title: 'Administering treatment at the right time for each patient',
      subtitle:
        'A connected patch and an AI decision-support tool, serving oncologists.',
      ctaPrimary: 'Contact us',
      ctaSecondary: 'Discover the solution',
      cardTitle: 'Operating principles',
      cardSubtitle:
        'Designed for healthcare facilities, care teams, and patient comfort.',
      principles: [
        {
          title: 'For the patient: place, wear, live',
          description:
            'The patient places and wears the patch at home before the treatment cycle, without viewing any data.',
        },
        {
          title: 'For the facility: on-site web interface',
          description:
            "Installed on the hospital's or clinic's servers with integrated AI, for oncologists and the medical secretariat.",
        },
        {
          title: 'Medical decision preserved',
          description:
            'The oncologist defines the protocol and decides on every alert.',
        },
      ],
    },
    problem: {
      eyebrow: 'The problem',
      title: 'Scheduling driven by logistics rather than biology',
      lead: 'In practice, the injection time for an oncology treatment primarily reflects hospital organizational constraints.',
      cardTitle: 'What currently sets the administration time',
      constraints: [
        {
          number: '01',
          title: 'Day hospital and chairs',
          description:
            'Time slots are assigned based on ward occupancy and available chair turnover.',
        },
        {
          number: '02',
          title: 'Pharmacy preparation',
          description:
            'Schedules depend on preparation and delivery cycles for anticancer medications.',
        },
        {
          number: '03',
          title: 'Transport and patient flow',
          description:
            'Arrival and departure organization follows collective or individual transport constraints.',
        },
      ],
      highlightTitle:
        "What this organization overlooks: the patient's biological rhythm",
      highlightBody:
        "Biological rhythm is not the same for everyone. It varies from one patient to another, and also shifts from one cycle to the next in the same patient. Administering treatment without accounting for this variability deprives the care team of a useful individual benchmark.",
    },
    solution: {
      eyebrow: 'The solution',
      title:
        "Three complementary building blocks, from home to the facility's server",
      patch: {
        badge: '01 · Home-worn device',
        title: 'The patch',
        bodyBefore:
          'Worn at home before the treatment cycle, discreet and comfortable, built on a simple principle: ',
        motto: '"place, wear, live"',
        bodyAfter:
          '. The patient views no data: they place and wear the patch at home before the treatment cycle. It continuously measures skin temperature and several markers in the fluid beneath the skin (interstitial fluid).',
        measuresLabel: 'Continuously measured parameters:',
        measures: [
          'Skin temperature',
          'Interstitial glucose',
          'Interstitial lactate',
          'pH and electrolytes',
          'Inflammatory markers, e.g. IL-6',
        ],
        measuresNote:
          'Some markers (pH, electrolytes, inflammatory markers) are still under study and will only be kept if the sensors are reliable enough.',
        imageAlt: 'ONCORYTHM connected patch',
      },
      ai: {
        badge: '02 · Personalized analysis',
        title: 'The AI',
        body: "It compares the patient's measurements against their own baseline values, combines them with the tumor's biological profile and the prescribed drug, and proposes an adapted administration time window.",
      },
      interfaceBlock: {
        badge: '03 · On-site deployment',
        title: 'The clinical interface',
        body: "Web interface hosted directly on the hospital's or clinic's servers, with the AI integrated inside. It displays explainable recommendations to oncologists and the medical secretariat.",
      },
      keyMessage:
        'The oncologist defines the protocol and decides on every alert.',
      regulatoryLabel: 'Planned regulatory framework:',
      regulatoryBody:
        'The device will need to obtain medical CE marking (European MDR regulation) prior to any commercialization. Health data is governed by the GDPR, and the AI will have to comply with the European AI Act (explainability and clinical validation).',
    },
    pathway: {
      eyebrow: 'The pathway',
      title: 'A structured 5-step workflow',
      fiveSteps: [
        {
          number: '01',
          title: 'Initial medical assessment by the oncologist',
          detail: 'Definition of the protocol tailored to the patient.',
        },
        {
          number: '02',
          title: 'Wearing the patch before the cycle',
          detail: 'The patient places and wears the patch at home.',
        },
        {
          number: '03',
          title: 'Data retrieval',
          detail: "Transmission to the facility's interface.",
        },
        {
          number: '04',
          title: 'AI calculation',
          detail: 'Measurement analysis and time window proposal.',
        },
        {
          number: '05',
          title: 'Appointment scheduling',
          detail: 'Planning by the medical secretariat.',
        },
      ],
      circuitsTitle: 'Two circuits depending on how measurements evolve',
      circuitsSubtitle:
        "Routing between the two circuits is based on comparison with each patient's own baseline values.",
      habitual: {
        badge: 'Standard circuit',
        context:
          "When the patient's measurements remain within their usual baseline values.",
        steps: [
          {
            title: 'Data retrieval',
            description:
              "Patch measurements are transmitted to the facility's interface.",
          },
          {
            title: 'AI calculation',
            description:
              'The AI proposes an administration time window on the web interface.',
          },
          {
            title: 'Appointment scheduling',
            description:
              'The medical secretariat schedules appointments according to this window, within the protocol defined by the oncologist.',
          },
        ],
      },
      alert: {
        badge: 'Alert circuit',
        context:
          "When the patient's measurements fall outside their baseline thresholds.",
        steps: [
          {
            title: 'Data retrieval',
            description:
              "Patch measurements are transmitted to the facility's interface.",
          },
          {
            title: 'AI calculation',
            description:
              'The AI detects a departure from baseline thresholds and triggers an alert.',
          },
          {
            title: 'Review by the oncologist',
            description:
              'The oncologist reviews the alert and validates or dismisses it.',
          },
          {
            title: 'AI recalculation',
            description:
              'The AI recalculates appointments for other non-urgent patients of the day, removing slots validated for urgent cases.',
          },
          {
            title: 'Appointment scheduling',
            description: 'The medical secretariat schedules the appointments.',
          },
        ],
      },
      precisionLabel: 'Note on alerts:',
      precisionText:
        "An alert is triggered when a patient's measurements rise above or fall below their baseline thresholds, aiming to do so up to 24 hours in advance.",
      noteLabel: 'Note:',
      noteText: 'Estimates are updated at each cycle.',
    },
    indication: {
      eyebrow: 'Pilot indication',
      title: 'Pilot indication: BRCA-mutated cancers',
      intro:
        'Our initial target: cancers whose cells repair their DNA poorly, notably in cases of BRCA1 and BRCA2 gene mutations.',
      cards: [
        {
          title: 'BRCA genes',
          body: 'BRCA1 and BRCA2 are protective genes: they help cells repair their DNA. When they are mutated, this repair works less effectively.',
        },
        {
          title: 'A vulnerability in tumor cells',
          body: 'Already weakened, these cells rely more heavily on their remaining repair capacity. Certain treatments, such as PARP inhibitors or platinum-based chemotherapies, exploit this vulnerability.',
        },
        {
          title: 'Why timing matters',
          body: 'Cells do not divide at the same time of day. ONCORYTHM is studying whether choosing the time of administration can improve treatment tolerance.',
        },
      ],
      precision:
        'Concerned cancers: breast, prostate, ovarian, and pancreatic. The pilot indication may be expanded after validation.',
    },
    figures: {
      eyebrow: 'Epidemiological context',
      title: 'Cancer in France in figures',
      bigNumbers: [
        { value: '433,136', label: 'new cases in 2023' },
        { value: 'around 1,200', label: 'new cases per day' },
        { value: '387,440', label: 'patients receiving drug therapy in 2023' },
      ],
      barChartTitle: 'New cases of targeted cancers',
      barChartAria: 'New cases of targeted cancers',
      targetedCancers: [
        { name: 'Breast', cases: 61214, formatted: '61,214', year: '2023' },
        { name: 'Prostate', cases: 59885, formatted: '59,885', year: '2018' },
        { name: 'Pancreas', cases: 15991, formatted: '15,991', year: '2023' },
        { name: 'Ovary', cases: 5348, formatted: '5,348', year: '2023' },
      ],
      comparisonTitle:
        'World age-standardized incidence rate, all cancers, 2023',
      perUnit: 'per 100,000',
      incidenceRates: [
        { group: 'Men', value: 354.9, formatted: '354.9' },
        { group: 'Women', value: 274.0, formatted: '274.0' },
      ],
      prostateNote: 'Prostate: latest available data from 2018.',
      sourceText:
        'Source: French National Cancer Institute (INCa), Panorama des cancers en France.',
      europeTitle: 'In Europe',
      marketTitle: 'A potential market',
    },
    charts: {
      unavailable: 'Chart visual unavailable.',
      enlargeAria: 'Enlarge chart',
      closeAria: 'Close',
      items: {
        1: {
          title: 'Incidence of the four targeted cancers in France',
          caption:
            'Incidence of the four targeted cancer sites in France.',
        },
        2: {
          title: 'Distribution of the four cancers in Europe',
          caption:
            'Distribution of the four targeted cancer sites across Europe.',
        },
        3: {
          title: 'Patients concerned by anticancer treatments',
          caption:
            'Patients receiving anticancer drug treatments.',
        },
        4: {
          title: "ONCORYTHM's potential global market",
          caption: '',
        },
        5: {
          title: 'BRCA mutations in targeted cancers',
          caption: '',
        },
        6: {
          title: "ONCORYTHM's development goals",
          caption:
            'Development milestones and objectives for the ONCORYTHM device.',
        },
        7: {
          title: 'Severe adverse effects of chemotherapy',
          caption:
            'Challenges related to severe adverse effects during chemotherapy.',
        },
        8: {
          title: 'How does ONCORYTHM work?',
          caption:
            'How the connected patch, the AI, and the clinical interface work together.',
        },
        9: {
          title: 'Biological parameters monitored by the patch',
          caption:
            'Skin and interstitial parameters monitored by the patch.',
        },
      },
    },
    benefits: {
      eyebrow: 'Intended goals',
      title: 'What ONCORYTHM brings',
      lead: 'The contributions below represent the intended goals of the ONCORYTHM solution, without promising clinical outcomes at this stage.',
      cardTag: 'Intended goal',
      pillars: [
        {
          index: '01',
          audience: 'For patients',
          points: [
            'Comfort and autonomy at home thanks to a discreet patch that is simple to place and wear.',
            'Fewer poorly coordinated trips caused by scheduling disruptions.',
          ],
        },
        {
          index: '02',
          audience: 'For care teams',
          points: [
            'An actionable benchmark in time for the oncologist, directly within the clinical interface.',
            "Integration designed to fit the department's workflow without disrupting operations.",
          ],
        },
        {
          index: '03',
          audience: 'For healthcare facilities',
          points: [
            'Fewer severe side effects and avoidable rehospitalizations.',
            'Smoother scheduling of day hospital sessions.',
          ],
        },
      ],
    },
    about: {
      eyebrow: 'About us',
      title: 'About us',
      intro:
        "ONCORYTHM designs a personalized chronotherapy solution in oncology. Our mission: to help care teams choose the best time to administer existing anticancer treatments, taking into account each patient's biological rhythm. We do not develop new molecules. Our solution is aimed at healthcare facilities.",
      valuesTitle: 'Our values',
      values: [
        {
          title: 'The decision remains medical',
          body: 'AI is an aid, never a substitute: the oncologist defines the protocol and decides on every alert.',
        },
        {
          title: 'Explainable recommendations',
          body: 'We reject black-box systems: every recommendation must be understandable and open to discussion.',
        },
        {
          title: 'The patient first',
          body: 'A discreet, comfortable, and simple device that creates neither unnecessary constraints nor anxiety.',
        },
        {
          title: 'Protected data',
          body: "Health data is sensitive: we aim for GDPR compliance, with an interface hosted on the facility's servers.",
        },
        {
          title: 'Scientific rigor',
          body: 'Our benefits are goals to be validated through clinical studies, not promises.',
        },
      ],
    },
    team: {
      eyebrow: 'Team',
      title: 'Our team',
      members: [
        {
          initials: 'CF',
          name: 'Clara FARES',
          role: 'Marketing and communications team',
        },
        {
          initials: 'LA',
          name: 'Lilou ANSART',
          role: 'Project management lead, data analysis',
        },
        {
          initials: 'ZD',
          name: 'Zoé DEVILLERS',
          role: 'Project management lead, secretary',
        },
        {
          initials: 'AN',
          name: 'Aichatou NDAO',
          role: 'Data and analysis lead',
        },
        {
          initials: 'JJ',
          name: 'Jeanne JANAS',
          role: 'E-health business development lead; marketing and communications team',
        },
        {
          initials: 'MT',
          name: 'Marylou TARTARIN',
          role: 'Ergonomics lead',
        },
        {
          initials: 'PD',
          name: 'Paul DUBUIS',
          role: 'Marketing team, spokesperson',
        },
        {
          initials: 'ST',
          name: 'Sana TARAFI',
          role: 'Marketing and communications team lead',
        },
        {
          initials: 'SJ',
          name: 'Shahad JAWA',
          role: 'Health data statistical analyst lead',
        },
        {
          initials: 'IG',
          name: 'Issac GAMARDINE',
          role: 'Quality and risk management lead',
        },
        {
          initials: 'JD',
          name: 'Julie DESMET',
          role: 'Project management lead',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Connect with the ONCORYTHM team',
      lead: 'Do you represent a healthcare facility, an oncology team, or an investor? Send us your inquiry using the form below.',
      healthNotice: 'Please do not share any health data.',
      labels: {
        name: 'Name',
        email: 'Email',
        facility: 'Facility or organization',
        profile: 'Profile',
        subject: 'Subject',
        message: 'Message',
        consent: 'I agree that my data may be used to respond to my request.',
      },
      placeholders: {
        name: 'Your full name',
        email: 'name@facility.org',
        facility: 'Hospital, clinic, cancer center, or organization',
        profileSelect: 'Select your profile',
        subjectSelect: 'Select a subject',
        message: 'Specify your inquiry',
      },
      profileOptions: [
        { value: 'etablissement_sante', label: 'Healthcare facility' },
        { value: 'oncologue', label: 'Oncologist' },
        { value: 'investisseur', label: 'Investor' },
        { value: 'autre', label: 'Other' },
      ],
      subjectOptions: [
        { value: 'demande_demonstration', label: 'Demonstration request' },
        { value: 'projet_pilote', label: 'Pilot project' },
        { value: 'investissement', label: 'Investment' },
        { value: 'autre', label: 'Other' },
      ],
      errors: {
        missing: 'Please fill in all required fields.',
        invalidEmail: 'Please enter a valid email address.',
        consentRequired:
          'Please agree to the use of your data to process your request.',
        sendFailed:
          'Direct sending could not be completed from this environment. You can open your email client via the link below to complete sending.',
      },
      submitButton: 'Send message',
      submittingButton: 'Sending...',
      successTitle: 'Your message has been submitted',
      successBodyDirect:
        'Thank you for reaching out. Our team will get back to you shortly.',
      successBodyMailto:
        'Your email client has been opened with your pre-filled message. If no window opened automatically, please use the link below.',
      mailtoFallbackLink: 'Open my email client',
      resetButton: 'Send another message',
    },
    footer: {
      copyright: '© 2026 ONCORYTHM. All rights reserved.',
      formNotice:
        'The information entered in the form is used only to answer your request.',
    },
  },
};

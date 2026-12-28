/**
 * Pages juridiques en français : politique de confidentialité, conditions d’utilisation,
 * politique relative aux témoins, accessibilité. Même structure exacte que legal-en.js.
 *
 * ÉBAUCHES À FAIRE RÉVISER par un juriste (et par un traducteur professionnel) : voir LEGAL-REVIEW.md.
 */

import en from './legal-en.js';

export default {
  version: en.version,
  updatedLabel: 'Dernière mise à jour :',
  updatedDate: '28 décembre 2026',
  footerLabel: 'Mentions juridiques',
  links: [
    { href: '/privacy', label: 'Confidentialité' },
    { href: '/terms', label: 'Conditions d’utilisation' },
    { href: '/cookies', label: 'Témoins (cookies)' },
    { href: '/accessibility', label: 'Accessibilité' },
  ],
  tocLabel: 'Sur cette page',
  consent: {
    title: 'Témoins',
    text: 'Avec votre permission, nous utilisons des témoins de Google Analytics pour comprendre comment les visiteurs utilisent ce site, afin de l’améliorer. Ils restent désactivés si vous ne les acceptez pas, et vous pouvez modifier votre choix en tout temps.',
    accept: 'Accepter',
    refuse: 'Refuser',
    policyLink: 'Politique relative aux témoins',
    settings: 'Paramètres des témoins',
  },

  privacy: {
    meta: {
      title: 'Politique de confidentialité',
      description:
        'Les renseignements personnels que Conseils Verax recueille par son site Web, pourquoi, comment ils sont protégés et quels sont vos droits.',
    },
    title: 'Politique de confidentialité',
    intro: [
      'Conseils Verax inc. (« Conseils Verax », « nous ») respecte votre vie privée. Cette politique explique, en termes simples, quels renseignements personnels nous recueillons par ce site Web, pourquoi nous les recueillons, comment nous les protégeons et quels sont vos droits.',
      'Elle vise à respecter la Loi sur la protection des renseignements personnels dans le secteur privé du Québec et la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE) du Canada.',
    ],
    sections: [
      {
        id: 'responsible',
        heading: 'Qui est responsable',
        body: [
          'Conseils Verax inc. est responsable des renseignements personnels qu’elle recueille. La personne responsable de la protection des renseignements personnels est notre fondateur.',
          'Pour toute question, demande ou plainte concernant vos renseignements personnels, écrivez à [[email]] ou téléphonez au [[phone]].',
        ],
      },
      {
        id: 'collect',
        heading: 'Ce que nous recueillons',
        body: [
          {
            list: [
              'Lorsque vous nous envoyez un message : vos prénom et nom, votre adresse courriel et votre langue de préférence, ainsi que, si vous choisissez de les indiquer, votre type de client, le service qui vous intéresse et votre message.',
              'Lorsque vous réservez une consultation : vos prénom et nom, votre adresse courriel, la date et l’heure choisies, votre préférence pour un appel téléphonique ou vidéo, votre numéro de téléphone (pour un appel téléphonique seulement) et tout ce que vous choisissez de nous indiquer à l’avance.',
              'Lorsque vous visitez le site : comme tout site Web, notre serveur reçoit des renseignements techniques, comme votre adresse IP et le type de navigateur utilisé. Nous utilisons votre adresse IP pour choisir la langue du site et pour protéger nos formulaires et notre accès d’administration contre les abus (par exemple, en limitant le nombre de messages ou de réservations envoyés à partir d’une même connexion). À cette fin de protection, nous la conservons au plus deux jours. Notre hébergeur peut conserver des journaux de serveur à des fins de sécurité.',
              {
                requires: 'analytics',
                text: 'Si vous acceptez les témoins analytiques : la façon dont vous utilisez le site (pages consultées, temps passé, localisation approximative par ville, type d’appareil et de navigateur), recueillie par Google Analytics.',
              },
            ],
          },
          'Nous ne demandons que ce qui est nécessaire. N’envoyez pas de renseignements sensibles par le site, comme votre numéro d’assurance sociale, vos numéros de compte bancaire ou vos documents fiscaux. Si nous travaillons ensemble, nous vous indiquerons comment nous les transmettre de façon sécuritaire.',
        ],
      },
      {
        id: 'use',
        heading: 'Pourquoi nous les utilisons',
        body: [
          {
            list: [
              'Pour répondre à votre message.',
              'Pour planifier votre consultation, vous envoyer la confirmation, l’invitation de calendrier et tout avis de modification ou d’annulation, et préparer la rencontre.',
              'Pour protéger le site et ses formulaires contre le pourriel et les abus.',
              { requires: 'analytics', text: 'Avec votre consentement, pour mesurer l’utilisation du site afin de l’améliorer.' },
              'Pour respecter nos obligations légales.',
            ],
          },
          'Nous n’utilisons pas vos renseignements à d’autres fins sans votre consentement. Nous ne les vendons pas, ne les louons pas et ne les utilisons pas à des fins publicitaires, et nous n’envoyons pas d’infolettre.',
        ],
      },
      {
        id: 'consent',
        heading: 'Votre consentement',
        body: [
          'Avant que vous nous envoyiez un message ou réserviez une consultation, nous vous demandons votre consentement pour utiliser vos renseignements à ces fins. Vous pouvez retirer votre consentement en tout temps en écrivant à [[email]]. Nous cesserons alors d’utiliser vos renseignements, sauf si la loi nous oblige à les conserver. Le retrait de votre consentement peut nous empêcher de vous répondre ou de tenir la consultation.',
          'Ce site ne s’adresse pas aux enfants de moins de 14 ans. Nous ne recueillons pas sciemment leurs renseignements sans le consentement du titulaire de l’autorité parentale ou du tuteur.',
        ],
      },
      {
        id: 'language-location',
        heading: 'Langue et localisation',
        body: [
          'Pour afficher le français en premier aux visiteurs du Québec, notre serveur compare votre adresse IP à une liste de plages d’adresses Internet du Québec (données de DB-IP). Cette vérification se fait sur notre propre serveur, ne donne qu’un résultat approximatif (si vous semblez être au Québec), n’est pas liée à votre identité et n’est ni conservée ni communiquée.',
          [
            'Dès que vous choisissez une langue avec le bouton « Français / English », nous mémorisons votre choix dans un témoin et n’utilisons plus votre adresse IP à cette fin. Consultez notre ',
            { href: '/cookies', text: 'politique relative aux témoins' },
            '.',
          ],
        ],
      },
      {
        id: 'access',
        heading: 'Qui y a accès',
        body: [
          'Seul Conseils Verax a accès à vos renseignements. Pour exploiter ce site, nous faisons appel à des fournisseurs de services : Hostinger, qui héberge le site et sa base de données, et Microsoft, qui fournit notre courriel, notre calendrier et Microsoft Teams pour les consultations vidéo. Nos fournisseurs ne peuvent utiliser vos renseignements que pour nous fournir leurs services.',
          'Certains serveurs de nos fournisseurs peuvent être situés à l’extérieur du Québec. Avant que vos renseignements soient conservés ou traités à l’extérieur du Québec, nous évaluons les facteurs relatifs à la vie privée, comme l’exige la loi, et nous nous assurons qu’ils bénéficient d’une protection adéquate, notamment au moyen de clauses contractuelles.',
          {
            requires: 'analytics',
            p: 'Si vous acceptez les témoins analytiques, Google LLC nous fournit Google Analytics et traite les statistiques sur des serveurs qui peuvent être situés à l’extérieur du Québec, notamment aux États-Unis. Nous avons désactivé les fonctions publicitaires de Google (Google Signals et la personnalisation des annonces), et Google Analytics ne nous communique ni votre nom ni vos coordonnées.',
          },
          'Nous ne communiquons vos renseignements à personne d’autre, sauf si la loi l’exige.',
        ],
      },
      {
        id: 'retention',
        heading: 'Combien de temps nous les conservons',
        body: [
          'Nous conservons vos renseignements personnels pendant la plus longue des périodes suivantes :',
          {
            list: [
              'le temps nécessaire aux fins pour lesquelles ils ont été recueillis, par exemple pour vous répondre, tenir votre consultation ou vous fournir nos services;',
              'toute durée de conservation exigée par la loi ou par les normes professionnelles qui s’appliquent à nous;',
              'la période pendant laquelle une réclamation, une plainte ou une enquête pourrait survenir en lien avec nos échanges ou nos services;',
              'la période prévue par nos pratiques internes de conservation, qui peut varier selon le type de renseignements.',
            ],
          },
          'Lorsqu’ils ne sont plus nécessaires, nous les détruisons ou les anonymisons. Les copies conservées dans nos sauvegardes sont détruites selon le cycle normal de ces sauvegardes.',
        ],
      },
      {
        id: 'security',
        heading: 'Comment nous les protégeons',
        body: [
          {
            list: [
              'Toutes les communications avec le site sont chiffrées (HTTPS).',
              'L’accès à la base de données et à l’espace d’administration du cabinet est restreint et protégé par un mot de passe, un verrouillage automatique après des tentatives infructueuses répétées et une vérification en deux étapes facultative.',
              'Le lien d’annulation d’une réservation contient un code à usage unique que nous conservons uniquement sous forme d’empreinte (hachage), jamais sous forme lisible.',
              'Nous recueillons le moins de renseignements possible.',
            ],
          },
          'Si un incident de confidentialité touchant vos renseignements personnels présente un risque de préjudice sérieux, nous vous en aviserons, ainsi que la Commission d’accès à l’information du Québec, comme l’exige la loi. Nous tenons un registre des incidents de confidentialité.',
        ],
      },
      {
        id: 'rights',
        heading: 'Vos droits',
        body: [
          'Vous avez le droit :',
          {
            list: [
              'de savoir si nous détenons des renseignements personnels à votre sujet et d’y avoir accès;',
              'de les faire rectifier s’ils sont inexacts, incomplets ou équivoques;',
              'de retirer votre consentement;',
              'de nous demander de cesser de les diffuser ou de les désindexer lorsque la loi le permet;',
              'de recevoir les renseignements que vous nous avez fournis dans un format technologique structuré et couramment utilisé.',
            ],
          },
          'Nous ne prenons aucune décision vous concernant fondée exclusivement sur un traitement automatisé.',
          'Pour exercer vos droits, écrivez à [[email]]. Nous vous répondrons dans un délai de 30 jours. Nous pourrions vous demander de confirmer votre identité avant de vous donner accès à des renseignements personnels.',
          'Si vous n’êtes pas satisfait de notre réponse, vous pouvez vous adresser à la Commission d’accès à l’information du Québec (cai.gouv.qc.ca) ou au Commissariat à la protection de la vie privée du Canada (priv.gc.ca).',
        ],
      },
      {
        id: 'changes',
        heading: 'Modifications de cette politique',
        body: ['Nous pouvons mettre à jour cette politique. La date en haut de cette page indique sa dernière modification.'],
      },
    ],
  },

  terms: {
    meta: {
      title: 'Conditions d’utilisation',
      description: 'Les conditions qui s’appliquent à l’utilisation du site Web de Conseils Verax.',
    },
    title: 'Conditions d’utilisation',
    intro: [
      'Les présentes conditions s’appliquent à votre utilisation de conseilsverax.ca (le « site »), exploité par Conseils Verax inc. En utilisant le site, vous les acceptez. Si vous ne les acceptez pas, veuillez ne pas utiliser le site.',
    ],
    sections: [
      {
        id: 'information',
        heading: 'Information générale, et non des conseils',
        body: [
          'Le contenu de ce site est de l’information générale. Il ne constitue pas un conseil comptable, fiscal, juridique ou financier et ne tient pas compte de votre situation. N’agissez pas sur cette base sans obtenir des conseils adaptés à votre situation. Les règles fiscales changent souvent, et l’information du site peut ne pas refléter les changements les plus récents.',
        ],
      },
      {
        id: 'relationship',
        heading: 'Aucune relation client sans entente écrite',
        body: [
          'Le fait d’envoyer un message, de réserver une consultation ou d’assister à une consultation gratuite ne fait pas de vous un client. Un mandat ne commence qu’une fois que nous avons convenu ensemble, par écrit, de sa portée, de son échéancier et des honoraires. Ne nous envoyez pas de documents confidentiels avant ce moment.',
        ],
      },
      {
        id: 'booking',
        heading: 'Réservation d’une consultation',
        body: [
          'La première consultation est gratuite, dure environ 30 minutes et se tient par téléphone ou en vidéo. Les réservations dépendent des disponibilités. Vous pouvez annuler au moyen du lien figurant dans votre courriel de confirmation. Si nous devons annuler ou déplacer une consultation, nous vous en informerons dès que possible.',
        ],
      },
      {
        id: 'use',
        heading: 'Utilisation acceptable',
        body: [
          'Vous vous engagez à ne pas utiliser le site à des fins illégales, à ne pas nuire à son fonctionnement ou à sa sécurité, à ne pas envoyer de soumissions automatisées ou en masse et à ne pas usurper l’identité d’une autre personne.',
        ],
      },
      {
        id: 'ip',
        heading: 'Propriété intellectuelle',
        body: [
          'Le contenu du site, notamment ses textes, le nom Conseils Verax, le logo du niveau, la conception et les éléments graphiques, appartient à Conseils Verax inc. ou est utilisé sous licence, et est protégé par le droit d’auteur et d’autres lois. Vous pouvez consulter et imprimer les pages pour votre usage personnel. Toute autre utilisation exige notre autorisation écrite.',
        ],
      },
      {
        id: 'links',
        heading: 'Liens vers d’autres sites',
        body: ['Le site peut contenir des liens vers d’autres sites Web. Nous ne sommes pas responsables de leur contenu ni de leurs pratiques en matière de vie privée.'],
      },
      {
        id: 'liability',
        heading: 'Exactitude, disponibilité et responsabilité',
        body: [
          'Nous faisons de notre mieux pour que le site soit exact et disponible, mais nous ne pouvons garantir qu’il est exempt d’erreurs ni qu’il est toujours accessible.',
          'Dans la mesure permise par la loi, Conseils Verax n’est pas responsable des dommages découlant de l’utilisation du site ou de son information générale. Rien dans les présentes conditions ne limite les droits que la loi vous accorde, notamment en vertu de la Loi sur la protection du consommateur du Québec, ni une responsabilité qui ne peut être exclue par la loi.',
        ],
      },
      {
        id: 'privacy',
        heading: 'Vie privée',
        body: [
          [
            'La façon dont nous traitons les renseignements personnels est expliquée dans notre ',
            { href: '/privacy', text: 'politique de confidentialité' },
            ' et notre ',
            { href: '/cookies', text: 'politique relative aux témoins' },
            '.',
          ],
        ],
      },
      {
        id: 'law',
        heading: 'Droit applicable',
        body: [
          'Les présentes conditions sont régies par les lois du Québec et les lois fédérales du Canada qui s’y appliquent. Sous réserve des droits dont vous bénéficiez à titre de consommateur, tout différend sera soumis aux tribunaux du district judiciaire de Montréal.',
          'Les présentes conditions sont offertes en français et en anglais. En cas de divergence, la version française prévaut.',
        ],
      },
      {
        id: 'changes',
        heading: 'Modifications',
        body: ['Nous pouvons mettre à jour ces conditions. La date en haut de cette page indique leur dernière modification.'],
      },
    ],
  },

  cookies: {
    meta: {
      title: 'Politique relative aux témoins',
      description: 'Les témoins (cookies) utilisés par le site Web de Conseils Verax, et comment les contrôler.',
    },
    title: 'Politique relative aux témoins (cookies)',
    intro: [
      'Un témoin (cookie) est un petit fichier texte qu’un site Web enregistre dans votre navigateur. Ce site en utilise le moins possible.',
    ],
    sections: [
      {
        id: 'used',
        heading: 'Les témoins que nous utilisons',
        body: [
          {
            table: {
              head: ['Nom', 'Rôle', 'Conservé', 'Type'],
              rows: [
                [
                  'lang',
                  'Mémorise la langue choisie avec le bouton « Français / English ». Il n’est enregistré que lorsque vous cliquez sur ce bouton.',
                  '1 an',
                  'Fonctionnel, déposé par ce site',
                ],
                [
                  'verax_admin',
                  'Garde l’administrateur du cabinet connecté à l’espace d’administration. Il n’est jamais enregistré pour les visiteurs.',
                  '8 heures',
                  'Strictement nécessaire, déposé par ce site',
                ],
              ],
            },
          },
          {
            requires: 'analytics',
            table: {
              head: ['Nom', 'Rôle', 'Conservé', 'Type'],
              rows: [
                [
                  'consent',
                  'Mémorise si vous avez accepté ou refusé les témoins analytiques, pour ne pas vous le redemander à chaque page.',
                  '6 mois',
                  'Fonctionnel, déposé par ce site',
                ],
                ['_ga', 'Distingue les visiteurs pour que Google Analytics puisse compter les visites. Enregistré seulement si vous acceptez.', '13 mois', 'Analytique, déposé par Google Analytics'],
                ['_ga_<ID>', 'Suit la visite en cours pour Google Analytics. Enregistré seulement si vous acceptez.', '13 mois', 'Analytique, déposé par Google Analytics'],
              ],
            },
          },
        ],
      },
      {
        id: 'not-used',
        requires: 'no-analytics',
        heading: 'Ce que nous n’utilisons pas',
        body: [
          'Nous n’utilisons aucun témoin publicitaire, analytique, de médias sociaux ou de suivi, ni aucun script de tiers qui dépose des témoins. Nos polices de caractères sont servies par notre propre site.',
        ],
      },
      {
        id: 'not-used-ga',
        requires: 'analytics',
        heading: 'Ce que nous n’utilisons pas',
        body: [
          'Nous n’utilisons aucun témoin publicitaire, de médias sociaux ou de suivi autre que ceux de Google Analytics, qui restent désactivés si vous ne les acceptez pas. Ses fonctions publicitaires (Google Signals et la personnalisation des annonces) sont désactivées.',
        ],
      },
      {
        id: 'choice',
        requires: 'analytics',
        heading: 'Votre choix',
        body: [
          'Lors de votre première visite, nous vous demandons si vous acceptez les témoins analytiques. Tant que vous ne les acceptez pas, Google Analytics n’est pas chargé et ne dépose aucun témoin.',
          'Vous pouvez modifier votre choix en tout temps avec le lien « Paramètres des témoins » au bas de chaque page. Si vous retirez votre consentement, nous cessons les mesures analytiques et supprimons leurs témoins.',
        ],
      },
      {
        id: 'no-banner',
        requires: 'no-analytics',
        heading: 'Pourquoi il n’y a pas de bandeau sur les témoins',
        body: [
          'Nos seuls témoins sont nécessaires à une fonction que vous demandez (mémoriser votre langue) ou à la connexion du cabinet lui-même. Ils ne permettent pas de vous identifier, de vous localiser ni d’effectuer un profilage; c’est pourquoi nous ne demandons pas votre consentement avant de les utiliser.',
          'Si nous ajoutons un jour d’autres témoins, comme des témoins analytiques, ils resteront désactivés tant que vous ne les aurez pas acceptés.',
        ],
      },
      {
        id: 'manage',
        heading: 'Gérer les témoins',
        body: [
          'Vous pouvez supprimer ou bloquer les témoins dans les paramètres de votre navigateur. Si vous bloquez le témoin de langue, le site fonctionne quand même; il ne mémorise simplement pas votre choix.',
          [
            'Pour les autres renseignements que reçoit notre serveur, consultez notre ',
            { href: '/privacy', text: 'politique de confidentialité' },
            '.',
          ],
        ],
      },
    ],
  },

  accessibility: {
    meta: {
      title: 'Accessibilité',
      description: 'Comment le site Web de Conseils Verax est rendu accessible et comment nous signaler un problème.',
    },
    title: 'Accessibilité',
    intro: [
      'Nous voulons que tout le monde puisse utiliser ce site, y compris les personnes qui utilisent un lecteur d’écran, le clavier, un agrandisseur d’écran ou la commande vocale.',
    ],
    sections: [
      {
        id: 'standard',
        heading: 'Notre norme',
        body: ['Nous visons la conformité aux Règles pour l’accessibilité des contenus Web (WCAG) 2.2, niveau AA.'],
      },
      {
        id: 'measures',
        heading: 'Ce que nous faisons',
        body: [
          {
            list: [
              'Le texte et les commandes présentent un contraste de couleurs suffisant.',
              'Tout peut être utilisé au clavier seulement, avec un indicateur de focus visible.',
              'Les champs de formulaire ont des étiquettes, et les messages d’erreur sont liés au champ concerné.',
              'Les pages sont organisées avec des titres et des repères, et un lien permet de passer directement au contenu principal.',
              'Le site fonctionne avec un zoom de 400 % et sur les petits écrans, sans défilement horizontal.',
              'Les animations s’arrêtent lorsque votre appareil demande de réduire les animations.',
              'Chaque page indique sa langue, pour que les lecteurs d’écran prononcent correctement le français et l’anglais.',
            ],
          },
        ],
      },
      {
        id: 'testing',
        heading: 'Comment nous vérifions',
        body: [
          'Nous testons chaque page avec des outils de vérification automatisés (axe) sur des formats d’écran d’ordinateur, de tablette et de téléphone, et nous vérifions l’utilisation au clavier manuellement. Le site n’a pas encore été évalué par un auditeur indépendant en accessibilité ni par des personnes en situation de handicap.',
        ],
      },
      {
        id: 'feedback',
        heading: 'Signalez-nous un problème',
        body: [
          'Si un élément du site est difficile à utiliser, dites-le-nous à [[email]] ou au [[phone]]. Nous vous répondrons d’ici [[responseTime]] et, entre-temps, nous vous fournirons l’information ou le service d’une autre façon.',
        ],
      },
    ],
  },
};

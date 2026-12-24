import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * French (tu, as in the game), in the game's own vocabulary: tourelle, pillard, colline,
 * vague, cœurs, pièces, gemmes, gardien, classement, indice.
 */
const fr: Dictionary = {
  site: {
    tagline: "Des jeux qui valent bien de rater son arrêt.",
    description: `${site.company} est un studio indépendant de jeux mobiles. La maison de ${gemfire.name}, le jeu de match-3 et de tower defense où chaque alignement fait tirer une tourelle, et de ${beatBash.name}, le jeu d'arcade rythmique aux couleurs néon.`,
    keywords: [
      "studio de jeux mobiles",
      "jeu de match-3",
      "tower defense",
      "jeu de rythme",
      "jeux mobiles",
      "studio indépendant",
    ],
    ogAlt: `${site.company}. Des jeux qui valent bien de rater son arrêt.`,
    skip: "Aller au contenu",
  },

  nav: {
    main: "Principal",
    home: `Accueil ${site.company}`,
    games: "Jeux",
    studio: "Studio",
    support: "Aide",
    privacy: "Confidentialité",
    terms: "Conditions",
    deleteData: "Supprimer tes données",
    credits: "Crédits",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
  },

  clip: {
    play: "Lire",
    pause: "Mettre en pause",
  },

  footer: {
    blurb:
      "Un studio indépendant de jeux mobiles. Nous faisons de petits jeux bruyants, avec de vraies mécaniques sous les paillettes, et nous les publions nous-mêmes.",
    studio: "Studio",
    smallPrint: "Les petites lignes",
    copyright: (year: number) =>
      `© ${year} ${site.entity}, sous le nom commercial ${site.company}. ${gemfire.name}, ${beatBash.name} et leurs illustrations sont la propriété de ${site.company}.`,
  },

  suggest: {
    text: "Cette page existe aussi en français.",
    action: "Lire en français",
    dismiss: "Fermer",
  },

  legal: {
    lastUpdated: "Dernière mise à jour :",
    inShort: "En bref",
    translated:
      "Ceci est une traduction de l'original anglais. En cas de différence entre les deux, c'est le texte anglais qui s'applique.",
    original: "Lire l'original en anglais",
  },

  mail: {
    support: "Aide",
    privacy: "Demande de confidentialité",
    child: "Confidentialité des enfants",
    terms: "Question sur les conditions",
    security: "Sécurité",
    deleteAccount: "Supprimer mon compte",
    deleteSome: "Supprimer une partie de mes données",
  },

  store: {
    comingSoon: "Bientôt sur Google Play et l'App Store",
    googlePlay: "Disponible sur Google Play",
    appStore: "Télécharger dans l'App Store",
  },

  notFound: {
    meta: "Page introuvable",
    title: "Ce n'est pas ton arrêt.",
    body: "Il n'y a rien à cette adresse. La ligne repart dans l'autre sens.",
    home: "Retour au studio",
  },

  home: {
    hero: {
      title: "Des jeux qui valent bien de rater son arrêt.",
      body: `${site.company} est un petit studio indépendant qui crée des jeux pour le téléphone que tu as en poche. Il y en a deux pour l'instant : ${gemfire.name}, où aligner des gemmes fait tirer les tourelles, et ${beatBash.name}, où chaque atterrissage joue le morceau.`,
    },
    games: {
      view: "Voir le jeu",
      gemfire: {
        alt: `Illustration de ${gemfire.name} : quatre tourelles sur le rempart d'un château tirent sur une armée de squelettes au-dessus d'un plateau de gemmes.`,
        status: "Disponible sur Android et iOS",
      },
      beatBash: {
        alt: `Illustration de ${beatBash.name} : le logo du jeu à côté d'une tour néon, un cube lumineux qui saute de marche en marche.`,
        status: "Disponible sur Android",
      },
      nextTitle: "Le prochain",
      nextBody: `Tout ce que nous apprenons avec ${gemfire.name} et ${beatBash.name} servira aux jeux suivants. Quand il y aura quelque chose qui vaut la peine d'être montré, il apparaîtra ici en premier.`,
    },
    studio: {
      title: rich("Petite équipe. ", { hl: "Grosses explosions." }),
      body: `${site.company} est un studio indépendant basé à ${placeName("fr")}. Nous faisons des jeux mobiles comme nous aimerions qu'on en fasse plus souvent : mécaniquement honnêtes, généreux envers les joueurs, et finis.`,
      pillars: {
        mechanics: {
          title: "La mécanique d'abord",
          body: "Un jeu doit être intéressant avec les effets de particules coupés. Nous testons la règle avant de dessiner la moindre gemme, et si la règle n'est pas amusante sur une grille grise, elle ne sort pas.",
        },
        thumb: {
          title: "Le respect du pouce",
          body: "Des parties courtes, de grands boutons, et rien d'important caché derrière un minuteur. Un jeu mobile se joue dans le bus. Il doit être génial dans le bus.",
        },
        phone: {
          title: "Tourne sur ton téléphone actuel",
          body: "Nous développons pour des appareils de plusieurs années et nous les testons en premier. Si un niveau tourne mal sur ton téléphone, c'est un bug de notre côté, pas une exigence du tien.",
        },
        self: {
          title: "Publié par nous, répondu par nous",
          body: "Aucun éditeur entre toi et nous. Les personnes qui font le jeu lisent aussi la boîte d'aide, et un bug signalé par un joueur est corrigé par la personne qui a écrit le code.",
        },
      },
    },
    contact: {
      title: rich("Dis bonjour. ", { hl: "Nous lisons tout." }),
      body: "Joueurs, presse, plateformes et partenaires écrivent tous à la même adresse. Les questions d'aide reçoivent une réponse en un ou deux jours.",
      support: "Aide aux joueurs",
    },
  },

  gemfire: {
    genre: "Match-3 et tower defense",
    pitch: "Aligne des gemmes. Fais tirer les tourelles. Tiens le rempart.",
    description: `${gemfire.name} est un jeu de match-3 et de tower defense. Chaque alignement fait tirer la tourelle de la même couleur sur la horde qui marche vers ton rempart. Repousse les vagues, choisis tes quatre tourelles et vois combien de temps tu tiens.`,
    ogAlt: `${gemfire.name} : des tourelles sur le rempart d'un château tirent sur une horde de squelettes au-dessus d'un plateau de gemmes.`,
    hero: {
      body: "Un plateau de match-3 boulonné au rempart d'un château. Aligne trois gemmes et la tourelle de cette couleur ouvre le feu sur les pillards qui descendent la colline. Tiens le rempart, améliore ton arsenal et passe au chapitre suivant.",
      chips: ["Gratuit", "Android 8.0+", "iOS 15+", "Jouable hors ligne", "Aucune pub imposée"],
      stats: ["niveaux", "tourelles à débloquer", "compagnons à rencontrer", "pubs imposées"],
    },
    play: {
      title: rich("Aligne. Renforce. ", { hl: "Défends." }),
      body: "Un plateau, un rempart, et une colline pleine de choses qui veulent la descendre. Chaque alignement est un tir.",
      steps: {
        match: {
          title: "Aligne",
          body: "Fais glisser une gemme sur sa voisine. Aligne-en trois de la même couleur et la tourelle de cette couleur se remplit d'énergie. Plus la ligne est longue, plus il y a d'énergie. Aligne la couleur qui arrive.",
        },
        power: {
          title: "Renforce",
          body: "Les gemmes achètent des tourelles plus fortes, et le rouage lâché par un pillard en améliore une en plein combat. Les pots de feu, les soins et les recharges retournent une mauvaise vague, et on peut toucher une tourelle pleine pour tout lâcher d'un coup.",
        },
        defend: {
          title: "Défends",
          body: "Les pillards descendent la colline en temps réel. Un tir fait plus mal quand il touche un pillard de sa couleur. Laisse-les passer et ils brisent ton rempart.",
        },
      },
    },
    arsenal: {
      title: rich("Trente tourelles. ", { hl: "Tu en alignes quatre." }),
      body: "Chaque tourelle a son effet : elle brûle, ralentit, étourdit, enchaîne. Elles s'achètent par couleur et s'améliorent jusqu'à cinq étoiles. Les dix dernières sont légendaires, n'ont pas de couleur et tirent sur tout.",
      kit: "Le sac",
      charms: "Talismans du plateau",
      charmNotes: {
        prism: "Une gemme arc-en-ciel. Elle compte comme la couleur avec laquelle tu l'alignes.",
        lance: "Vide toute sa ligne et toute sa colonne d'un seul coup.",
        stormglass: "Toute la ligne de tourelles tire sur tout ce qui est sur la colline.",
      },
    },
    campaign: {
      title: rich("Seize chapitres. ", { hl: "Puis des vagues sans fin." }),
      body: "Chaque chapitre a sa carte, ses pillards et ses boss aux portes. Et pour une partie sans ligne d'arrivée, il y a deux autres façons de jouer.",
    },
    companions: {
      title: "Trente et un amis, un à la fois.",
      body: "Monarch est avec toi dès la première bataille. Les autres te rejoignent au fil du jeu, et celui que tu choisis te représente dans les classements.",
    },
    promises: {
      title: rich("Six choses que ", { hl: "nous ne ferons pas." }),
      list: {
        ads: {
          title: "Aucune pub imposée",
          body: "Pas de pub entre les niveaux, pas de bannières. Chaque vidéo du jeu est une vidéo que tu choisis de regarder en touchant un bouton, contre des cœurs, des pièces ou un indice, et chacune a une limite quotidienne.",
        },
        offline: {
          title: "Jouable sans réseau",
          body: "Chaque siège tourne sur ton téléphone en mode avion. Le classement, la boutique et les vidéos récompensées ont besoin d'une connexion ; le jeu, non.",
        },
        save: {
          title: "Ta sauvegarde sur nos serveurs",
          body: "La progression est sauvegardée dans le cloud dès le premier lancement, sous un compte anonyme. Connecte-toi avec Google ou Apple et elle survit à un téléphone perdu ou remplacé.",
        },
        grind: {
          title: "Rien qui force à payer",
          body: "Chaque niveau peut être terminé sans rien dépenser. Les pièces et les gemmes se gagnent sur le rempart ; les acheter fait gagner du temps, pas la fin du jeu.",
        },
        chat: {
          title: "Pas de chat, pas d'inconnus",
          body: "Pas de messagerie, et aucun moyen pour les joueurs de se contacter. La seule chose que les autres voient, c'est ton nom de gardien et ton score au classement, et un seul geste suffit à les cacher.",
        },
        phone: {
          title: "Tourne sur ton téléphone actuel",
          body: "Android 8.0 ou iOS 15 et plus. Conçu et testé d'abord sur des téléphones de plusieurs années, parce que c'est ce que la plupart des gens ont.",
        },
      },
    },
    faq: {
      title: rich("Les réponses ", { hl: "courtes." }),
      body: rich(
        "Les longues, et celles sur les achats et les comptes, sont sur la ",
        { link: "page d'aide", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Est-ce que c'est payant ?",
          a: `Non. ${gemfire.name} est gratuit, et chaque niveau peut être terminé sans rien dépenser. Il existe des achats facultatifs de pièces, de gemmes et de plus grandes fioles de cœurs pour ceux qui veulent avancer plus vite.`,
        },
        {
          q: "Y a-t-il des pubs ?",
          a: "Seulement celles que tu choisis. Pas de pub entre les niveaux, pas de bannières. Chaque vidéo du jeu est une vidéo que tu choisis de regarder contre des cœurs, des pièces ou un indice, et tu peux finir le jeu entier sans en regarder une seule.",
        },
        {
          q: "Faut-il un compte ou une connexion ?",
          a: "Ni l'un ni l'autre. Chaque niveau tourne sur ton téléphone sans réseau. Un compte anonyme garde ta sauvegarde ; connecte-toi avec Google ou Apple seulement si tu veux qu'elle survive à la perte de ton téléphone.",
        },
        {
          q: "Est-ce que ça tournera sur mon téléphone ?",
          a: "Il faut Android 8.0 ou iOS 15, et pas grand-chose d'autre. Le jeu est conçu pour des téléphones de plusieurs années et testé d'abord sur eux.",
        },
        {
          q: "Est-ce adapté aux enfants ?",
          a: "Il n'y a ni chat, ni messagerie, ni moyen pour les joueurs de se contacter. Les seules choses qu'un autre joueur peut voir sont le nom et le compagnon que tu as choisis et tes scores dans les classements, et tu peux tout masquer d'un geste.",
        },
      ],
    },
    getIt: {
      kicker: "Obtenir le jeu",
      free: "Gratuit sur Android et iOS.",
    },
  },

  beatBash: {
    genre: "Arcade rythmique",
    pitch: "Chaque saut est une note. Chaque atterrissage est un temps.",
    description: `${beatBash.name} est un jeu d'arcade rythmique aux couleurs néon. Tape en rythme pour grimper des tours qui tournent au son de la musique, et chaque atterrissage joue la note suivante du morceau. Enchaîne les Perfect pour des combos énormes pendant que le tempo grimpe jusqu'à 200 BPM et au-delà, et décroche la première place des classements de la semaine.`,
    ogAlt: `${beatBash.name} : le logo du jeu à côté d'une tour néon, un cube lumineux qui saute de marche en marche.`,
    hero: {
      body: "Une tour tourne d'une marche à chaque temps. Tape et ton cube saute, pour atterrir exactement un temps plus tard sur la marche qui se trouve devant lui, et cet atterrissage joue la note suivante du morceau. Trouve le rythme et c'est toi qui fais la musique. Chaque morceau commence tranquillement puis accélère, étape après étape, jusqu'à ce que tu voles.",
      chips: ["Gratuit", "Android 8.0+", "Se joue d'un seul doigt", "Pas de vies", "Musique originale"],
      stats: ["niveaux", "mondes", "BPM au sommet", "vies à perdre"],
    },
    play: {
      title: rich("Tape. Atterris. ", { hl: "Fais la musique." }),
      body: "Un doigt, un rythme, et un morceau qui ne sonne qu'aussi bien que tu joues.",
      steps: {
        tap: {
          title: "Tape pour sauter",
          body: "Chaque tape est un saut qui atterrit un temps plus tard sur la marche que la tour a amenée devant toi. Tape encore en plein vol pour franchir un trou. Fonce dans une marche trop haute, ou tombe dans le vide, et la partie est terminée.",
        },
        beat: {
          title: "Atterris sur le temps",
          body: "Atterris à un cheveu du temps pour un PERFECT, ou pile en plein dessus pour un FLAWLESS. Chaque atterrissage joue la note suivante du morceau, calée à l'échantillon près : une partie parfaite sonne exactement comme le morceau.",
        },
        combo: {
          title: "Enchaîne le combo",
          body: "Les Perfect à la suite font grimper l'échelle de combo : OVERDRIVE, HYPERDRIVE, STARBURST et SUPERNOVA, qui multiplient ton score jusqu'à x5, pendant que la traînée de ton cube grandit à chaque palier. Tiens jusqu'à 250 et la barre s'embrase aux couleurs de l'arc-en-ciel.",
        },
      },
    },
    levels: {
      title: rich("Quarante-cinq niveaux. ", { hl: "Appuie sur lecture." }),
      body: "Chaque niveau a son morceau, son décor et son histoire, et le tempo grimpe avec toi jusqu'à 240 BPM. Touche une pochette pour en écouter trente secondes.",
      worlds: {
        helix: "Grimpe une tour qui tourne avec la musique, une marche par temps, aussi longtemps que tu tiens.",
        skyway: "Cours sur une route en plein ciel. Glisse pour éviter les obstacles et attrape la mélodie en chemin.",
      },
      listen: "Écouter",
      stop: "Arrêter",
    },
    mastery: {
      title: rich("Facile à prendre en main. ", { hl: "Dur à maîtriser." }),
      body: "Aucune partie ne finit sur un écran d'échec, juste sur un score à battre. Et pour ceux qui vivent au rythme du beat, il y a de quoi faire.",
      items: [
        {
          title: "Notes et flow",
          body: "Chaque partie reçoit une note de D à S++ selon ta précision. Enchaîne les coups Flawless dans un seul combo ininterrompu pour entrer dans un état de flow, de 1 à 6.",
        },
        {
          title: "Classements",
          body: "Un classement de la semaine et un classement de tous les temps pour chaque niveau, plus un classement général qui les réunit tous. Choisis ton pseudo et vois où tu te situes.",
        },
        {
          title: "Succès",
          body: "Des badges en six raretés, des titres à afficher dans les classements, des quêtes hebdomadaires et une ligue qui paie en gemmes. Certains, seule une poignée de joueurs les possédera un jour.",
        },
        {
          title: "Skins de cube",
          body: "Habille ton cube en dé, en galaxie, en orage dans une boîte, en cube dont les faces tournent vraiment, et plus encore. Chaque skin fonctionne dans tous les niveaux.",
        },
      ],
    },
    promises: {
      title: rich("Construit sur ", { hl: "le rythme." }),
      list: {
        lives: {
          title: "Pas de vies, pas d'attente",
          body: "Rien à recharger et aucun minuteur entre les parties. Une partie terminée affiche ton score, et la suivante commence d'une simple tape.",
        },
        sync: {
          title: "Synchro à l'échantillon près",
          body: "Le jeu tourne sur l'horloge audio et juge chaque tape à l'instant où ton doigt a touché l'écran, pas au moment où l'image suivante s'est affichée.",
        },
        ads: {
          title: "Des pubs qui restent discrètes",
          body: "Aucune pendant tes premières parties, jamais pendant une partie, et pas de bannières. Ensuite, une courte pub peut passer de temps en temps quand tu quittes l'écran des résultats, et un abonnement No Ads les supprime.",
        },
        fair: {
          title: "Des classements fiables",
          body: "Notre serveur rejoue chaque partie tape par tape avant de la classer : le score affiché est bien celui qui a été joué.",
        },
        save: {
          title: "Ta progression, en sécurité",
          body: "La progression est sauvegardée dès ta première partie, sous un compte anonyme. Connecte-toi avec Google ou Apple pour l'emporter sur un autre téléphone.",
        },
        downloads: {
          title: "De nouveaux niveaux, sans mise à jour",
          body: "Les nouveaux niveaux se téléchargent la première fois que tu y joues, puis restent sur ton téléphone. Tu peux les effacer depuis Settings dès que tu as besoin de place.",
        },
      },
    },
    faq: {
      title: rich("Les réponses ", { hl: "courtes." }),
      body: rich(
        "Les longues, et celles sur les achats et les comptes, sont sur la ",
        { link: "page d'aide", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Est-ce que c'est payant ?",
          a: `Non. ${beatBash.name} est gratuit, et chaque niveau peut se jouer sans rien dépenser. Tu peux acheter des gemmes pour des skins de cube, un Starter Bundle, ou un abonnement qui supprime les pubs.`,
        },
        {
          q: "Y a-t-il des pubs ?",
          a: "Oui, en douceur. Aucune pendant tes premières parties, jamais pendant une partie, et pas de bannières. Ensuite, une courte pub peut passer de temps en temps quand tu quittes l'écran des résultats. L'abonnement No Ads, ou les 30 jours sans pub du Starter Bundle, les suppriment.",
        },
        {
          q: "Faut-il jouer avec un casque ?",
          a: "Ça aide. Chaque atterrissage joue une note en rythme avec le morceau, et le jeu tient compte du délai audio de ton téléphone, mais un casque Bluetooth ajoute son propre délai, qu'aucun jeu ne peut voir. Un casque filaire ou le haut-parleur du téléphone sont les plus précis.",
        },
        {
          q: "Faut-il un compte ou une connexion ?",
          a: "Pas de compte : un compte anonyme sauvegarde ta progression, et tu peux te connecter avec Google ou Apple pour jouer sur un autre appareil. Les niveaux fournis avec l'appli se jouent hors ligne ; un nouveau niveau a besoin d'une connexion une fois, pour se télécharger. Les classements aussi en ont besoin.",
        },
        {
          q: "Est-ce que ça tournera sur mon téléphone ?",
          a: "Il faut Android 8.0 ou iOS 15.",
        },
        {
          q: "Est-ce adapté aux enfants ?",
          a: "Il est fait pour le grand public. Pas de chat, pas de messagerie. Les seules choses que les autres joueurs peuvent voir sont ton pseudo, tes scores, et les badges et le titre que tu affiches dans les classements.",
        },
      ],
    },
    getIt: {
      kicker: "Obtenir le jeu",
      free: "Gratuit sur Android.",
    },
  },
};

export default fr;

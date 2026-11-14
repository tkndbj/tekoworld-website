import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * French (tu, as in the game), in the game's own vocabulary: tourelle, pillard, colline,
 * vague, cœurs, pièces, gemmes, gardien, classement, indice.
 */
const fr: Dictionary = {
  site: {
    tagline: "Des jeux mobiles avec du feu dedans.",
    description: `${site.company} est un studio indépendant de jeux mobiles. La maison de ${gemfire.name}, le jeu de match-3 et de tower defense où chaque alignement fait tirer une tourelle, et de ${beatBash.name}, le jeu d'arcade rythmique aux couleurs néon.`,
    keywords: [
      "studio de jeux mobiles",
      "jeu de match-3",
      "tower defense",
      "jeu de rythme",
      "jeux mobiles",
      "studio indépendant",
    ],
    ogAlt: `${site.company} : des tourelles sur le rempart d'un château tirent sur une horde de squelettes au-dessus d'un plateau de gemmes.`,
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
    play: "Nos jeux",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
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
    kicker: "Erreur 404",
    title: "Le rempart n'a pas de porte ici.",
    body: "Il n'y a rien à cette adresse. Les pillards ont regardé, et ils sont très minutieux pour ce genre de choses.",
    home: "Retour au studio",
    game: `Voir ${gemfire.name}`,
  },

  home: {
    hero: {
      chip: "Studio indépendant de jeux mobiles",
      title: rich("Nous faisons des jeux", "\n", "avec du ", { hl: "feu" }, " dedans."),
      body: `${site.company} crée de petits jeux mécaniquement honnêtes pour le téléphone que tu as en poche. ${gemfire.name} est un plateau de match-3 boulonné au rempart d'un château, où chaque alignement fait tirer une tourelle. ${beatBash.name}, c'est celui qui a du rythme : tape en cadence et grimpe des tours néon au son de la musique.`,
      explore: "Voir nos jeux",
      about: "À propos du studio",
      stats: ["jeux à la forge", "plateformes", "niveaux à gravir", "squelettes à arrêter"],
    },
    ticker: [
      gemfire.name,
      "Match-3 et tower defense",
      beatBash.name,
      "Arcade rythmique néon",
      "Android",
      "iOS",
      site.company,
      "Tiens le rempart",
      "Suis le rythme",
    ],
    games: {
      kicker: "Nos jeux",
      title: rich("Deux jeux. ", { hl: "Tout dedans." }),
      body: "Nous sortons un jeu à la fois et continuons à travailler sur chacun après sa sortie. L'un est un siège, l'autre une chanson, et tous deux reposent sur de vraies règles.",
      view: "Voir le jeu",
      gemfire: {
        alt: `Illustration de ${gemfire.name} : quatre tourelles sur le rempart d'un château tirent sur une armée de squelettes au-dessus d'un plateau de gemmes.`,
        status: "Disponible sur Android et iOS",
      },
      beatBash: {
        alt: `Illustration de ${beatBash.name} : le logo du jeu à côté d'une tour néon, un cube lumineux qui saute de marche en marche.`,
        status: "Bientôt disponible",
      },
      nextKicker: "Emplacement 03",
      nextTitle: "Le prochain",
      nextBody: `Tout ce que nous apprenons avec ${gemfire.name} et ${beatBash.name} servira aux jeux suivants. Quand il y aura quelque chose qui vaut la peine d'être montré, il apparaîtra ici en premier.`,
      sealed: "Scellé",
    },
    studio: {
      kicker: "Le studio",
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
      kicker: "Contact",
      title: rich("Dis bonjour. ", { hl: "Nous lisons tout." }),
      body: "Joueurs, presse, plateformes et partenaires écrivent tous à la même adresse. Les questions d'aide reçoivent une réponse en un ou deux jours.",
      support: "Aide aux joueurs",
    },
  },

  gemfire: {
    genre: "Match-3 et tower defense",
    pitch: "Aligne des gemmes. Fais tirer les tourelles. Tiens le rempart.",
    description: `${gemfire.name} est un jeu de match-3 et de tower defense. Chaque alignement sur le plateau fait tirer la tourelle de la même couleur sur la horde qui marche vers ton château. Repousse les vagues, améliore tes tourelles et bâtis ton royaume.`,
    ogAlt: `${gemfire.name} : des tourelles sur le rempart d'un château tirent sur une horde de squelettes au-dessus d'un plateau de gemmes.`,
    hero: {
      body: "Un plateau de match-3 boulonné au rempart d'un château. Aligne trois gemmes et la tourelle de cette couleur ouvre le feu sur les pillards qui descendent la colline. Tiens le rempart, améliore ton arsenal et bâtis un royaume derrière.",
      chips: ["Gratuit", "Android 8.0+", "iOS 15+", "Jouable hors ligne", "Aucune pub imposée"],
      stats: ["batailles faites main", "tourelles à débloquer", "compagnons à rencontrer", "pubs imposées"],
      splashAlt: `L'écran titre de ${gemfire.name} : trois tourelles sur des socles de pierre tirent sur une horde de créatures d'ombre sous une pluie de gemmes.`,
    },
    play: {
      kicker: "Comment on joue",
      title: rich("Aligne. Renforce. ", { hl: "Défends." }),
      body: "Un plateau, un rempart, et une colline pleine de choses qui veulent la descendre. Chaque alignement est un tir.",
      steps: {
        match: {
          title: "Aligne",
          body: "Fais glisser une gemme sur sa voisine. Aligne-en trois de la même couleur et la tourelle de cette couleur se remplit d'énergie. Plus la ligne est longue, plus il y a d'énergie. Aligne la couleur qui arrive.",
          alt: `L'écran de combat de ${gemfire.name} : quatre tourelles sur un rempart au-dessus d'un plateau de gemmes, tirant sur des squelettes et des gelées dans un donjon.`,
        },
        power: {
          title: "Renforce",
          body: "Les gemmes achètent des tourelles plus fortes, et le rouage lâché par un pillard en améliore une en plein combat. Les pots de feu, les soins et les recharges retournent une mauvaise vague, et on peut toucher une tourelle pleine pour tout lâcher d'un coup.",
          alt: "Une rangée de tourelles améliorées qui brillent sur le rempart, avec une chaîne de gemmes cœur rouges qui s'allume sur le plateau en dessous.",
        },
        defend: {
          title: "Défends",
          body: "Les pillards descendent la colline en temps réel. Un tir fait plus mal quand il touche un pillard de sa propre couleur. Laisse-les passer et ils briseront ton rempart. Tiens bon et le royaume grandit.",
          alt: "Une île isométrique qui passe d'un terrain clôturé à un château complet, sous le regard d'un compagnon grenouille couronné.",
        },
      },
    },
    arsenal: {
      kicker: "L'arsenal",
      title: rich("Vingt tourelles. ", { hl: "Cinq étoiles chacune." }),
      body: "Chaque tourelle s'achète par couleur et s'améliore jusqu'à cinq étoiles. Les dix premières coûtent des pièces. Les dix suivantes coûtent des gemmes, et chacune est la version adulte d'une tourelle que tu connais déjà.",
      art: "Trois tourelles, verte, rouge et cyan, sur des socles gris, chacune tirant un trait de flamme.",
      tier1: "Rang I",
      tier1Sub: "achetées avec des pièces",
      tier2: "Rang II",
      tier2Sub: "achetées avec des gemmes",
      kit: "Le sac",
      charms: "Talismans du plateau",
      charmNotes: {
        prism: "Une gemme arc-en-ciel. Elle compte comme la couleur avec laquelle tu l'alignes.",
        lance: "Vide toute sa ligne et toute sa colonne d'un seul coup.",
        stormglass: "Toute la ligne de tourelles tire sur tout ce qui est sur la colline.",
      },
    },
    campaign: {
      kicker: "La campagne",
      title: rich("Trois fronts. ", { hl: "Puis la longue nuit." }),
      body: "Trente sièges faits main répartis en trois chapitres, chacun avec son propre ennemi et son propre boss à la porte. À côté se tient La Garde Sans Fin : des vagues sans fin, et une place au classement selon le temps que tu tiens.",
      chapter: (n: number) => `Chapitre ${n}`,
      sieges: (n: number) => `${n} sièges`,
      taglines: {
        thornwatch: "Nourris les tourelles. Tiens la ligne.",
        broodmarch: "Quelque chose éclot dans le bourbier.",
        barrowfell: "Les morts ne s'arrêtent pas au rempart.",
      },
      atTheGate: "À la porte",
      infinite: "Mode infini",
      endlessPoints: [
        "Le combat ne s'arrête jamais.",
        "Les ennemis sont plus coriaces à chaque vague.",
        "Gagne ta place au classement.",
      ],
    },
    kingdom: {
      kicker: "Entre les sièges",
      title: rich("Bâtis ton ", { hl: "royaume." }),
      body: "Les pièces gagnées sur le rempart se dépensent derrière. Achète des terres, fais passer une demeure d'un terrain clôturé à un château, et dispose maisons, halls, murs et jardins sur un champ de cases comme tu veux. Chaque pièce peut s'orienter dans quatre directions. Il n'y a pas deux royaumes pareils.",
      art: "Bâtis ton royaume : une île qui passe d'un terrain clôturé vide à un atelier, puis à un donjon, puis à un château complet aux tours à toit rouge.",
      lands: "Neuf terres",
      landList: [
        "Le Foyer",
        "Pré de l'Est",
        "Creux de l'Ouest",
        "Rive Sud",
        "Confins du Nord",
        "Champ de l'Aube",
        "Champ du Crépuscule",
        "Rivage Calme",
        "Terrasse Lointaine",
      ],
      leagues: "Neuf ligues",
      leagueList: [
        "Jeunes Pousses",
        "Fourrés",
        "Vallons",
        "Prairies",
        "Vergers",
        "Sanctuaires",
        "Bois Sauvages",
        "Marais",
        "La Forêt Ancienne",
      ],
      companions: "Compagnons",
      companionsTitle: "Trente et un amis, un à la fois.",
      companionsBody:
        "Monarque est avec toi dès le premier siège. Tu rencontres les autres à mesure que ton royaume grandit, et celui que tu choisis te représente au classement.",
    },
    promises: {
      kicker: "Fair-play",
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
      kicker: "Questions",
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
          a: "Il n'y a ni chat, ni messagerie, ni moyen pour les joueurs de se contacter. Les seules choses qu'un autre joueur peut voir sont le nom et le compagnon que tu as choisis et le score de ton royaume, et tu peux tout cacher d'un seul geste.",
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
      chips: ["Gratuit", "Android 8.0+", "iOS 15+", "Se joue d'un seul doigt", "Pas de vies", "Musique originale"],
      stats: ["niveaux", "mondes", "BPM au sommet", "vies à perdre"],
      shotAlt: `${beatBash.name}, Starlight Spire : un cube réussit un saut Flawless sur une tour néon, avec un combo de 40 en x3 en bas de l'écran.`,
      bannerAlt: `Illustration de ${beatBash.name} : le gros logo jaune et blanc du jeu à côté d'une tour néon, un cube lumineux qui saute sur ses marches colorées.`,
    },
    play: {
      kicker: "Comment on joue",
      title: rich("Tape. Atterris. ", { hl: "Fais la musique." }),
      body: "Un doigt, un rythme, et un morceau qui ne sonne qu'aussi bien que tu joues.",
      steps: {
        tap: {
          title: "Tape pour sauter",
          body: "Chaque tape est un saut qui atterrit un temps plus tard sur la marche que la tour a amenée devant toi. Tape encore en plein vol pour franchir un trou. Fonce dans une marche trop haute, ou tombe dans le vide, et la partie est terminée.",
          alt: "Crescendo : le cube grimpe une tour de lumière dorée.",
        },
        beat: {
          title: "Atterris sur le temps",
          body: "Atterris à un cheveu du temps pour un PERFECT, ou pile en plein dessus pour un FLAWLESS. Chaque atterrissage joue la note suivante du morceau, calée à l'échantillon près : une partie parfaite sonne exactement comme le morceau.",
          alt: "Breakneck : un atterrissage Flawless sur une tour Tesla au cœur d'un orage électrique.",
        },
        combo: {
          title: "Enchaîne le combo",
          body: "Les Perfect à la suite font grimper l'échelle de combo : OVERDRIVE, HYPERDRIVE, STARBURST et SUPERNOVA, qui multiplient ton score jusqu'à x5, pendant que la traînée de ton cube grandit à chaque palier. Tiens jusqu'à 250 et la barre s'embrase aux couleurs de l'arc-en-ciel.",
          alt: "Phantom Drift : un combo de 83 en x4, STARBURST, sur une sombre tour phonk.",
        },
      },
    },
    levels: {
      kicker: "Les niveaux",
      title: rich("Trois mondes. ", { hl: "Un seul rythme." }),
      body: "Chaque niveau a son propre morceau, sa propre tour et ses propres ciels, et chaque morceau accélère à mesure que tu grimpes : d'un départ tranquille jusqu'à 200 BPM, puis 210 et 220 pour ceux qui tiennent encore debout.",
      worlds: {
        helix: "Helix Tower",
        sunset: "Sunset Drive",
        vertigo: "Vertigo",
      },
      items: {
        starlightSpire: {
          body: "L'ascension néon d'origine, là où tout commence.",
          alt: "Starlight Spire : une tour de cristal néon aux marches colorées et lumineuses.",
        },
        phantomDrift: {
          body: "De la drift phonk sombre aux 808 hurlantes, et des trous partout.",
          alt: "Phantom Drift : une tour chromée dans une ville violette, la nuit.",
        },
        bassquake: {
          body: "Une tour d'enceintes dont les membranes cognent au rythme des basses.",
          alt: "Bassquake : une colonne d'enceintes aux marches en flight-cases d'ampli, toute verte et lumineuse.",
        },
        breakneck: {
          body: "De la drum & bass dans un orage électrique. La foudre frappe sur les drops.",
          alt: "Breakneck : une tour Tesla frappée par la foudre.",
        },
        crescendo: {
          body: "Joue du piano au fil d'un voyage du paradis à l'enfer, en treize chapitres.",
          alt: "Crescendo : un pilier de lumière dorée qui s'élève à travers les nuages.",
        },
        odyssey: {
          body: "Sois le tambour de guerre d'une aventure en treize chapitres.",
          alt: "Odyssey : une tour de tambours de guerre au-dessus d'un champ de bataille couvert de bannières.",
        },
        ironheart: {
          body: "Un réacteur mécanique dont les engrenages cliquettent et les pistons frappent en rythme.",
          alt: "Ironheart : une tour d'usine faite d'engrenages et de poutrelles au-dessus d'un feu en fusion.",
        },
        jackpot: {
          body: "Une tour de casino en jetons de poker, rouleaux de machines à sous et roulette qui tourne.",
          alt: "Jackpot : une tour de jetons de poker et de machines à sous dans un Las Vegas néon.",
        },
        jadeSerpent: {
          body: "De la drum & bass tribale et sauvage dans un temple enlacé par un serpent de pierre.",
          alt: "Jade Serpent : une tour de temple moussue enlacée par un serpent de pierre, à côté d'une cascade.",
        },
        leviathan: {
          body: "Remonte de la fosse jusqu'à la surface pendant que des monstres marins surgissent sur les drops.",
          alt: "Leviathan : une tour en colonne vertébrale au fond de la mer, illuminée de bioluminescence.",
        },
        kaleidofunk: {
          body: "Du funk des années 70, où tout ce qui est sur la tour danse un nouveau pas à chaque drop.",
          alt: "Kaleidofunk : une tour funk couverte de boules à facettes et d'enceintes sous une boule disco géante.",
        },
        sunsetDrive: {
          body: "Fonce sur une autoroute synthwave en sautant piques et trous en rythme.",
          alt: "Sunset Drive : une piste néon qui file vers un soleil synthwave.",
        },
        gravityRiot: {
          body: "Un niveau construit à la main où tu sautes, voles et inverses la gravité en rythme.",
          alt: "Gravity Riot : une traînée d'onde lumineuse qui serpente entre des piques roses au-dessus d'une ville néon.",
        },
      },
      more: "Il y a bien plus de niveaux que ceux-là, et les nouveaux se téléchargent dès leur sortie, sans mettre l'appli à jour.",
    },
    mastery: {
      kicker: "Maîtrise",
      title: rich("Facile à prendre en main. ", { hl: "Dur à maîtriser." }),
      body: "Aucune partie ne finit sur un écran d'échec, juste sur un score à battre. Et pour ceux qui vivent au rythme du beat, il y a de quoi faire.",
      items: [
        {
          badge: "S++",
          title: "Notes et flow",
          body: "Chaque partie reçoit une note de D à S++ selon ta précision. Enchaîne les coups Flawless dans un seul combo ininterrompu pour entrer dans un état de flow, de 1 à 6.",
        },
        {
          badge: "#1",
          title: "Classements",
          body: "Un classement de la semaine et un classement de tous les temps pour chaque niveau, plus un classement général qui les réunit tous. Choisis ton pseudo et vois où tu te situes.",
        },
        {
          badge: "119",
          title: "Succès",
          body: "Des badges en cinq raretés, des titres à afficher dans les classements, des quêtes hebdomadaires et une ligue qui paie en gemmes. Certains, seule une poignée de joueurs les possédera un jour.",
        },
        {
          badge: "26",
          title: "Skins de cube",
          body: "Habille ton cube en dé, en galaxie, en orage dans une boîte, en cube dont les faces tournent vraiment, et plus encore. Chaque skin fonctionne dans tous les niveaux.",
        },
      ],
    },
    promises: {
      kicker: "Fair-play",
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
      kicker: "Questions",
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
      free: "Gratuit sur Android et iOS.",
    },
  },
};

export default fr;

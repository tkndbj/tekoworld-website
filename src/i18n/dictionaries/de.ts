import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * German (du, as in the game), in the game's own vocabulary: Turm, Plünderer, Hügel, Welle,
 * Herzen, Münzen, Juwelen, Hüter, Rangliste, Hinweis (never "Tipp", which means a tap).
 */
const de: Dictionary = {
  site: {
    tagline: "Handyspiele mit Feuer drin.",
    description: `${site.company} ist ein unabhängiges Studio für Handyspiele. Die Heimat von ${gemfire.name}, dem Match-3-Tower-Defense-Spiel, in dem jede Kombination einen Turm feuern lässt, und von ${beatBash.name}, dem Neon-Rhythmus-Arcadespiel.`,
    keywords: ["Handyspiele-Studio", "Match-3", "Tower Defense", "Rhythmusspiel", "Handyspiele", "Indie-Studio"],
    ogAlt: `${site.company}: Türme auf einer Burgmauer feuern über einem Juwelenbrett auf eine Skeletthorde.`,
    skip: "Zum Inhalt springen",
  },

  nav: {
    main: "Hauptmenü",
    home: `${site.company} Startseite`,
    games: "Spiele",
    studio: "Studio",
    support: "Hilfe",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    deleteData: "Deine Daten löschen",
    credits: "Credits",
    play: "Unsere Spiele",
    menu: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    language: "Sprache",
  },

  footer: {
    blurb:
      "Ein unabhängiges Studio für Handyspiele. Wir machen kleine, laute Spiele mit echten Mechaniken unter dem Glitzer und veröffentlichen sie selbst.",
    studio: "Studio",
    smallPrint: "Das Kleingedruckte",
    copyright: (year: number) =>
      `© ${year} ${site.entity}, handelnd als ${site.company}. ${gemfire.name}, ${beatBash.name} und ihre Grafiken sind Eigentum von ${site.company}.`,
  },

  suggest: {
    text: "Diese Seite gibt es auch auf Deutsch.",
    action: "Auf Deutsch lesen",
    dismiss: "Schließen",
  },

  legal: {
    lastUpdated: "Zuletzt aktualisiert:",
    inShort: "Kurz gesagt",
    translated:
      "Dies ist eine Übersetzung des englischen Originals. Wo die beiden voneinander abweichen, gilt der englische Text.",
    original: "Englisches Original lesen",
  },

  mail: {
    support: "Hilfe",
    privacy: "Datenschutzanfrage",
    child: "Datenschutz für Kinder",
    terms: "Frage zu den Nutzungsbedingungen",
    security: "Sicherheit",
    deleteAccount: "Mein Konto löschen",
    deleteSome: "Einen Teil meiner Daten löschen",
  },

  store: {
    comingSoon: "Bald bei Google Play und im App Store",
    googlePlay: "Jetzt bei Google Play",
    appStore: "Laden im App Store",
  },

  notFound: {
    meta: "Seite nicht gefunden",
    kicker: "Fehler 404",
    title: "Hier hat die Mauer kein Tor.",
    body: "Unter dieser Adresse gibt es nichts. Die Plünderer haben nachgesehen, und bei so etwas sind sie sehr gründlich.",
    home: "Zurück zum Studio",
    game: `${gemfire.name} ansehen`,
  },

  home: {
    hero: {
      chip: "Unabhängiges Studio für Handyspiele",
      title: rich("Wir machen Spiele", "\n", "mit ", { hl: "Feuer" }, " drin."),
      body: `${site.company} baut kleine, mechanisch ehrliche Spiele für das Handy in deiner Tasche. ${gemfire.name} ist ein Match-3-Brett, an eine Burgmauer geschraubt, auf der jede Kombination einen Turm feuern lässt. ${beatBash.name} ist das mit dem Beat: Tippe im Takt und klettere zur Musik Neontürme hinauf.`,
      explore: "Unsere Spiele ansehen",
      about: "Über das Studio",
      stats: ["Spiele in der Schmiede", "Plattformen", "Level zum Erklimmen", "Skelette aufzuhalten"],
    },
    ticker: [
      gemfire.name,
      "Match-3 trifft Tower Defense",
      beatBash.name,
      "Neon-Rhythmus-Arcade",
      "Android",
      "iOS",
      site.company,
      "Halte die Mauer",
      "Triff den Beat",
    ],
    games: {
      kicker: "Unsere Spiele",
      title: rich("Zwei Spiele. ", { hl: "Alles drin." }),
      body: "Wir bringen ein Spiel nach dem anderen heraus und arbeiten auch nach dem Start an jedem weiter. Eins ist eine Belagerung, eins ist ein Song, und beide stehen auf echten Regeln.",
      view: "Zum Spiel",
      gemfire: {
        alt: `${gemfire.name}-Titelbild: vier Türme auf einer Burgmauer feuern über einem Juwelenbrett auf eine Skelettarmee.`,
        status: "Jetzt für Android und iOS",
      },
      beatBash: {
        alt: `${beatBash.name}-Titelbild: das Logo des Spiels neben einem Neonturm, ein leuchtender Würfel springt seine Stufen hinauf.`,
        status: "Demnächst",
      },
      nextKicker: "Platz 03",
      nextTitle: "Das nächste",
      nextBody: `Alles, was wir bei ${gemfire.name} und ${beatBash.name} lernen, fließt in das, was danach kommt. Sobald es etwas Sehenswertes gibt, taucht es zuerst hier auf.`,
      sealed: "Versiegelt",
    },
    studio: {
      kicker: "Das Studio",
      title: rich("Kleines Team. ", { hl: "Große Explosionen." }),
      body: `${site.company} ist ein unabhängiges Studio mit Sitz in ${placeName("de")}. Wir machen Handyspiele so, wie wir sie uns öfter wünschen würden: mechanisch ehrlich, großzügig zu den Spielenden und fertig.`,
      pillars: {
        mechanics: {
          title: "Mechanik zuerst",
          body: "Ein Spiel muss auch ohne Partikeleffekte spannend sein. Wir testen die Regel, bevor wir auch nur ein Juwel zeichnen, und wenn die Regel auf einem grauen Raster keinen Spaß macht, erscheint sie nicht.",
        },
        thumb: {
          title: "Respekt vor dem Daumen",
          body: "Kurze Runden, große Schaltflächen, und nichts Wichtiges versteckt sich hinter einem Timer. Ein Handyspiel wird im Bus gespielt. Im Bus muss es großartig sein.",
        },
        phone: {
          title: "Läuft auf deinem Handy",
          body: "Wir entwickeln für Geräte, die schon ein paar Jahre alt sind, und testen zuerst auf ihnen. Läuft ein Level auf deinem Handy schlecht, ist das ein Fehler bei uns, keine Anforderung an dich.",
        },
        self: {
          title: "Selbst veröffentlicht, selbst beantwortet",
          body: "Kein Publisher zwischen dir und uns. Dieselben Leute, die das Spiel bauen, lesen auch die Hilfe-Mails, und einen Fehler, den ein Spieler meldet, behebt die Person, die den Code geschrieben hat.",
        },
      },
    },
    contact: {
      kicker: "Kontakt",
      title: rich("Sag hallo. ", { hl: "Wir lesen alles." }),
      body: "Spielende, Presse, Plattformen und Partner landen alle im selben Postfach. Hilfeanfragen beantworten wir innerhalb von ein, zwei Tagen.",
      support: "Hilfe für Spielende",
    },
  },

  gemfire: {
    genre: "Match-3 trifft Tower Defense",
    pitch: "Juwelen kombinieren. Türme feuern. Die Mauer halten.",
    description: `${gemfire.name} ist ein Match-3-Tower-Defense-Spiel. Jede Kombination auf dem Brett lässt den Turm derselben Farbe auf die Horde feuern, die auf deine Burg zumarschiert. Überstehe Wellen, verbessere deine Türme und bau dein Königreich.`,
    ogAlt: `${gemfire.name}: Türme auf einer Burgmauer feuern über einem Juwelenbrett auf eine Skeletthorde.`,
    hero: {
      body: "Ein Match-3-Brett, an eine Burgmauer geschraubt. Bring drei Juwelen in eine Reihe, und der Turm dieser Farbe eröffnet das Feuer auf die Plünderer, die den Hügel herunterkommen. Halte die Mauer, verbessere dein Arsenal und bau dahinter ein Königreich.",
      chips: ["Kostenlos", "Android 8.0+", "iOS 15+", "Offline spielbar", "Keine Zwangswerbung"],
      stats: ["handgebaute Schlachten", "Türme zum Freischalten", "Gefährten zum Kennenlernen", "Zwangswerbung"],
      splashAlt: `Der Titelbildschirm von ${gemfire.name}: drei Türme auf Steinsockeln feuern unter einem Juwelenregen in eine Horde von Schattenwesen.`,
    },
    play: {
      kicker: "So wird gespielt",
      title: rich("Kombinieren. Aufrüsten. ", { hl: "Verteidigen." }),
      body: "Ein Brett, eine Mauer und ein Hügel voller Dinge, die herunterwollen. Jede Kombination ist ein abgefeuerter Schuss.",
      steps: {
        match: {
          title: "Kombinieren",
          body: "Zieh ein Juwel auf sein Nachbarfeld. Bring drei einer Farbe in eine Reihe, und der Turm dieser Farbe füllt sich mit Energie. Längere Reihen, mehr Energie. Kombiniere die Farbe, die gerade anrückt.",
          alt: `Der Kampfbildschirm von ${gemfire.name}: vier Türme auf einer Mauer über einem Juwelenbrett feuern in einem Verlies auf Skelette und Schleime.`,
        },
        power: {
          title: "Aufrüsten",
          body: "Juwelen kaufen stärkere Türme, und ein Zahnrad, das ein Plünderer fallen lässt, verbessert mitten im Kampf einen davon. Feuertöpfe, Heilungen und Schübe drehen eine schlechte Welle, und einen vollen Turm kannst du antippen, um alles auf einmal abzufeuern.",
          alt: "Eine Reihe verbesserter Türme leuchtet auf der Mauer, darunter leuchtet auf dem Brett eine Kette roter Herzjuwelen auf.",
        },
        defend: {
          title: "Verteidigen",
          body: "Die Plünderer laufen in Echtzeit den Hügel herunter. Ein Schuss trifft am härtesten, wenn er einen Plünderer seiner eigenen Farbe erwischt. Lass sie durch, und sie brechen deine Mauer. Halte sie, und das Königreich wächst.",
          alt: "Eine isometrische Insel wächst von einem umzäunten Grundstück zu einer ganzen Burg, und ein gekrönter Froschgefährte schaut zu.",
        },
      },
    },
    arsenal: {
      kicker: "Das Arsenal",
      title: rich("Zwanzig Türme. ", { hl: "Je fünf Sterne." }),
      body: "Jeder Turm wird pro Farbe gekauft und bis zu fünf Sterne verbessert. Die ersten zehn kosten Münzen. Die zweiten zehn kosten Juwelen, und jeder davon ist die erwachsene Version eines Turms, den du schon kennst.",
      art: "Drei Türme, grün, rot und cyan, auf grauen Sockeln, jeder feuert einen Flammenstrahl.",
      tier1: "Stufe I",
      tier1Sub: "mit Münzen gekauft",
      tier2: "Stufe II",
      tier2Sub: "mit Juwelen gekauft",
      kit: "Die Ausrüstung",
      charms: "Talismane auf dem Brett",
      charmNotes: {
        prism: "Ein Regenbogenjuwel. Es zählt als die Farbe, mit der du es kombinierst.",
        lance: "Räumt seine ganze Reihe und Spalte mit einem Schlag ab.",
        stormglass: "Die ganze Turmreihe feuert auf alles auf dem Hügel.",
      },
    },
    campaign: {
      kicker: "Die Kampagne",
      title: rich("Drei Fronten. ", { hl: "Dann die lange Nacht." }),
      body: "Dreißig handgebaute Belagerungen in drei Kapiteln, jedes mit eigenem Feind und eigenem Boss am Tor. Daneben steht Die Endlose Wacht: Wellen ohne Ende und ein Platz in der Rangliste dafür, wie lange du durchgehalten hast.",
      chapter: (n: number) => `Kapitel ${n}`,
      sieges: (n: number) => `${n} Belagerungen`,
      taglines: {
        thornwatch: "Füttere die Türme. Halte die Linie.",
        broodmarch: "Im Sumpf schlüpft etwas.",
        barrowfell: "Die Toten machen an der Mauer nicht halt.",
      },
      atTheGate: "Am Tor",
      infinite: "Endlosmodus",
      endlessPoints: [
        "Der Kampf hört nie auf.",
        "Die Gegner werden mit jeder Welle härter.",
        "Verdiene dir deinen Platz in der Rangliste.",
      ],
    },
    kingdom: {
      kicker: "Zwischen den Belagerungen",
      title: rich("Bau dein ", { hl: "Königreich." }),
      body: "Die Münzen, die du auf der Mauer gewinnst, gibst du dahinter aus. Kauf Land, mach aus einem umzäunten Grundstück eine Burg und verteile Häuser, Hallen, Mauern und Gärten auf einem Feld aus Kacheln, ganz wie du willst. Jedes Teil lässt sich in vier Richtungen drehen. Kein Königreich gleicht dem anderen.",
      art: "Bau dein Königreich: Eine Insel wächst von einem leeren, umzäunten Grundstück zu einer Werkstatt, einem Bergfried und einer ganzen Burg mit rot gedeckten Türmen.",
      lands: "Neun Länder",
      landList: [
        "Herdstatt",
        "Ostwiese",
        "Westsenke",
        "Südufer",
        "Nordmark",
        "Morgenfeld",
        "Abendfeld",
        "Stilles Ufer",
        "Ferne Terrasse",
      ],
      leagues: "Neun Ligen",
      leagueList: [
        "Setzlinge",
        "Dickichte",
        "Senken",
        "Wiesen",
        "Obstgärten",
        "Heiligtümer",
        "Wildwälder",
        "Sumpfland",
        "Der Altwald",
      ],
      companions: "Gefährten",
      companionsTitle: "Einunddreißig Freunde, einer nach dem anderen.",
      companionsBody:
        "Monarch ist ab der ersten Belagerung bei dir. Die anderen triffst du, während dein Königreich wächst, und wen du auswählst, der vertritt dich in der Rangliste.",
    },
    promises: {
      kicker: "Fair Play",
      title: rich("Sechs Dinge, die wir ", { hl: "nicht tun." }),
      list: {
        ads: {
          title: "Keine Zwangswerbung",
          body: "Keine Werbung zwischen den Levels und keine Banner. Jedes Video im Spiel schaust du nur, wenn du selbst darauf tippst, für Herzen, Münzen oder einen Hinweis, und für alle gibt es ein Tageslimit.",
        },
        offline: {
          title: "Spielbar ohne Netz",
          body: "Jede Belagerung läuft auf deinem Handy auch im Flugmodus. Die Rangliste, der Shop und Belohnungsvideos brauchen eine Verbindung, das Spiel nicht.",
        },
        save: {
          title: "Dein Spielstand auf unseren Servern",
          body: "Dein Fortschritt wird ab dem ersten Start in einem anonymen Konto in der Cloud gespeichert. Melde dich mit Google oder Apple an, dann übersteht er auch ein verlorenes oder neues Handy.",
        },
        grind: {
          title: "Kein Zwang zum Bezahlen",
          body: "Jedes Level lässt sich ohne Geld schaffen. Münzen und Juwelen verdienst du auf der Mauer; wer sie kauft, kauft Zeit, nicht das Ende.",
        },
        chat: {
          title: "Kein Chat, keine Fremden",
          body: "Es gibt keine Nachrichten und keinen Weg, wie Spielende sich gegenseitig kontaktieren können. Andere sehen nur deinen Hüternamen und deine Punkte in der Rangliste, und ein Tippen blendet sie aus.",
        },
        phone: {
          title: "Läuft auf deinem Handy",
          body: "Ab Android 8.0 oder iOS 15. Zuerst auf Handys gebaut und getestet, die schon ein paar Jahre alt sind, denn die haben die meisten Leute.",
        },
      },
    },
    faq: {
      kicker: "Fragen",
      title: rich("Die kurzen ", { hl: "Antworten." }),
      body: rich(
        "Die längeren, und die zu Käufen und Konten, stehen auf der ",
        { link: "Hilfeseite", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Kostet es etwas?",
          a: `Nein. ${gemfire.name} ist kostenlos, und jedes Level lässt sich ohne Geld schaffen. Es gibt optionale Käufe von Münzen, Juwelen und größeren Herzflaschen für alle, die schneller bauen wollen.`,
        },
        {
          q: "Gibt es Werbung?",
          a: "Nur die, die du selbst wählst. Keine Werbung zwischen den Levels und keine Banner. Jedes Video im Spiel schaust du nur, wenn du darauf tippst, für Herzen, Münzen oder einen Hinweis, und du kannst das ganze Spiel durchspielen, ohne ein einziges anzusehen.",
        },
        {
          q: "Brauche ich ein Konto oder eine Verbindung?",
          a: "Weder noch. Jedes Level läuft auf deinem Handy ohne Netz. Ein anonymes Konto sichert deinen Spielstand; melde dich nur mit Google oder Apple an, wenn er ein verlorenes Handy überstehen soll.",
        },
        {
          q: "Läuft es auf meinem Handy?",
          a: "Es braucht Android 8.0 oder iOS 15 und nicht viel mehr. Es ist für Handys gebaut, die schon ein paar Jahre alt sind, und wird zuerst auf ihnen getestet.",
        },
        {
          q: "Ist es für Kinder geeignet?",
          a: "Es gibt keinen Chat, keine Nachrichten und keinen Weg, wie Spielende sich gegenseitig kontaktieren können. Andere sehen höchstens den Namen und den Gefährten, die du gewählt hast, und die Punkte deines Königreichs, und das alles kannst du mit einem Tippen ausblenden.",
        },
      ],
    },
    getIt: {
      kicker: "Hol dir das Spiel",
      free: "Kostenlos für Android und iOS.",
    },
  },
  beatBash: {
    genre: "Rhythmus-Arcade",
    pitch: "Jeder Sprung ist eine Note. Jede Landung ist ein Beat.",
    description: `${beatBash.name} ist ein Neon-Rhythmus-Arcadespiel. Tippe im Takt, um Türme hinaufzuspringen, die sich zur Musik drehen, und jede Landung spielt die nächste Note des Songs. Reihe Perfects zu riesigen Combos aneinander, während das Tempo auf 200 BPM und mehr steigt, und erobere die wöchentlichen Ranglisten.`,
    ogAlt: `${beatBash.name}: das Logo des Spiels neben einem Neonturm, ein leuchtender Würfel springt seine Stufen hinauf.`,
    hero: {
      body: "Ein Turm dreht sich pro Beat um eine Stufe weiter. Tippe, und dein Würfel springt und landet genau einen Beat später auf der Stufe vor ihm, und diese Landung spielt die nächste Note des Songs. Triffst du den Rhythmus, machst du die Musik. Jeder Song beginnt ruhig und wird Abschnitt für Abschnitt schneller, bis du fliegst.",
      chips: ["Kostenlos spielbar", "Android 8.0+", "iOS 15+", "Steuerung mit einem Tipp", "Keine Leben", "Eigene Musik"],
      stats: ["Level", "Welten", "BPM an der Spitze", "Leben zu verlieren"],
      shotAlt: `${beatBash.name}, Starlight Spire: ein Würfel landet einen Flawless-Sprung auf einem Neonturm, unten eine Combo von 40 bei x3.`,
      bannerAlt: `${beatBash.name}-Artwork: das klobige gelb-weiße Logo des Spiels neben einem Neonturm, ein leuchtender Würfel springt seine bunten Stufen hinauf.`,
    },
    play: {
      kicker: "So wird gespielt",
      title: rich("Tippen. Landen. ", { hl: "Musik machen." }),
      body: "Ein Finger, ein Beat und ein Song, der nur so gut klingt, wie du spielst.",
      steps: {
        tap: {
          title: "Tippen zum Springen",
          body: "Jeder Tipp ist ein Sprung, der einen Beat später auf der Stufe landet, die der Turm dann vor dich gedreht hat. Tippe in der Luft noch einmal, um über eine Lücke zu kommen. Läufst du gegen eine zu hohe Stufe oder fällst über die Kante, ist der Lauf vorbei.",
          alt: "Crescendo: der Würfel springt einen Turm aus goldenem Licht hinauf.",
        },
        beat: {
          title: "Lande auf dem Beat",
          body: "Lande haarscharf auf dem Beat für ein PERFECT oder genau in seiner Mitte für ein FLAWLESS. Jede Landung spielt die nächste Note des Songs, aufs Sample genau geplant, sodass ein perfekter Lauf exakt wie der Track klingt.",
          alt: "Breakneck: eine Flawless-Landung auf einem Teslaturm in einem elektrischen Sturm.",
        },
        combo: {
          title: "Bau die Combo auf",
          body: "Perfects in Folge klettern die Combo-Leiter hinauf: OVERDRIVE, HYPERDRIVE, STARBURST und SUPERNOVA vervielfachen deine Punkte bis zu x5, und die Spur deines Würfels wächst mit jeder Stufe. Halte sie bis 250, und die Leiste brennt in Regenbogenfarben.",
          alt: "Phantom Drift: eine Combo von 83 bei x4, STARBURST, auf einem dunklen Phonk-Turm.",
        },
      },
    },
    levels: {
      kicker: "Die Level",
      title: rich("Drei Welten. ", { hl: "Ein Beat." }),
      body: "Jedes Level hat seinen eigenen Song, seinen eigenen Turm und seine eigenen Himmel, und jeder Song wird schneller, je höher du kommst: von einem ruhigen Start bis 200 BPM, dann 210 und 220 für alle, die noch stehen.",
      worlds: {
        helix: "Helix Tower",
        sunset: "Sunset Drive",
        vertigo: "Vertigo",
      },
      items: {
        starlightSpire: {
          body: "Der ursprüngliche Neon-Aufstieg, mit dem alles beginnt.",
          alt: "Starlight Spire: ein Neon-Kristallturm mit leuchtenden bunten Stufen.",
        },
        phantomDrift: {
          body: "Düsterer Drift-Phonk mit kreischenden 808s und Lücken überall.",
          alt: "Phantom Drift: ein Chromturm in einer violetten Stadt bei Nacht.",
        },
        bassquake: {
          body: "Ein Turm aus Lautsprechern, deren Membranen mit dem Bass ausschlagen.",
          alt: "Bassquake: eine Lautsprechersäule mit Stufen aus Verstärkerkoffern, grün leuchtend.",
        },
        breakneck: {
          body: "Drum & Bass in einem elektrischen Sturm. Auf den Drops schlagen Blitze ein.",
          alt: "Breakneck: ein Teslaturm, in den ein Blitz einschlägt.",
        },
        crescendo: {
          body: "Spiel Klavier auf einer Reise vom Himmel in die Hölle, in dreizehn Kapiteln.",
          alt: "Crescendo: eine Säule aus goldenem Licht, die durch die Wolken aufsteigt.",
        },
        odyssey: {
          body: "Sei der Kriegstrommler in einem Abenteuer aus dreizehn Kapiteln.",
          alt: "Odyssey: ein Turm aus Kriegstrommeln über einem Schlachtfeld voller Banner.",
        },
        ironheart: {
          body: "Ein Uhrwerk-Reaktor, dessen Zahnräder im Takt ticken und dessen Kolben im Takt stampfen.",
          alt: "Ironheart: ein Fabrikturm aus Zahnrädern und Stahlträgern über glühendem Feuer.",
        },
        jackpot: {
          body: "Ein Casino-Turm aus Pokerchips, Slot-Walzen und einem kreisenden Roulettekessel.",
          alt: "Jackpot: ein Turm aus Pokerchips und Spielautomaten im Neon-Vegas.",
        },
        jadeSerpent: {
          body: "Tribal-Jungle-Drum & Bass in einem Tempel, um den sich eine Steinschlange windet.",
          alt: "Jade Serpent: ein bemooster Tempelturm, umschlungen von einer Steinschlange neben einem Wasserfall.",
        },
        leviathan: {
          body: "Steig aus dem Tiefseegraben zur Oberfläche auf, während auf den Drops Seeungeheuer heranstürmen.",
          alt: "Leviathan: ein Turm aus Wirbelknochen in der Tiefsee, biolumineszent leuchtend.",
        },
        kaleidofunk: {
          body: "70er-Funk, bei dem alles am Turm auf jedem Drop einen neuen Move tanzt.",
          alt: "Kaleidofunk: ein Funk-Turm mit Spiegelkugeln und Lautsprechern unter einer riesigen Discokugel.",
        },
        sunsetDrive: {
          body: "Rase einen Synthwave-Highway entlang und spring im Takt über Stacheln und Lücken.",
          alt: "Sunset Drive: eine Neonstrecke, die auf eine Synthwave-Sonne zuläuft.",
        },
        gravityRiot: {
          body: "Ein von Hand gebautes Level, in dem du im Takt springst, fliegst und die Schwerkraft umkehrst.",
          alt: "Gravity Riot: eine leuchtende Wellenspur schlängelt sich zwischen pinken Stacheln über einer Neonstadt.",
        },
      },
      more: "Es gibt noch mehr Level als diese, und neue werden heruntergeladen, sobald sie erscheinen, ganz ohne App-Update.",
    },
    mastery: {
      kicker: "Meisterschaft",
      title: rich("Leicht zu spielen. ", { hl: "Schwer zu meistern." }),
      body: "Ein Lauf endet nie mit einem FAILED-Bildschirm, nur mit einer Punktzahl, die es zu schlagen gilt. Und für alle, die im Takt leben, gibt es jede Menge zu jagen.",
      items: [
        {
          badge: "S++",
          title: "Noten und Flow",
          body: "Jeder Lauf wird nach deiner Genauigkeit von D bis S++ bewertet. Reihe Flawless-Treffer in einer ununterbrochenen Combo aneinander, um in einen Flow-Zustand zu kommen, von 1 bis 6.",
        },
        {
          badge: "#1",
          title: "Ranglisten",
          body: "Eine Wochen- und eine Allzeit-Rangliste für jedes Level, dazu eine Gesamtliste für alle zusammen. Such dir deinen eigenen Spitznamen aus und sieh, wo du stehst.",
        },
        {
          badge: "119",
          title: "Erfolge",
          body: "Abzeichen in fünf Seltenheitsstufen, Titel zum Tragen in den Ranglisten, wöchentliche Quests und eine Liga, die in Juwelen auszahlt. Manche davon werden nur eine Handvoll Spielender je besitzen.",
        },
        {
          badge: "26",
          title: "Würfel-Skins",
          body: "Verwandle deinen Würfel in einen Spielwürfel, eine Galaxie, einen Sturm in einer Kiste, einen Zauberwürfel, der sich wirklich dreht, und mehr. Jeder Skin funktioniert in jedem Level.",
        },
      ],
    },
    promises: {
      kicker: "Fair Play",
      title: rich("Gebaut auf ", { hl: "dem Beat." }),
      list: {
        lives: {
          title: "Keine Leben, kein Warten",
          body: "Nichts muss sich aufladen, und zwischen den Läufen gibt es keine Timer. Ein beendeter Lauf zeigt deine Punktzahl, und der nächste beginnt mit einem Tipp.",
        },
        sync: {
          title: "Synchron, aufs Sample genau",
          body: "Das Spiel läuft auf der Audio-Uhr und bewertet jeden Tipp in dem Moment, in dem dein Finger den Bildschirm berührt hat, nicht dann, wenn zufällig das nächste Bild gezeichnet wird.",
        },
        ads: {
          title: "Werbung, die nicht im Weg steht",
          body: "Keine in deinen ersten Läufen, nie während eines Laufs und keine Banner. Danach kann ab und zu eine kurze Werbung laufen, wenn du den Ergebnisbildschirm verlässt, und ein No Ads-Abo schaltet sie ab.",
        },
        fair: {
          title: "Ranglisten, denen du trauen kannst",
          body: "Unser Server spielt jeden Lauf Tipp für Tipp nach, bevor er gewertet wird. Die Punktzahl in der Rangliste ist also die, die wirklich gespielt wurde.",
        },
        save: {
          title: "Dein Fortschritt, sicher aufgehoben",
          body: "Dein Fortschritt wird ab dem ersten Lauf unter einem anonymen Konto gesichert. Melde dich mit Google oder Apple an, um ihn auf ein anderes Handy mitzunehmen.",
        },
        downloads: {
          title: "Neue Level, kein Update",
          body: "Neue Level werden beim ersten Spielen heruntergeladen und bleiben dann auf deinem Handy. Du kannst sie in den Einstellungen löschen, wann immer du den Platz brauchst.",
        },
      },
    },
    faq: {
      kicker: "Fragen",
      title: rich("Die kurzen ", { hl: "Antworten." }),
      body: rich(
        "Die längeren, und die zu Käufen und Konten, stehen auf der ",
        { link: "Support-Seite", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Kostet es etwas?",
          a: `Nein. ${beatBash.name} ist kostenlos, und jedes Level lässt sich spielen, ohne etwas auszugeben. Du kannst Juwelen für Würfel-Skins kaufen, ein Starter Bundle oder ein Abo, das die Werbung abschaltet.`,
        },
        {
          q: "Gibt es Werbung?",
          a: "Ja, aber dezent. Keine in deinen ersten Läufen, nie während eines Laufs und keine Banner. Danach kann ab und zu eine kurze Werbung laufen, wenn du den Ergebnisbildschirm verlässt. Das No Ads-Abo oder die 30 werbefreien Tage des Starter Bundle schalten sie ab.",
        },
        {
          q: "Sollte ich Kopfhörer tragen?",
          a: "Es hilft. Jede Landung spielt eine Note im Takt des Songs, und das Spiel gleicht die Audioverzögerung deines Handys aus, aber Bluetooth-Kopfhörer bringen eine eigene Verzögerung mit, die kein Spiel sehen kann. Kabelkopfhörer oder der Lautsprecher des Handys sind am genauesten.",
        },
        {
          q: "Brauche ich ein Konto oder eine Verbindung?",
          a: "Kein Konto: Ein anonymes sichert deinen Fortschritt, und du kannst dich mit Google oder Apple anmelden, um auf einem anderen Gerät zu spielen. Die Level, die mit der App kommen, laufen offline; ein neues Level braucht einmal eine Verbindung zum Herunterladen. Die Ranglisten brauchen ebenfalls eine.",
        },
        {
          q: "Läuft es auf meinem Handy?",
          a: "Es braucht Android 8.0 oder iOS 15.",
        },
        {
          q: "Ist es für Kinder geeignet?",
          a: "Es ist für ein allgemeines Publikum gemacht. Es gibt keinen Chat und keine Nachrichten. Andere Spielende sehen nur deinen Spitznamen, deine Punktzahlen und das Abzeichen und den Titel, die du in den Ranglisten trägst.",
        },
      ],
    },
    getIt: {
      kicker: "Hol dir das Spiel",
      free: "Kostenlos für Android und iOS.",
    },
  },
};

export default de;

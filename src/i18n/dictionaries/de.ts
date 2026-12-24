import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * German (du, as in the game), in the game's own vocabulary: Turm, Plünderer, Hügel, Welle,
 * Herzen, Münzen, Juwelen, Hüter, Rangliste, Hinweis (never "Tipp", which means a tap).
 */
const de: Dictionary = {
  site: {
    tagline: "Spiele, für die man gern die Haltestelle verpasst.",
    description: `${site.company} ist ein unabhängiges Studio für Handyspiele. Die Heimat von ${gemfire.name}, dem Match-3-Tower-Defense-Spiel, in dem jede Kombination einen Turm feuern lässt, und von ${beatBash.name}, dem Neon-Rhythmus-Arcadespiel.`,
    keywords: ["Handyspiele-Studio", "Match-3", "Tower Defense", "Rhythmusspiel", "Handyspiele", "Indie-Studio"],
    ogAlt: `${site.company}. Spiele, für die man gern die Haltestelle verpasst.`,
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
    menu: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    language: "Sprache",
  },

  clip: {
    play: "Abspielen",
    pause: "Pausieren",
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
    title: "Das ist nicht deine Haltestelle.",
    body: "Unter dieser Adresse gibt es nichts. Die Linie fährt in die andere Richtung zurück.",
    home: "Zurück zum Studio",
  },

  home: {
    hero: {
      title: "Spiele, für die man gern die Haltestelle verpasst.",
      body: `${site.company} ist ein kleines unabhängiges Studio, das Spiele für das Handy in deiner Tasche macht. Zurzeit sind es zwei: ${gemfire.name}, wo kombinierte Juwelen die Türme feuern lassen, und ${beatBash.name}, wo jede Landung den Song spielt.`,
    },
    games: {
      view: "Zum Spiel",
      gemfire: {
        alt: `${gemfire.name}-Titelbild: vier Türme auf einer Burgmauer feuern über einem Juwelenbrett auf eine Skelettarmee.`,
        status: "Jetzt für Android und iOS",
      },
      beatBash: {
        alt: `${beatBash.name}-Titelbild: das Logo des Spiels neben einem Neonturm, ein leuchtender Würfel springt seine Stufen hinauf.`,
        status: "Jetzt für Android",
      },
      nextTitle: "Das nächste",
      nextBody: `Alles, was wir bei ${gemfire.name} und ${beatBash.name} lernen, fließt in das, was danach kommt. Sobald es etwas Sehenswertes gibt, taucht es zuerst hier auf.`,
    },
    studio: {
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
      title: rich("Sag hallo. ", { hl: "Wir lesen alles." }),
      body: "Spielende, Presse, Plattformen und Partner landen alle im selben Postfach. Hilfeanfragen beantworten wir innerhalb von ein, zwei Tagen.",
      support: "Hilfe für Spielende",
    },
  },

  gemfire: {
    genre: "Match-3 trifft Tower Defense",
    pitch: "Juwelen kombinieren. Türme feuern. Die Mauer halten.",
    description: `${gemfire.name} ist ein Match-3-Tower-Defense-Spiel. Jede Kombination lässt den Turm derselben Farbe auf die Horde feuern, die auf deine Mauer zumarschiert. Überstehe die Wellen, wähle deine vier Türme und sieh, wie lange du durchhältst.`,
    ogAlt: `${gemfire.name}: Türme auf einer Burgmauer feuern über einem Juwelenbrett auf eine Skeletthorde.`,
    hero: {
      body: "Ein Match-3-Brett, an eine Burgmauer geschraubt. Bring drei Juwelen in eine Reihe, und der Turm dieser Farbe eröffnet das Feuer auf die Plünderer, die den Hügel herunterkommen. Halte die Mauer, verbessere dein Arsenal und nimm dir das nächste Kapitel vor.",
      chips: ["Kostenlos", "Android 8.0+", "iOS 15+", "Offline spielbar", "Keine Zwangswerbung"],
      stats: ["Level", "Türme zum Freischalten", "Gefährten zum Kennenlernen", "Zwangswerbung"],
    },
    play: {
      title: rich("Kombinieren. Aufrüsten. ", { hl: "Verteidigen." }),
      body: "Ein Brett, eine Mauer und ein Hügel voller Dinge, die herunterwollen. Jede Kombination ist ein abgefeuerter Schuss.",
      steps: {
        match: {
          title: "Kombinieren",
          body: "Zieh ein Juwel auf sein Nachbarfeld. Bring drei einer Farbe in eine Reihe, und der Turm dieser Farbe füllt sich mit Energie. Längere Reihen, mehr Energie. Kombiniere die Farbe, die gerade anrückt.",
        },
        power: {
          title: "Aufrüsten",
          body: "Juwelen kaufen stärkere Türme, und ein Zahnrad, das ein Plünderer fallen lässt, verbessert mitten im Kampf einen davon. Feuertöpfe, Heilungen und Schübe drehen eine schlechte Welle, und einen vollen Turm kannst du antippen, um alles auf einmal abzufeuern.",
        },
        defend: {
          title: "Verteidigen",
          body: "Plünderer kommen in Echtzeit den Hügel herunter. Ein Schuss schmerzt am meisten, wenn er einen Plünderer seiner eigenen Farbe trifft. Lässt du sie durch, brechen sie deine Mauer.",
        },
      },
    },
    arsenal: {
      title: rich("Dreißig Türme. ", { hl: "Du stellst vier auf." }),
      body: "Jeder Turm kann etwas anderes: verbrennen, bremsen, betäuben, überspringen. Du kaufst sie pro Farbe und verbesserst jeden auf fünf Sterne. Die letzten zehn sind legendär, tragen keine Farbe und feuern auf alles.",
      kit: "Die Ausrüstung",
      charms: "Talismane auf dem Brett",
      charmNotes: {
        prism: "Ein Regenbogenjuwel. Es zählt als die Farbe, mit der du es kombinierst.",
        lance: "Räumt seine ganze Reihe und Spalte mit einem Schlag ab.",
        stormglass: "Die ganze Turmreihe feuert auf alles auf dem Hügel.",
      },
    },
    campaign: {
      title: rich("Sechzehn Kapitel. ", { hl: "Dann Wellen ohne Ende." }),
      body: "Jedes Kapitel hat seine eigene Karte, seine eigenen Plünderer und seine eigenen Bosse vor dem Tor. Und wenn du eine Runde ohne Ziellinie willst, gibt es zwei weitere Spielweisen.",
    },
    companions: {
      title: "Einunddreißig Freunde, einer nach dem anderen.",
      body: "Monarch ist seit der ersten Schlacht an deiner Seite. Die anderen kommen beim Spielen dazu, und wen du auswählst, der steht auf den Bestenlisten für dich.",
    },
    promises: {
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
          a: "Es gibt keinen Chat, keine Nachrichten und keine Möglichkeit, dass Spieler einander kontaktieren. Andere Spieler sehen höchstens den Namen und den Gefährten, die du gewählt hast, und deine Punkte auf den Bestenlisten, und all das kannst du mit einem Tippen verbergen.",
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
      chips: ["Kostenlos spielbar", "Android 8.0+", "Steuerung mit einem Tipp", "Keine Leben", "Eigene Musik"],
      stats: ["Level", "Welten", "BPM an der Spitze", "Leben zu verlieren"],
    },
    play: {
      title: rich("Tippen. Landen. ", { hl: "Musik machen." }),
      body: "Ein Finger, ein Beat und ein Song, der nur so gut klingt, wie du spielst.",
      steps: {
        tap: {
          title: "Tippen zum Springen",
          body: "Jeder Tipp ist ein Sprung, der einen Beat später auf der Stufe landet, die der Turm dann vor dich gedreht hat. Tippe in der Luft noch einmal, um über eine Lücke zu kommen. Läufst du gegen eine zu hohe Stufe oder fällst über die Kante, ist der Lauf vorbei.",
        },
        beat: {
          title: "Lande auf dem Beat",
          body: "Lande haarscharf auf dem Beat für ein PERFECT oder genau in seiner Mitte für ein FLAWLESS. Jede Landung spielt die nächste Note des Songs, aufs Sample genau geplant, sodass ein perfekter Lauf exakt wie der Track klingt.",
        },
        combo: {
          title: "Bau die Combo auf",
          body: "Perfects in Folge klettern die Combo-Leiter hinauf: OVERDRIVE, HYPERDRIVE, STARBURST und SUPERNOVA vervielfachen deine Punkte bis zu x5, und die Spur deines Würfels wächst mit jeder Stufe. Halte sie bis 250, und die Leiste brennt in Regenbogenfarben.",
        },
      },
    },
    levels: {
      title: rich("Fünfundvierzig Level. ", { hl: "Drück auf Play." }),
      body: "Jedes Level hat seinen eigenen Song, seinen eigenen Look und seine eigene Geschichte, und das Tempo steigt mit dir bis auf 240 BPM. Tippe auf ein Cover und hör dreißig Sekunden rein.",
      worlds: {
        helix: "Klettere einen Turm hinauf, der sich zur Musik dreht, eine Stufe pro Beat, so lange du durchhältst.",
        skyway: "Lauf über eine Straße am Himmel. Wische um alles herum, was im Weg steht, und fang unterwegs die Melodie ein.",
      },
      listen: "Anhören",
      stop: "Stopp",
    },
    mastery: {
      title: rich("Leicht zu spielen. ", { hl: "Schwer zu meistern." }),
      body: "Ein Lauf endet nie mit einem FAILED-Bildschirm, nur mit einer Punktzahl, die es zu schlagen gilt. Und für alle, die im Takt leben, gibt es jede Menge zu jagen.",
      items: [
        {
          title: "Noten und Flow",
          body: "Jeder Lauf wird nach deiner Genauigkeit von D bis S++ bewertet. Reihe Flawless-Treffer in einer ununterbrochenen Combo aneinander, um in einen Flow-Zustand zu kommen, von 1 bis 6.",
        },
        {
          title: "Ranglisten",
          body: "Eine Wochen- und eine Allzeit-Rangliste für jedes Level, dazu eine Gesamtliste für alle zusammen. Such dir deinen eigenen Spitznamen aus und sieh, wo du stehst.",
        },
        {
          title: "Erfolge",
          body: "Abzeichen in sechs Seltenheitsstufen, Titel zum Tragen in den Ranglisten, wöchentliche Quests und eine Liga, die in Juwelen auszahlt. Manche davon werden nur eine Handvoll Spielender je besitzen.",
        },
        {
          title: "Würfel-Skins",
          body: "Verwandle deinen Würfel in einen Spielwürfel, eine Galaxie, einen Sturm in einer Kiste, einen Zauberwürfel, der sich wirklich dreht, und mehr. Jeder Skin funktioniert in jedem Level.",
        },
      ],
    },
    promises: {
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
      free: "Kostenlos für Android.",
    },
  },
};

export default de;

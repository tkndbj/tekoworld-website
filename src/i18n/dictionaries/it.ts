import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * Italian (tu, as in the game), in the game's own vocabulary: torretta, predone, collina,
 * ondata, cuori, monete, gemme, custode, classifica, indizio.
 */
const it: Dictionary = {
  site: {
    tagline: "Giochi per cui vale la pena perdere la fermata.",
    description: `${site.company} è uno studio indipendente di giochi per smartphone. La casa di ${gemfire.name}, il gioco match-3 e tower defense in cui ogni abbinamento fa sparare una torretta, e di ${beatBash.name}, il gioco arcade ritmico al neon.`,
    keywords: [
      "studio di giochi per smartphone",
      "gioco match-3",
      "tower defense",
      "gioco ritmico",
      "giochi per smartphone",
      "studio indipendente",
    ],
    ogAlt: `${site.company}. Giochi per cui vale la pena perdere la fermata.`,
    skip: "Vai al contenuto",
  },

  nav: {
    main: "Principale",
    home: `Home di ${site.company}`,
    games: "Giochi",
    studio: "Studio",
    support: "Assistenza",
    privacy: "Privacy",
    terms: "Termini",
    deleteData: "Elimina i tuoi dati",
    credits: "Crediti",
    menu: "Menu",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    language: "Lingua",
  },

  clip: {
    play: "Riproduci",
    pause: "Metti in pausa",
  },

  footer: {
    blurb:
      "Uno studio indipendente di giochi per smartphone. Facciamo giochi piccoli e rumorosi, con meccaniche vere sotto i brillantini, e li pubblichiamo da soli.",
    studio: "Studio",
    smallPrint: "Le note legali",
    copyright: (year: number) =>
      `© ${year} ${site.entity}, che opera come ${site.company}. ${gemfire.name}, ${beatBash.name} e le loro illustrazioni sono di proprietà di ${site.company}.`,
  },

  suggest: {
    text: "Questa pagina è disponibile anche in italiano.",
    action: "Leggi in italiano",
    dismiss: "Chiudi",
  },

  legal: {
    lastUpdated: "Ultimo aggiornamento:",
    inShort: "In breve",
    translated:
      "Questa è una traduzione dell'originale in inglese. Se i due testi dovessero differire, vale quello inglese.",
    original: "Leggi l'originale in inglese",
  },

  mail: {
    support: "Assistenza",
    privacy: "Richiesta sulla privacy",
    child: "Privacy dei minori",
    terms: "Domanda sui termini",
    security: "Sicurezza",
    deleteAccount: "Elimina il mio account",
    deleteSome: "Elimina parte dei miei dati",
  },

  store: {
    comingSoon: "Presto su Google Play e sull'App Store",
    googlePlay: "Disponibile su Google Play",
    appStore: "Scarica dall'App Store",
  },

  notFound: {
    meta: "Pagina non trovata",
    title: "Questa non è la tua fermata.",
    body: "A questo indirizzo non c'è niente. La linea riparte nell'altra direzione.",
    home: "Torna allo studio",
  },

  home: {
    hero: {
      title: "Giochi per cui vale la pena perdere la fermata.",
      body: `${site.company} è un piccolo studio indipendente che crea giochi per lo smartphone che hai in tasca. Per ora sono due: ${gemfire.name}, dove abbinare le gemme fa sparare le torrette, e ${beatBash.name}, dove ogni atterraggio suona la canzone.`,
    },
    games: {
      view: "Vedi il gioco",
      gemfire: {
        alt: `Illustrazione di ${gemfire.name}: quattro torrette sulle mura di un castello sparano a un esercito di scheletri sopra una griglia di gemme.`,
        status: "Già disponibile su Android e iOS",
      },
      beatBash: {
        alt: `Illustrazione di ${beatBash.name}: il logo del gioco accanto a una torre al neon, su cui un cubo luminoso salta di gradino in gradino.`,
        status: "Ora disponibile su Android",
      },
      nextTitle: "Il prossimo",
      nextBody: `Tutto ciò che impariamo con ${gemfire.name} e ${beatBash.name} finisce in quello che verrà dopo. Quando ci sarà qualcosa che vale la pena mostrare, comparirà prima qui.`,
    },
    studio: {
      title: rich("Squadra piccola. ", { hl: "Esplosioni grandi." }),
      body: `${site.company} è uno studio indipendente con sede a ${placeName("it")}. Facciamo giochi per smartphone come vorremmo che se ne facessero di più: onesti nelle meccaniche, generosi con chi gioca, e finiti.`,
      pillars: {
        mechanics: {
          title: "Prima le meccaniche",
          body: "Un gioco deve essere interessante anche con gli effetti spenti. Proviamo la regola prima di disegnare una sola gemma, e se la regola non diverte su una griglia grigia, non esce.",
        },
        thumb: {
          title: "Rispetto per il pollice",
          body: "Partite brevi, pulsanti grandi e niente di importante nascosto dietro un timer. Un gioco per smartphone si gioca sull'autobus. Sull'autobus deve essere fantastico.",
        },
        phone: {
          title: "Gira sul telefono che hai",
          body: "Sviluppiamo per dispositivi di qualche anno fa e li proviamo per primi. Se un livello gira male sul tuo telefono, è un nostro errore, non un tuo requisito.",
        },
        self: {
          title: "Pubblicato e seguito da noi",
          body: "Nessun editore tra te e noi. Le stesse persone che fanno il gioco leggono la posta dell'assistenza, e un bug segnalato da un giocatore lo corregge chi ha scritto quel codice.",
        },
      },
    },
    contact: {
      title: rich("Scrivici. ", { hl: "Leggiamo tutto." }),
      body: "Giocatori, stampa, piattaforme e partner scrivono tutti alla stessa casella. Le richieste di assistenza ricevono risposta in un paio di giorni.",
      support: "Assistenza giocatori",
    },
  },

  gemfire: {
    genre: "Match-3 e tower defense",
    pitch: "Abbina gemme. Spara con le torrette. Difendi le mura.",
    description: `${gemfire.name} è un gioco match-3 e tower defense. Ogni abbinamento fa sparare la torretta dello stesso colore sull'orda che marcia verso le tue mura. Supera le ondate, scegli le tue quattro torrette e scopri quanto resisti.`,
    ogAlt: `${gemfire.name}: torrette sulle mura di un castello sparano a un'orda di scheletri sopra una griglia di gemme.`,
    hero: {
      body: "Una griglia match-3 imbullonata alle mura di un castello. Allinea tre gemme e la torretta di quel colore apre il fuoco sui predoni che scendono dalla collina. Difendi le mura, potenzia il tuo arsenale e affronta il capitolo successivo.",
      chips: ["Gratis", "Android 8.0+", "iOS 15+", "Si gioca offline", "Nessuna pubblicità obbligatoria"],
      stats: ["livelli", "torrette da sbloccare", "compagni da conoscere", "pubblicità obbligatorie"],
    },
    play: {
      title: rich("Abbina. Potenzia. ", { hl: "Difendi." }),
      body: "Una griglia, delle mura e una collina piena di cose che vogliono scendere. Ogni abbinamento è un colpo sparato.",
      steps: {
        match: {
          title: "Abbina",
          body: "Trascina una gemma sulla vicina. Allineane tre dello stesso colore e la torretta di quel colore si riempie di energia. Più lunga la fila, più energia. Abbina il colore che sta arrivando.",
        },
        power: {
          title: "Potenzia",
          body: "Le gemme comprano torrette più forti, e un ingranaggio lasciato cadere da un predone ne potenzia una a metà battaglia. Vasi di fuoco, cure e cariche ribaltano un'ondata storta, e una torretta piena si può toccare per scaricare tutto in un colpo.",
        },
        defend: {
          title: "Difendi",
          body: "I predoni scendono dalla collina in tempo reale. Un colpo fa più male quando centra un predone del suo stesso colore. Se li lasci passare, ti sfondano le mura.",
        },
      },
    },
    arsenal: {
      title: rich("Trenta torrette. ", { hl: "Ne schieri quattro." }),
      body: "Ogni torretta fa qualcosa di diverso: brucia, rallenta, stordisce, rimbalza. Si comprano per colore e si potenziano fino a cinque stelle. Le ultime dieci sono leggendarie, non hanno colore e sparano a tutto.",
      kit: "Lo zaino",
      charms: "Amuleti sulla griglia",
      charmNotes: {
        prism: "Una gemma arcobaleno. Vale come il colore con cui la abbini.",
        lance: "Libera tutta la sua riga e la sua colonna in un colpo solo.",
        stormglass: "Tutta la fila di torrette spara a tutto ciò che è sulla collina.",
      },
    },
    campaign: {
      title: rich("Sedici capitoli. ", { hl: "Poi ondate senza fine." }),
      body: "Ogni capitolo ha la sua mappa, i suoi predoni e i suoi boss alle porte. E quando vuoi una partita senza traguardo, ci sono altri due modi di giocare.",
    },
    companions: {
      title: "Trentuno amici, uno alla volta.",
      body: "Monarch è con te dalla prima battaglia. Gli altri si uniscono mentre giochi, e quello che scegli ti rappresenta nelle classifiche.",
    },
    promises: {
      title: rich("Sei cose che ", { hl: "non faremo." }),
      list: {
        ads: {
          title: "Nessuna pubblicità obbligatoria",
          body: "Niente pubblicità tra i livelli e niente banner. Ogni video del gioco lo guardi solo se tocchi tu il pulsante, in cambio di cuori, monete o un indizio, e c'è un limite giornaliero per tutti.",
        },
        offline: {
          title: "Si gioca senza campo",
          body: "Ogni assedio gira sul tuo telefono anche in modalità aereo. La classifica, il negozio e i video con premio hanno bisogno di connessione; il gioco no.",
        },
        save: {
          title: "I tuoi progressi sui nostri server",
          body: "I progressi si salvano nel cloud fin dal primo avvio, con un account anonimo. Accedi con Google o Apple e sopravvivono a un telefono perso o cambiato.",
        },
        grind: {
          title: "Niente che costringa a pagare",
          body: "Ogni livello si può finire senza spendere nulla. Monete e gemme si guadagnano sulle mura; comprarle fa risparmiare tempo, non compra il finale.",
        },
        chat: {
          title: "Niente chat, niente sconosciuti",
          body: "Non ci sono messaggi né modi per i giocatori di contattarsi. Gli altri vedono solo il tuo nome da custode e il tuo punteggio in classifica, e basta un tocco per nasconderli.",
        },
        phone: {
          title: "Gira sul telefono che hai",
          body: "Da Android 8.0 o iOS 15 in su. Creato e provato prima su telefoni di qualche anno fa, perché sono quelli che ha la maggior parte delle persone.",
        },
      },
    },
    faq: {
      title: rich("Le risposte ", { hl: "brevi." }),
      body: rich(
        "Quelle lunghe, e quelle su acquisti e account, sono nella ",
        { link: "pagina di assistenza", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Costa qualcosa?",
          a: `No. ${gemfire.name} è gratis, e ogni livello si può finire senza spendere nulla. Ci sono acquisti facoltativi di monete, gemme e fiaschette di cuori più grandi per chi vuole costruire più in fretta.`,
        },
        {
          q: "Ci sono pubblicità?",
          a: "Solo quelle che scegli tu. Niente pubblicità tra i livelli e niente banner. Ogni video del gioco lo guardi solo se tocchi tu il pulsante, in cambio di cuori, monete o un indizio, e puoi finire tutto il gioco senza guardarne nemmeno uno.",
        },
        {
          q: "Mi servono un account o una connessione?",
          a: "Né l'uno né l'altra. Ogni livello gira sul tuo telefono senza campo. Un account anonimo conserva i tuoi progressi; accedi con Google o Apple solo se vuoi che sopravvivano alla perdita del telefono.",
        },
        {
          q: "Funzionerà sul mio telefono?",
          a: "Servono Android 8.0 o iOS 15 e poco altro. È fatto per telefoni di qualche anno fa e viene provato prima su quelli.",
        },
        {
          q: "È sicuro per i bambini?",
          a: "Non ci sono chat né messaggi, e i giocatori non possono contattarsi tra loro. Le uniche cose che un altro giocatore può vedere sono il nome e il compagno che hai scelto e i tuoi punteggi in classifica, e puoi nascondere tutto con un tocco.",
        },
      ],
    },
    getIt: {
      kicker: "Scarica il gioco",
      free: "Gratis su Android e iOS.",
    },
  },

  beatBash: {
    genre: "Arcade ritmico",
    pitch: "Ogni salto è una nota. Ogni atterraggio è un battito.",
    description: `${beatBash.name} è un gioco arcade ritmico al neon. Tocca a tempo per saltare su torri che girano al ritmo della musica, e ogni atterraggio suona la nota successiva della canzone. Concatena i Perfect in combo enormi mentre il tempo sale fino a 200 BPM e oltre, e conquista la vetta delle classifiche settimanali.`,
    ogAlt: `${beatBash.name}: il logo del gioco accanto a una torre al neon, su cui un cubo luminoso salta di gradino in gradino.`,
    hero: {
      body: "Una torre gira di un gradino a ogni battito. Tocca e il tuo cubo salta, atterrando esattamente un battito dopo sul gradino che ha davanti, e quell'atterraggio suona la nota successiva della canzone. Se prendi il ritmo, la musica la stai facendo tu. Ogni canzone parte tranquilla e accelera, fase dopo fase, finché non stai volando.",
      chips: ["Gratis", "Android 8.0+", "Si gioca con un tocco", "Niente vite", "Musica originale"],
      stats: ["livelli", "mondi", "BPM in cima", "vite da perdere"],
    },
    play: {
      title: rich("Tocca. Atterra. ", { hl: "Fai la musica." }),
      body: "Un dito, un battito, e una canzone che suona bene solo quanto suoni bene tu.",
      steps: {
        tap: {
          title: "Tocca per saltare",
          body: "Ogni tocco è un salto che atterra un battito dopo su qualunque gradino la torre ti abbia portato davanti. Tocca di nuovo a mezz'aria per superare un vuoto. Se vai a sbattere contro un gradino troppo alto, o cadi dal bordo, la partita finisce.",
        },
        beat: {
          title: "Atterra sul battito",
          body: "Atterra a un soffio dal battito per un PERFECT, o proprio nel suo cuore per un FLAWLESS. Ogni atterraggio suona la nota successiva della canzone, programmata al campione, così una partita perfetta suona esattamente come il brano.",
        },
        combo: {
          title: "Concatena la combo",
          body: "I Perfect di fila fanno salire la scala delle combo: OVERDRIVE, HYPERDRIVE, STARBURST e SUPERNOVA, moltiplicando il punteggio fino a x5, mentre la scia del tuo cubo cresce a ogni livello. Arriva a 250 e la barra si accende di arcobaleno.",
        },
      },
    },
    levels: {
      title: rich("Quarantacinque livelli. ", { hl: "Premi play." }),
      body: "Ogni livello ha la sua canzone, il suo stile e la sua storia, e il tempo sale insieme a te fino a 240 BPM. Tocca una copertina per ascoltarne trenta secondi.",
      worlds: {
        helix: "Scala una torre che gira a tempo di musica, un gradino per battito, finché resisti.",
        skyway: "Corri su una strada nel cielo. Scorri per evitare gli ostacoli e raccogli la melodia lungo la via.",
      },
      listen: "Ascolta",
      stop: "Ferma",
    },
    mastery: {
      title: rich("Facile da giocare. ", { hl: "Difficile da padroneggiare." }),
      body: "Le partite non finiscono mai con una schermata FAILED, solo con un punteggio da battere. E per chi vive a tempo di musica, c'è tanto da inseguire.",
      items: [
        {
          title: "Voti e flow",
          body: "Ogni partita riceve un voto da D a S++ in base alla tua precisione. Concatena colpi Flawless in un'unica combo senza interruzioni per entrare in uno stato di flow, da 1 fino a 6.",
        },
        {
          title: "Classifiche",
          body: "Una classifica settimanale e una di sempre per ogni livello, più una classifica generale che li somma tutti. Scegli il tuo nickname e scopri a che punto sei.",
        },
        {
          title: "Obiettivi",
          body: "Distintivi in sei rarità, titoli da sfoggiare nelle classifiche, missioni settimanali e una lega che paga in gemme. Alcuni li possiederà solo una manciata di giocatori.",
        },
        {
          title: "Skin per il cubo",
          body: "Vesti il tuo cubo da dado, da galassia, da tempesta in scatola, da cubo magico che gira davvero, e altro ancora. Ogni skin funziona in ogni livello.",
        },
      ],
    },
    promises: {
      title: rich("Costruito ", { hl: "sul ritmo." }),
      list: {
        lives: {
          title: "Niente vite, niente attese",
          body: "Niente da ricaricare e nessun timer tra una partita e l'altra. Una partita che finisce mostra il tuo punteggio, e la successiva parte con un tocco.",
        },
        sync: {
          title: "A tempo, al campione",
          body: "Il gioco segue l'orologio dell'audio e giudica ogni tocco nel momento in cui il tuo dito ha toccato lo schermo, non quando è capitato di disegnare il fotogramma successivo.",
        },
        ads: {
          title: "Pubblicità che non danno fastidio",
          body: "Nessuna nelle prime partite, mai durante una partita, e niente banner. Dopo, ogni tanto può partire una breve pubblicità quando esci dalla schermata dei risultati, e un abbonamento No Ads le spegne.",
        },
        fair: {
          title: "Classifiche di cui fidarsi",
          body: "Il nostro server rigioca ogni partita tocco per tocco prima di metterla in classifica, così il punteggio che vedi è quello giocato davvero.",
        },
        save: {
          title: "I tuoi progressi, al sicuro",
          body: "I progressi si salvano fin dalla prima partita con un account anonimo. Accedi con Google o Apple per portarli su un altro telefono.",
        },
        downloads: {
          title: "Nuovi livelli, senza aggiornamenti",
          body: "I nuovi livelli si scaricano la prima volta che li giochi e poi restano sul tuo telefono. Puoi cancellarli da Settings quando ti serve spazio.",
        },
      },
    },
    faq: {
      title: rich("Le risposte ", { hl: "brevi." }),
      body: rich(
        "Quelle lunghe, e quelle su acquisti e account, sono nella ",
        { link: "pagina di assistenza", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Costa qualcosa?",
          a: `No. ${beatBash.name} è gratis, e ogni livello si può giocare senza spendere nulla. Puoi comprare gemme per le skin del cubo, uno Starter Bundle o un abbonamento che spegne le pubblicità.`,
        },
        {
          q: "Ci sono pubblicità?",
          a: "Sì, con discrezione. Nessuna nelle prime partite, mai durante una partita, e niente banner. Dopo, ogni tanto può partire una breve pubblicità quando esci dalla schermata dei risultati. L'abbonamento No Ads, o i 30 giorni senza pubblicità dello Starter Bundle, le spengono.",
        },
        {
          q: "Conviene usare le cuffie?",
          a: "Aiuta. Ogni atterraggio suona una nota a tempo con la canzone, e il gioco tiene conto del ritardo audio del tuo telefono, ma le cuffie Bluetooth aggiungono un ritardo tutto loro che nessun gioco può vedere. Le cuffie con il filo o l'altoparlante del telefono sono le più precise.",
        },
        {
          q: "Mi servono un account o una connessione?",
          a: "Nessun account: ce n'è uno anonimo che conserva i tuoi progressi, e puoi accedere con Google o Apple per giocare su un altro dispositivo. I livelli inclusi nell'app si giocano offline; un livello nuovo ha bisogno di una connessione una volta, per scaricarlo. Anche le classifiche ne hanno bisogno.",
        },
        {
          q: "Funzionerà sul mio telefono?",
          a: "Servono Android 8.0 o iOS 15.",
        },
        {
          q: "È adatto ai bambini?",
          a: "È fatto per un pubblico generale. Non ci sono chat né messaggi. Le sole cose che gli altri giocatori possono vedere sono il tuo nickname, i tuoi punteggi, e i distintivi e il titolo che sfoggi nelle classifiche.",
        },
      ],
    },
    getIt: {
      kicker: "Scarica il gioco",
      free: "Gratis su Android.",
    },
  },
};

export default it;

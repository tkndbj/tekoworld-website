import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * Polish (ty, as in the game), in the game's own vocabulary: wieża, najeźdźca, wzgórze, fala,
 * serca, monety, klejnoty, strażnik, ranking, podpowiedź, poziom, rozdział.
 *
 * Two rules the game learned the hard way: the player is never addressed in the past tense
 * (wygrałeś / wygrałaś is gendered), and a count takes one of three noun forms, which
 * `plural` picks rather than assuming English's two.
 */
const plural = (n: number, one: string, few: string, many: string) => {
  const form = new Intl.PluralRules("pl").select(n);
  return `${n} ${form === "one" ? one : form === "few" ? few : many}`;
};

const pl: Dictionary = {
  site: {
    tagline: "Gry mobilne z ogniem w środku.",
    description: `${site.company} to niezależne studio gier mobilnych. Dom gry ${gemfire.name}, łączącej układanie trójek z obroną wież, w której każde dopasowanie odpala wieżę, oraz ${beatBash.name}, neonowej gry rytmicznej w stylu arcade.`,
    keywords: ["studio gier mobilnych", "gra match-3", "tower defense", "gra rytmiczna", "gry mobilne", "niezależne studio"],
    ogAlt: `${site.company}: wieże na murach zamku strzelają do hordy szkieletów ponad planszą z klejnotami.`,
    skip: "Przejdź do treści",
  },

  nav: {
    main: "Menu główne",
    home: `${site.company}, strona główna`,
    games: "Gry",
    studio: "Studio",
    support: "Pomoc",
    privacy: "Prywatność",
    terms: "Regulamin",
    deleteData: "Usuń swoje dane",
    credits: "Twórcy",
    play: "Nasze gry",
    menu: "Menu",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    language: "Język",
  },

  footer: {
    blurb:
      "Niezależne studio gier mobilnych. Robimy małe, głośne gry z prawdziwą mechaniką pod błyskotkami i sami je wydajemy.",
    studio: "Studio",
    smallPrint: "Drobny druk",
    copyright: (year: number) =>
      `© ${year} ${site.entity} (nazwa handlowa: ${site.company}). ${gemfire.name}, ${beatBash.name} i grafiki z tych gier są własnością ${site.company}.`,
  },

  suggest: {
    text: "Ta strona jest dostępna także po polsku.",
    action: "Czytaj po polsku",
    dismiss: "Zamknij",
  },

  legal: {
    lastUpdated: "Ostatnia aktualizacja:",
    inShort: "W skrócie",
    translated:
      "To jest tłumaczenie angielskiego oryginału. Jeśli oba teksty się różnią, obowiązuje tekst angielski.",
    original: "Czytaj angielski oryginał",
  },

  mail: {
    support: "Pomoc",
    privacy: "Wniosek dotyczący prywatności",
    child: "Prywatność dzieci",
    terms: "Pytanie o regulamin",
    security: "Bezpieczeństwo",
    deleteAccount: "Usuń moje konto",
    deleteSome: "Usuń część moich danych",
  },

  store: {
    comingSoon: "Wkrótce w Google Play i App Store",
    googlePlay: "Pobierz z Google Play",
    appStore: "Pobierz w App Store",
  },

  notFound: {
    meta: "Nie znaleziono strony",
    kicker: "Błąd 404",
    title: "W tym miejscu mur nie ma bramy.",
    body: "Pod tym adresem nic nie ma. Najeźdźcy już sprawdzili, a w takich sprawach są bardzo dokładni.",
    home: "Wróć do studia",
    game: `Zobacz ${gemfire.name}`,
  },

  home: {
    hero: {
      chip: "Niezależne studio gier mobilnych",
      title: rich("Robimy gry", "\n", "z ", { hl: "ogniem" }, " w środku."),
      body: `${site.company} tworzy małe, uczciwe w mechanice gry na telefon, który nosisz w kieszeni. ${gemfire.name} to plansza do układania trójek przykręcona do murów zamku, na której każde dopasowanie odpala wieżę. ${beatBash.name} to ta z rytmem: stukasz w takt i wspinasz się po neonowych wieżach w rytm muzyki.`,
      explore: "Zobacz nasze gry",
      about: "O studiu",
      stats: ["gry w kuźni", "platformy", "poziomów do zdobycia", "szkieletów do zatrzymania"],
    },
    ticker: [
      gemfire.name,
      "Trójki i obrona wież",
      beatBash.name,
      "Neonowy rytm arcade",
      "Android",
      "iOS",
      site.company,
      "Utrzymaj mur",
      "Trafiaj w rytm",
    ],
    games: {
      kicker: "Nasze gry",
      title: rich("Dwie gry. ", { hl: "Wszystko w nich." }),
      body: "Wydajemy jedną grę naraz i pracujemy nad każdą także po premierze. Jedna to oblężenie, druga to piosenka, a obie stoją na prawdziwych zasadach.",
      view: "Zobacz grę",
      gemfire: {
        alt: `Grafika z gry ${gemfire.name}: cztery wieże na murach zamku strzelają do armii szkieletów ponad planszą z klejnotami.`,
        status: "Już na Androidzie i iOS",
      },
      beatBash: {
        alt: `Grafika z gry ${beatBash.name}: logo gry obok neonowej wieży, po której stopniach skacze świecąca kostka.`,
        status: "Wkrótce",
      },
      nextKicker: "Miejsce 03",
      nextTitle: "Następna",
      nextBody: `Wszystko, czego uczymy się przy grach ${gemfire.name} i ${beatBash.name}, trafi do tego, co powstanie potem. Gdy będzie coś wartego pokazania, pojawi się najpierw tutaj.`,
      sealed: "Zapieczętowane",
    },
    studio: {
      kicker: "Studio",
      title: rich("Mały zespół. ", { hl: "Wielkie wybuchy." }),
      body: `${site.company} to niezależne studio. Siedziba: ${placeName("pl")}. Robimy gry mobilne tak, jak chcielibyśmy, żeby robiono ich więcej: uczciwe w mechanice, hojne dla grających i skończone.`,
      pillars: {
        mechanics: {
          title: "Najpierw mechanika",
          body: "Gra musi być ciekawa nawet z wyłączonymi efektami. Sprawdzamy zasadę, zanim narysujemy choć jeden klejnot, a jeśli zasada nie bawi na szarej siatce, nie trafia do gry.",
        },
        thumb: {
          title: "Szacunek dla kciuka",
          body: "Krótkie rozgrywki, duże przyciski i nic ważnego schowanego za licznikiem czasu. W gry na telefon gra się w autobusie. W autobusie gra ma być świetna.",
        },
        phone: {
          title: "Działa na twoim telefonie",
          body: "Tworzymy z myślą o urządzeniach sprzed kilku lat i to na nich testujemy najpierw. Jeśli poziom działa źle na twoim telefonie, to nasz błąd, a nie twój problem ze sprzętem.",
        },
        self: {
          title: "Sami wydajemy, sami odpowiadamy",
          body: "Między tobą a nami nie ma wydawcy. Te same osoby, które robią grę, czytają skrzynkę pomocy, a błąd zgłoszony przez gracza poprawia ten, kto napisał dany kod.",
        },
      },
    },
    contact: {
      kicker: "Kontakt",
      title: rich("Napisz do nas. ", { hl: "Czytamy wszystko." }),
      body: "Gracze, prasa, platformy i partnerzy trafiają do tej samej skrzynki. Na pytania o pomoc odpowiadamy w ciągu dnia lub dwóch.",
      support: "Pomoc dla graczy",
    },
  },

  gemfire: {
    genre: "Trójki i obrona wież",
    pitch: "Dopasuj klejnoty. Odpal wieże. Utrzymaj mur.",
    description: `${gemfire.name} to gra łącząca układanie trójek z obroną wież. Każde dopasowanie na planszy odpala wieżę tego samego koloru w hordę maszerującą na twój zamek. Przetrwaj fale, ulepszaj wieże i zbuduj królestwo.`,
    ogAlt: `${gemfire.name}: wieże na murach zamku strzelają do hordy szkieletów ponad planszą z klejnotami.`,
    hero: {
      body: "Plansza do układania trójek przykręcona do murów zamku. Ułóż trzy klejnoty, a wieża tego koloru otworzy ogień do najeźdźców schodzących ze wzgórza. Utrzymaj mur, ulepsz arsenał i zbuduj za nim królestwo.",
      chips: ["Za darmo", "Android 8.0+", "iOS 15+", "Działa offline", "Bez wymuszonych reklam"],
      stats: ["ręcznie budowanych bitew", "wież do odblokowania", "towarzyszy do poznania", "wymuszonych reklam"],
      splashAlt: `Ekran tytułowy gry ${gemfire.name}: trzy wieże na kamiennych cokołach strzelają do hordy cienistych stworów w deszczu klejnotów.`,
    },
    play: {
      kicker: "Jak się gra",
      title: rich("Dopasuj. Wzmocnij. ", { hl: "Obroń." }),
      body: "Jedna plansza, jeden mur i wzgórze pełne stworów, które chcą z niego zejść. Każde dopasowanie to oddany strzał.",
      steps: {
        match: {
          title: "Dopasuj",
          body: "Przeciągnij klejnot na sąsiednie pole. Ułóż trzy w jednym kolorze, a wieża tego koloru napełni się energią. Dłuższy rząd, więcej energii. Dopasowuj kolor, który nadciąga.",
          alt: `Ekran bitwy w grze ${gemfire.name}: cztery wieże na murze nad planszą z klejnotami strzelają do szkieletów i szlamów w lochu.`,
        },
        power: {
          title: "Wzmocnij",
          body: "Za klejnoty kupisz mocniejsze wieże, a zębatka upuszczona przez najeźdźcę ulepszy jedną w trakcie walki. Garnki ognia, leczenie i doładowania odwracają złą falę, a pełną wieżę można dotknąć, by wystrzelić wszystko naraz.",
          alt: "Rząd ulepszonych wież świeci na murze, a niżej na planszy rozbłyska łańcuch czerwonych klejnotów-serc.",
        },
        defend: {
          title: "Obroń",
          body: "Najeźdźcy schodzą ze wzgórza w czasie rzeczywistym. Strzał boli najbardziej, gdy trafi najeźdźcę we własnym kolorze. Przepuść ich, a rozbiją mur. Utrzymaj go, a królestwo urośnie.",
          alt: "Izometryczna wyspa rośnie od ogrodzonej działki do pełnego zamku, a przygląda się temu żabi towarzysz w koronie.",
        },
      },
    },
    arsenal: {
      kicker: "Arsenał",
      title: rich("Dwadzieścia wież. ", { hl: "Każda po pięć gwiazdek." }),
      body: "Każdą wieżę kupuje się dla danego koloru i ulepsza do pięciu gwiazdek. Pierwsze dziesięć kosztuje monety. Kolejne dziesięć kosztuje klejnoty, a każda z nich to dorosła wersja wieży, którą już znasz.",
      art: "Trzy wieże, zielona, czerwona i cyjanowa, na szarych cokołach, każda strzela płomiennym pociskiem.",
      tier1: "Poziom I",
      tier1Sub: "za monety",
      tier2: "Poziom II",
      tier2Sub: "za klejnoty",
      kit: "Plecak",
      charms: "Amulety na planszy",
      charmNotes: {
        prism: "Tęczowy klejnot. Liczy się jako kolor, z którym go dopasujesz.",
        lance: "Czyści cały swój rząd i kolumnę jednym uderzeniem.",
        stormglass: "Cała linia wież strzela do wszystkiego na wzgórzu.",
      },
    },
    campaign: {
      kicker: "Kampania",
      title: rich("Trzy fronty. ", { hl: "Potem długa noc." }),
      body: "Trzydzieści ręcznie budowanych oblężeń w trzech rozdziałach, każdy z własnym wrogiem i własnym bossem u bram. Obok nich stoi Nieskończona Warta: fale bez końca i miejsce w rankingu za to, jak długo wytrwasz.",
      chapter: (n: number) => `Rozdział ${n}`,
      sieges: (n: number) => plural(n, "oblężenie", "oblężenia", "oblężeń"),
      taglines: {
        thornwatch: "Karm wieże. Utrzymaj linię.",
        broodmarch: "Coś wykluwa się na bagnach.",
        barrowfell: "Umarli nie zatrzymują się pod murem.",
      },
      atTheGate: "U bram",
      infinite: "Tryb nieskończony",
      endlessPoints: [
        "Walka nigdy się nie kończy.",
        "Z każdą falą wrogowie są silniejsi.",
        "Wywalcz swoje miejsce w rankingu.",
      ],
    },
    kingdom: {
      kicker: "Między oblężeniami",
      title: rich("Zbuduj ", { hl: "królestwo." }),
      body: "Monety zdobyte na murach wydaje się za nimi. Kup ziemię, zamień ogrodzoną działkę w zamek i rozstaw domy, sale, mury i ogrody na polu kafelków, jak tylko chcesz. Każdy element można obrócić w cztery strony. Nie ma dwóch takich samych królestw.",
      art: "Zbuduj królestwo: wyspa rośnie od pustej, ogrodzonej działki przez warsztat i wieżę obronną aż do pełnego zamku z wieżami krytymi czerwoną dachówką.",
      lands: "Dziewięć krain",
      landList: [
        "Ognisko",
        "Wschodnia Łąka",
        "Zachodnia Kotlina",
        "Południowy Brzeg",
        "Północne Rubieże",
        "Pole Świtu",
        "Pole Zmierzchu",
        "Cichy Brzeg",
        "Daleki Taras",
      ],
      leagues: "Dziewięć lig",
      leagueList: [
        "Sadzonki",
        "Zarośla",
        "Kotliny",
        "Łąki",
        "Sady",
        "Sanktuaria",
        "Dzikie Bory",
        "Mokradła",
        "Prastary Las",
      ],
      companions: "Towarzysze",
      companionsTitle: "Trzydziestu jeden przyjaciół, po jednym naraz.",
      companionsBody:
        "Monarcha jest z tobą od pierwszego oblężenia. Resztę poznajesz, gdy twoje królestwo rośnie, a ten, którego wybierzesz, reprezentuje cię w rankingu.",
    },
    promises: {
      kicker: "Uczciwa gra",
      title: rich("Sześć rzeczy, których ", { hl: "nie zrobimy." }),
      list: {
        ads: {
          title: "Bez wymuszonych reklam",
          body: "Nie ma reklam między poziomami ani banerów. Każdy film w grze oglądasz tylko wtedy, gdy go włączysz, w zamian za serca, monety albo podpowiedź, a każdy ma dzienny limit.",
        },
        offline: {
          title: "Działa bez zasięgu",
          body: "Każde oblężenie działa na twoim telefonie w trybie samolotowym. Ranking, sklep i filmy z nagrodą wymagają połączenia; sama gra nie.",
        },
        save: {
          title: "Twój zapis na naszych serwerach",
          body: "Postęp zapisuje się w chmurze od pierwszego uruchomienia, na anonimowym koncie. Zaloguj się przez Google lub Apple, a przetrwa zgubienie albo wymianę telefonu.",
        },
        grind: {
          title: "Nic nie zmusza do płacenia",
          body: "Każdy poziom da się ukończyć bez wydawania pieniędzy. Monety i klejnoty zdobywa się na murach; kupując je, kupujesz czas, a nie zakończenie.",
        },
        chat: {
          title: "Bez czatu, bez obcych",
          body: "Nie ma wiadomości ani sposobu, by gracze się ze sobą kontaktowali. Inni widzą tylko twoje imię strażnika i wynik w rankingu, a jedno dotknięcie je ukrywa.",
        },
        phone: {
          title: "Działa na twoim telefonie",
          body: "Android 8.0 lub iOS 15 i nowsze. Tworzone i testowane najpierw na telefonach sprzed kilku lat, bo takie ma większość ludzi.",
        },
      },
    },
    faq: {
      kicker: "Pytania",
      title: rich("Krótkie ", { hl: "odpowiedzi." }),
      body: rich(
        "Dłuższe, a także te o zakupach i kontach, są na ",
        { link: "stronie pomocy", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Czy to coś kosztuje?",
          a: `Nie. ${gemfire.name} jest za darmo, a każdy poziom da się ukończyć bez wydawania pieniędzy. Są opcjonalne zakupy monet, klejnotów i większych flakonów serc dla tych, którzy chcą budować szybciej.`,
        },
        {
          q: "Czy są reklamy?",
          a: "Tylko te, które wybierzesz. Nie ma reklam między poziomami ani banerów. Każdy film w grze oglądasz tylko wtedy, gdy go włączysz, w zamian za serca, monety albo podpowiedź, a całą grę da się ukończyć bez obejrzenia ani jednego.",
        },
        {
          q: "Czy potrzebuję konta albo internetu?",
          a: "Ani jednego, ani drugiego. Każdy poziom działa na twoim telefonie bez zasięgu. Anonimowe konto przechowuje twój zapis; zaloguj się przez Google lub Apple tylko wtedy, gdy chcesz, by przetrwał zgubienie telefonu.",
        },
        {
          q: "Czy zadziała na moim telefonie?",
          a: "Wystarczy Android 8.0 lub iOS 15. Gra powstała z myślą o telefonach sprzed kilku lat i najpierw na nich jest testowana.",
        },
        {
          q: "Czy gra jest bezpieczna dla dzieci?",
          a: "Nie ma czatu, wiadomości ani sposobu, by gracze się ze sobą kontaktowali. Inny gracz może zobaczyć tylko wybrane przez ciebie imię i towarzysza oraz wynik twojego królestwa, a wszystko to ukryjesz jednym dotknięciem.",
        },
      ],
    },
    getIt: {
      kicker: "Pobierz grę",
      free: "Za darmo na Androida i iOS.",
    },
  },
  beatBash: {
    genre: "Rytmiczna gra zręcznościowa",
    pitch: "Każdy skok to nuta. Każde lądowanie to bit.",
    description: `${beatBash.name} to neonowa gra rytmiczna w stylu arcade. Stukaj w rytm, by skakać po wieżach obracających się do muzyki, a każde lądowanie zagra kolejną nutę utworu. Łącz trafienia Perfect w ogromne combosy, gdy tempo rośnie do 200 BPM i dalej, i zdobywaj szczyty cotygodniowych rankingów.`,
    ogAlt: `${beatBash.name}: logo gry obok neonowej wieży, po której stopniach skacze świecąca kostka.`,
    hero: {
      body: "Wieża obraca się o jeden stopień na każdy bit. Stuknij, a twoja kostka podskoczy i wyląduje dokładnie jeden bit później na stopniu, który znajdzie się przed nią, a to lądowanie zagra kolejną nutę utworu. Trafiaj w rytm, a to ty tworzysz muzykę. Każdy utwór zaczyna się spokojnie i przyspiesza etap po etapie, aż w końcu fruniesz.",
      chips: ["Darmowa", "Android 8.0+", "iOS 15+", "Sterowanie jednym stuknięciem", "Bez żyć", "Oryginalna muzyka"],
      stats: ["poziomów", "światy", "BPM na szczycie", "żyć do stracenia"],
      shotAlt: `${beatBash.name}, Starlight Spire: kostka ląduje skokiem Flawless na neonowej wieży, na dole combo 40 z mnożnikiem x3.`,
      bannerAlt: `Grafika z gry ${beatBash.name}: masywne żółto-białe logo gry obok neonowej wieży, po której kolorowych stopniach skacze świecąca kostka.`,
    },
    play: {
      kicker: "Jak się gra",
      title: rich("Stuknij. Wyląduj. ", { hl: "Graj muzykę." }),
      body: "Jeden palec, jeden bit i utwór, który brzmi tak dobrze, jak dobrze grasz.",
      steps: {
        tap: {
          title: "Stuknij, by skoczyć",
          body: "Każde stuknięcie to skok, który ląduje jeden bit później na stopniu, jaki wieża obróciła przed tobą. Stuknij jeszcze raz w powietrzu, by przeskoczyć lukę. Wejdziesz w zbyt wysoki stopień albo spadniesz z krawędzi, a podejście się kończy.",
          alt: "Crescendo: kostka skacze w górę wieży ze złotego światła.",
        },
        beat: {
          title: "Ląduj w rytm",
          body: "Wyląduj o włos od bitu, by zdobyć PERFECT, albo w samym jego środku, by zdobyć FLAWLESS. Każde lądowanie gra kolejną nutę utworu, zaplanowaną co do próbki, więc idealne podejście brzmi dokładnie jak nagranie.",
          alt: "Breakneck: lądowanie Flawless na wieży Tesli w elektrycznej burzy.",
        },
        combo: {
          title: "Buduj combo",
          body: "Kolejne trafienia Perfect wspinają się po drabinie combo: OVERDRIVE, HYPERDRIVE, STARBURST i SUPERNOVA, mnożąc twój wynik aż do x5, a smuga za twoją kostką rośnie z każdym poziomem. Dociągnij do 250, a pasek zapłonie tęczą.",
          alt: "Phantom Drift: combo 83 z mnożnikiem x4, STARBURST, na mrocznej wieży phonku.",
        },
      },
    },
    levels: {
      kicker: "Poziomy",
      title: rich("Trzy światy. ", { hl: "Jeden rytm." }),
      body: "Każdy poziom ma własny utwór, własną wieżę i własne niebo, a każdy utwór przyspiesza, gdy się wspinasz: od spokojnego początku do 200 BPM, a potem do 210 i 220 dla tych, którzy wciąż stoją.",
      worlds: {
        helix: "Helix Tower",
        sunset: "Sunset Drive",
        vertigo: "Vertigo",
      },
      items: {
        starlightSpire: {
          body: "Pierwsza neonowa wspinaczka, od której wszystko się zaczyna.",
          alt: "Starlight Spire: neonowa kryształowa wieża ze świecącymi kolorowymi stopniami.",
        },
        phantomDrift: {
          body: "Mroczny drift phonk z wrzeszczącymi 808, a luki są wszędzie.",
          alt: "Phantom Drift: chromowana wieża w fioletowym mieście nocą.",
        },
        bassquake: {
          body: "Wieża z głośników, których membrany pulsują z basem.",
          alt: "Bassquake: kolumna głośników ze stopniami z kufrów na wzmacniacze, świecąca na zielono.",
        },
        breakneck: {
          body: "Drum & bass w elektrycznej burzy. Pioruny uderzają na dropach.",
          alt: "Breakneck: wieża Tesli rażona piorunem.",
        },
        crescendo: {
          body: "Graj na fortepianie przez podróż z nieba do piekła w trzynastu rozdziałach.",
          alt: "Crescendo: słup złotego światła wznoszący się ponad chmury.",
        },
        odyssey: {
          body: "Bądź doboszem wojennym w przygodzie złożonej z trzynastu rozdziałów.",
          alt: "Odyssey: wieża z wojennych bębnów nad polem bitwy pełnym sztandarów.",
        },
        ironheart: {
          body: "Mechaniczny reaktor, którego zębatki tykają, a tłoki uderzają w rytm.",
          alt: "Ironheart: fabryczna wieża z zębatek i dźwigarów nad roztopionym ogniem.",
        },
        jackpot: {
          body: "Kasynowa wieża z żetonów, bębnów automatów i wirującej ruletki.",
          alt: "Jackpot: wieża z żetonów do pokera i jednorękich bandytów w neonowym Vegas.",
        },
        jadeSerpent: {
          body: "Plemienny dżunglowy drum & bass w świątyni oplecionej kamiennym wężem.",
          alt: "Jade Serpent: omszała wieża świątyni opleciona kamiennym wężem obok wodospadu.",
        },
        leviathan: {
          body: "Wznieś się z rowu oceanicznego ku powierzchni, gdy na dropach napierają morskie potwory.",
          alt: "Leviathan: wieża z kościanego kręgosłupa w głębinach, świecąca bioluminescencją.",
        },
        kaleidofunk: {
          body: "Funk z lat 70., w którym wszystko na wieży tańczy nowy ruch na każdym dropie.",
          alt: "Kaleidofunk: funkowa wieża z kulami dyskotekowymi i głośnikami pod olbrzymią kulą disco.",
        },
        sunsetDrive: {
          body: "Pędź synthwave'ową autostradą, przeskakując kolce i luki w rytm.",
          alt: "Sunset Drive: neonowy tor biegnący ku synthwave'owemu słońcu.",
        },
        gravityRiot: {
          body: "Ręcznie zbudowany poziom, w którym skaczesz, latasz i odwracasz grawitację w rytm.",
          alt: "Gravity Riot: świecąca smuga fali wijąca się między różowymi kolcami nad neonowym miastem.",
        },
      },
      more: "Poziomów jest więcej niż te, a nowe pobierają się, gdy się ukazują, bez aktualizowania aplikacji.",
    },
    mastery: {
      kicker: "Mistrzostwo",
      title: rich("Łatwo zacząć. ", { hl: "Trudno opanować." }),
      body: "Podejście nigdy nie kończy się ekranem porażki, tylko wynikiem do pobicia. A dla graczy, którzy żyją rytmem, jest o co walczyć.",
      items: [
        {
          badge: "S++",
          title: "Oceny i flow",
          body: "Każde podejście dostaje ocenę od D do S++ za celność. Łącz trafienia Flawless w jednym nieprzerwanym combo, by wejść w stan flow, od 1 aż do 6.",
        },
        {
          badge: "#1",
          title: "Rankingi",
          body: "Tygodniowy i ogólny ranking dla każdego poziomu, a do tego ranking łączny ze wszystkich. Wybierz własny pseudonim i zobacz, gdzie jesteś.",
        },
        {
          badge: "119",
          title: "Osiągnięcia",
          body: "Odznaki w pięciu rzadkościach, tytuły do noszenia w rankingach, cotygodniowe zadania i liga, która płaci klejnotami. Niektóre z nich zdobędzie tylko garstka graczy.",
        },
        {
          badge: "26",
          title: "Skórki kostki",
          body: "Zmień swoją kostkę w kość do gry, galaktykę, burzę w pudełku, kostkę, której warstwy naprawdę się obracają, i nie tylko. Każda skórka działa na każdym poziomie.",
        },
      ],
    },
    promises: {
      kicker: "Uczciwa gra",
      title: rich("Zbudowana ", { hl: "na rytmie." }),
      list: {
        lives: {
          title: "Bez żyć, bez czekania",
          body: "Nic do uzupełniania i żadnych liczników między podejściami. Gdy podejście się kończy, widzisz swój wynik, a następne zaczyna się jednym stuknięciem.",
        },
        sync: {
          title: "Zsynchronizowana co do próbki",
          body: "Gra działa na zegarze dźwięku i ocenia każde stuknięcie w chwili, gdy palec dotknął ekranu, a nie wtedy, gdy akurat narysowała się kolejna klatka.",
        },
        ads: {
          title: "Reklamy, które nie przeszkadzają",
          body: "Żadnych w pierwszych podejściach, nigdy w trakcie podejścia i bez banerów. Potem od czasu do czasu, gdy opuszczasz ekran wyników, może pojawić się krótka reklama, a subskrypcja No Ads je wyłącza.",
        },
        fair: {
          title: "Rankingi, którym można ufać",
          body: "Nasz serwer odtwarza każde podejście stuknięcie po stuknięciu, zanim trafi ono do rankingu, więc wynik w rankingu to wynik, który naprawdę został zagrany.",
        },
        save: {
          title: "Twoje postępy są bezpieczne",
          body: "Postępy są zapisywane od pierwszego podejścia na anonimowym koncie. Zaloguj się przez Google lub Apple, by przenieść je na inny telefon.",
        },
        downloads: {
          title: "Nowe poziomy bez aktualizacji",
          body: "Nowe poziomy pobierają się przy pierwszej grze i zostają na telefonie. Możesz je usunąć w ustawieniach, gdy tylko potrzebujesz miejsca.",
        },
      },
    },
    faq: {
      kicker: "Pytania",
      title: rich("Krótkie ", { hl: "odpowiedzi." }),
      body: rich(
        "Dłuższe, a także te o zakupach i kontach, znajdziesz na ",
        { link: "stronie pomocy", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Czy to coś kosztuje?",
          a: `Nie. ${beatBash.name} jest darmowa i w każdy poziom da się grać bez wydawania pieniędzy. Możesz kupić klejnoty na skórki kostki, Starter Bundle albo subskrypcję, która wyłącza reklamy.`,
        },
        {
          q: "Czy są reklamy?",
          a: "Tak, ale delikatne. Żadnych w pierwszych podejściach, nigdy w trakcie podejścia i bez banerów. Potem od czasu do czasu, gdy opuszczasz ekran wyników, może pojawić się krótka reklama. Subskrypcja No Ads lub 30 dni bez reklam ze Starter Bundle je wyłączają.",
        },
        {
          q: "Czy grać w słuchawkach?",
          a: "To pomaga. Każde lądowanie gra nutę w rytm utworu, a gra uwzględnia opóźnienie dźwięku w twoim telefonie, ale słuchawki Bluetooth dodają własne opóźnienie, którego żadna gra nie widzi. Najdokładniejsze są słuchawki przewodowe albo głośnik telefonu.",
        },
        {
          q: "Czy potrzebuję konta albo internetu?",
          a: "Konta nie: anonimowe konto zapisuje twoje postępy, a przez Google lub Apple możesz się zalogować, by grać na innym urządzeniu. Poziomy dołączone do aplikacji działają offline; nowy poziom potrzebuje połączenia raz, do pobrania. Rankingi też go wymagają.",
        },
        {
          q: "Czy zadziała na moim telefonie?",
          a: "Potrzebuje Androida 8.0 lub iOS 15.",
        },
        {
          q: "Czy nadaje się dla dzieci?",
          a: "Jest przeznaczona dla szerokiej publiczności. Nie ma czatu ani wiadomości. Inni gracze widzą tylko twój pseudonim, twoje wyniki oraz odznaki i tytuł, które nosisz w rankingach.",
        },
      ],
    },
    getIt: {
      kicker: "Pobierz grę",
      free: "Za darmo na Androida i iOS.",
    },
  },
};

export default pl;

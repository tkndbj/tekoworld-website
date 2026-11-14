import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * Turkish (sen, as in the game), in the game's own vocabulary: kule, akıncı, tepe, aşama
 * (a wave), kalp, altın (coins), mücevher, bekçi, sıralama, ipucu, bölüm (a level), bölge
 * (a chapter). Capitals are left to CSS, which reads `<html lang="tr">` and writes i as İ.
 */
const tr: Dictionary = {
  site: {
    tagline: "İçinde ateş olan mobil oyunlar.",
    description: `${site.company}, bağımsız bir mobil oyun stüdyosu. Her eşleştirmenin bir kuleyi ateşlediği üçlü eşleştirme ve kule savunması oyunu ${gemfire.name}'ın ve neon ritim arcade oyunu ${beatBash.name}'in evi.`,
    keywords: [
      "mobil oyun stüdyosu",
      "üçlü eşleştirme",
      "kule savunması",
      "ritim oyunu",
      "mobil oyunlar",
      "bağımsız oyun stüdyosu",
    ],
    ogAlt: `${site.company}: bir kale surundaki kuleler, mücevher tahtasının üzerinden bir iskelet ordusuna ateş ediyor.`,
    skip: "İçeriğe geç",
  },

  nav: {
    main: "Ana menü",
    home: `${site.company} ana sayfa`,
    games: "Oyunlar",
    studio: "Stüdyo",
    support: "Destek",
    privacy: "Gizlilik",
    terms: "Koşullar",
    deleteData: "Verilerini sil",
    credits: "Emeği geçenler",
    play: "Oyunlarımız",
    menu: "Menü",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    language: "Dil",
  },

  footer: {
    blurb:
      "Bağımsız bir mobil oyun stüdyosu. Parıltının altında gerçek mekanikler olan küçük, gürültülü oyunlar yapıyor ve onları kendimiz yayınlıyoruz.",
    studio: "Stüdyo",
    smallPrint: "Yasal metinler",
    copyright: (year: number) =>
      `© ${year} ${site.entity}, ${site.company} adıyla faaliyet göstermektedir. ${gemfire.name}, ${beatBash.name} ve görselleri ${site.company}'ün mülküdür.`,
  },

  suggest: {
    text: "Bu sayfanın Türkçesi de var.",
    action: "Türkçe oku",
    dismiss: "Kapat",
  },

  legal: {
    lastUpdated: "Son güncelleme:",
    inShort: "Kısaca",
    translated:
      "Bu metin, İngilizce aslının çevirisidir. İkisi arasında bir fark olursa İngilizce metin geçerlidir.",
    original: "İngilizce aslını oku",
  },

  mail: {
    support: "Destek",
    privacy: "Gizlilik talebi",
    child: "Çocukların gizliliği",
    terms: "Koşullarla ilgili soru",
    security: "Güvenlik",
    deleteAccount: "Hesabımı sil",
    deleteSome: "Verilerimin bir kısmını sil",
  },

  store: {
    comingSoon: "Yakında Google Play ve App Store'da",
    googlePlay: "Google Play'den edinin",
    appStore: "App Store'dan indirin",
  },

  notFound: {
    meta: "Sayfa bulunamadı",
    kicker: "Hata 404",
    title: "Surun burada kapısı yok.",
    body: "Bu adreste hiçbir şey yok. Akıncılar baktı; bu konularda çok titizdirler.",
    home: "Stüdyoya dön",
    game: `${gemfire.name}'a göz at`,
  },

  home: {
    hero: {
      chip: "Bağımsız mobil oyun stüdyosu",
      title: rich("İçinde ", { hl: "ateş" }, " olan", "\n", "oyunlar yapıyoruz."),
      body: `${site.company}, cebindeki telefon için küçük ve mekaniği dürüst oyunlar yapıyor. ${gemfire.name}, bir kale suruna vidalanmış üçlü eşleştirme tahtası; yaptığın her eşleştirme bir kuleyi ateşliyor. ${beatBash.name} ise ritmi olanı: zamanında dokun ve müzikle birlikte neon kulelere tırman.`,
      explore: "Oyunlarımızı gör",
      about: "Stüdyo hakkında",
      stats: ["ocakta oyun", "platform", "tırmanılacak bölüm", "durdurulacak iskelet"],
    },
    ticker: [
      gemfire.name,
      "Üçlü eşleştirme ve kule savunması",
      beatBash.name,
      "Neon ritim arcade",
      "Android",
      "iOS",
      site.company,
      "Suru tut",
      "Ritmi yakala",
    ],
    games: {
      kicker: "Oyunlarımız",
      title: rich("İki oyun. ", { hl: "Bütün emeğimiz." }),
      body: "Her seferinde tek bir oyun çıkarıyor ve her birinin üzerinde çıktıktan sonra da çalışmaya devam ediyoruz. Biri bir kuşatma, biri bir şarkı; ikisi de gerçek kurallar üzerine kurulu.",
      view: "Oyunu gör",
      gemfire: {
        alt: `${gemfire.name} görseli: bir kale surundaki dört kule, mücevher tahtasının üzerinden bir iskelet ordusuna ateş ediyor.`,
        status: "Android ve iOS'ta çıktı",
      },
      beatBash: {
        alt: `${beatBash.name} görseli: oyunun logosunun yanında neon bir kule ve basamaklarından zıplayarak çıkan parlak bir küp.`,
        status: "Yakında",
      },
      nextKicker: "Yuva 03",
      nextTitle: "Sıradaki",
      nextBody: `${gemfire.name} ve ${beatBash.name}'ten öğrendiğimiz her şey onlardan sonra gelene aktarılıyor. Göstermeye değer bir şey olduğunda ilk burada görünecek.`,
      sealed: "Mühürlü",
    },
    studio: {
      kicker: "Stüdyo",
      title: rich("Küçük ekip. ", { hl: "Büyük patlamalar." }),
      body: `${site.company}, ${placeName("tr")} merkezli bağımsız bir stüdyo. Mobil oyunları, keşke daha çok böyle yapılsa dediğimiz şekilde yapıyoruz: mekaniği dürüst, oyuncuya cömert ve tamamlanmış.`,
      pillars: {
        mechanics: {
          title: "Önce mekanik",
          body: "Bir oyun, parçacık efektleri kapalıyken de ilgi çekici olmalı. Tek bir mücevher çizmeden önce kuralı deniyoruz; kural gri bir ızgarada eğlenceli değilse, oyuna girmiyor.",
        },
        thumb: {
          title: "Başparmağa saygı",
          body: "Oyunlar kısa, düğmeler büyük ve önemli hiçbir şey bir sayacın arkasına saklanmıyor. Mobil oyun otobüste oynanır. Otobüste harika olmalı.",
        },
        phone: {
          title: "Elindeki telefonda çalışır",
          body: "Birkaç yıllık cihazlar için geliştiriyor ve önce onlarda test ediyoruz. Bir bölüm telefonunda kötü çalışıyorsa bu bizim hatamızdır, senin telefonunun eksiği değil.",
        },
        self: {
          title: "Kendimiz yayınlıyor, kendimiz yanıtlıyoruz",
          body: "Seninle aramızda bir yayıncı yok. Oyunu yapan kişiler destek e-postalarını da okuyor; bir oyuncunun bildirdiği hatayı, o kodu yazan kişi düzeltiyor.",
        },
      },
    },
    contact: {
      kicker: "İletişim",
      title: rich("Merhaba de. ", { hl: "Hepsini okuyoruz." }),
      body: "Oyuncular, basın, platformlar ve iş ortakları aynı gelen kutusuna ulaşır. Destek sorularına bir iki gün içinde yanıt veriyoruz.",
      support: "Oyuncu desteği",
    },
  },

  gemfire: {
    genre: "Üçlü eşleştirme ve kule savunması",
    pitch: "Mücevherleri eşleştir. Kuleleri ateşle. Suru tut.",
    description: `${gemfire.name}, bir üçlü eşleştirme ve kule savunması oyunu. Tahtadaki her eşleştirme, aynı renkteki kuleyi kalene yürüyen orduya ateşletir. Aşamaları geç, kulelerini geliştir ve krallığını kur.`,
    ogAlt: `${gemfire.name}: bir kale surundaki kuleler, mücevher tahtasının üzerinden bir iskelet ordusuna ateş ediyor.`,
    hero: {
      body: "Bir kale suruna vidalanmış üçlü eşleştirme tahtası. Üç mücevheri yan yana getir, o renkteki kule tepeden inen akıncılara ateş açsın. Suru tut, cephaneliğini geliştir ve arkasında bir krallık kur.",
      chips: ["Ücretsiz", "Android 8.0+", "iOS 15+", "Çevrimdışı oynanır", "Zorunlu reklam yok"],
      stats: ["elle tasarlanmış savaş", "açılacak kule", "tanışılacak yoldaş", "zorunlu reklam"],
      splashAlt: `${gemfire.name} açılış ekranı: taş kaideler üzerindeki üç kule, mücevher yağmuru altında bir gölge yaratıkları sürüsüne ateş ediyor.`,
    },
    play: {
      kicker: "Nasıl oynanır",
      title: rich("Eşleştir. Güçlen. ", { hl: "Savun." }),
      body: "Bir tahta, bir sur ve aşağı inmek isteyen şeylerle dolu bir tepe. Yaptığın her eşleştirme, atılmış bir atış.",
      steps: {
        match: {
          title: "Eşleştir",
          body: "Bir mücevheri yanındakinin üzerine kaydır. Aynı renkten üçünü yan yana getir, o renkteki kule enerjiyle dolsun. Sıra ne kadar uzunsa enerji o kadar çok. Gelen rengi eşleştir.",
          alt: `${gemfire.name} savaş ekranı: bir mücevher tahtasının üstündeki surda dört kule, bir zindandaki iskeletlere ve balçıklara ateş ediyor.`,
        },
        power: {
          title: "Güçlen",
          body: "Mücevherle daha güçlü kuleler alınır; bir akıncının düşürdüğü dişli, savaşın ortasında bir kuleyi geliştirir. Ateş çömlekleri, şifalar ve güç yüklemeleri kötü giden bir aşamayı çevirir; dolu bir kuleye dokunarak her şeyi tek seferde boşaltabilirsin.",
          alt: "Surda parlayan bir sıra gelişmiş kule; aşağıdaki tahtada kırmızı kalp mücevherlerinden bir zincir yanıyor.",
        },
        defend: {
          title: "Savun",
          body: "Akıncılar tepeden gerçek zamanlı olarak iner. Bir atış, kendi rengindeki akıncıya isabet ettiğinde en çok acıtır. Geçmelerine izin verirsen surunu yıkarlar. Tutarsan krallık büyür.",
          alt: "Çitle çevrili bir arsadan koca bir kaleye büyüyen izometrik bir ada; taçlı bir kurbağa yoldaş da izliyor.",
        },
      },
    },
    arsenal: {
      kicker: "Cephanelik",
      title: rich("Yirmi kule. ", { hl: "Her biri beş yıldız." }),
      body: "Her kule renk renk alınır ve beş yıldıza kadar geliştirilir. İlk onu altınla alınır. Sonraki onu mücevherle alınır ve her biri, zaten tanıdığın bir kulenin büyümüş hâlidir.",
      art: "Gri kaideler üzerinde yeşil, kırmızı ve camgöbeği üç kule; her biri bir alev oku fırlatıyor.",
      tier1: "Kademe I",
      tier1Sub: "altınla alınır",
      tier2: "Kademe II",
      tier2Sub: "mücevherle alınır",
      kit: "Çanta",
      charms: "Tahtadaki tılsımlar",
      charmNotes: {
        prism: "Gökkuşağı renkli bir mücevher. Hangi renkle eşleştirirsen o renk sayılır.",
        lance: "Bulunduğu satırı ve sütunu tek vuruşta temizler.",
        stormglass: "Bütün kule hattı tepedeki her şeye ateş eder.",
      },
    },
    campaign: {
      kicker: "Sefer",
      title: rich("Üç cephe. ", { hl: "Sonra uzun gece." }),
      body: "Üç bölgeye yayılmış, elle tasarlanmış otuz kuşatma; her birinin kendi düşmanı ve kapıda bekleyen kendi boss'u var. Yanlarında Sonsuz Nöbet duruyor: bitmeyen aşamalar ve ne kadar dayandığına göre sıralamada bir yer.",
      chapter: (n: number) => `${n}. bölge`,
      sieges: (n: number) => `${n} kuşatma`,
      taglines: {
        thornwatch: "Kuleleri besle. Hattı tut.",
        broodmarch: "Bataklıkta bir şey yumurtadan çıkıyor.",
        barrowfell: "Ölüler surda durmaz.",
      },
      atTheGate: "Kapıda",
      infinite: "Sonsuz mod",
      endlessPoints: [
        "Savaş hiç bitmez.",
        "Düşmanlar her aşamada güçlenir.",
        "Sıralamadaki yerini kazan.",
      ],
    },
    kingdom: {
      kicker: "Kuşatmaların arasında",
      title: rich("Krallığını ", { hl: "kur." }),
      body: "Surda kazanılan altın, surun arkasında harcanır. Toprak satın al, çitle çevrili bir arsayı kaleye dönüştür; evleri, salonları, duvarları ve bahçeleri karelerden oluşan bir alana istediğin gibi yerleştir. Her parça dört yöne döndürülebilir. Hiçbir krallık bir diğerine benzemez.",
      art: "Krallığını kur: boş, çitle çevrili bir arsadan bir atölyeye, bir burca ve kırmızı çatılı kuleleriyle koca bir kaleye büyüyen bir ada.",
      lands: "Dokuz toprak",
      landList: [
        "Ocakbaşı",
        "Doğu Çayırı",
        "Batı Çukuru",
        "Güney Kıyısı",
        "Kuzey Ucu",
        "Şafak Tarlası",
        "Alacakaranlık Tarlası",
        "Durgun Kıyı",
        "Uzak Teras",
      ],
      leagues: "Dokuz lig",
      leagueList: [
        "Fidanlar",
        "Çalılıklar",
        "Çukurlar",
        "Çayırlar",
        "Meyve Bahçeleri",
        "Tapınaklar",
        "Yaban Ormanları",
        "Sazlıklar",
        "Kadim Orman",
      ],
      companions: "Yoldaşlar",
      companionsTitle: "Otuz bir dost, teker teker.",
      companionsBody:
        "Hükümdar ilk kuşatmadan itibaren yanında. Diğerleriyle krallığın büyüdükçe tanışırsın; hangisini seçersen sıralamada seni o temsil eder.",
    },
    promises: {
      kicker: "Adil oyun",
      title: rich("Asla ", { hl: "yapmayacağımız" }, " altı şey."),
      list: {
        ads: {
          title: "Zorunlu reklam yok",
          body: "Bölümler arasında reklam ve banner yok. Oyundaki her video, kalp, altın ya da ipucu karşılığında izlemek için senin dokunduğun bir videodur ve hepsinin günlük bir sınırı vardır.",
        },
        offline: {
          title: "Çekmeyen yerde de oynanır",
          body: "Her kuşatma, uçak modundayken de telefonunda çalışır. Sıralama, mağaza ve ödüllü videolar bağlantı ister; oyun istemez.",
        },
        save: {
          title: "İlerlemen sunucularımızda",
          body: "İlerlemen, ilk açılıştan itibaren anonim bir hesapla buluta kaydedilir. Google ya da Apple ile giriş yaparsan telefonunu kaybetsen veya değiştirsen de korunur.",
        },
        grind: {
          title: "Para ödemeye zorlayan bir şey yok",
          body: "Her bölüm hiç para harcamadan bitirilebilir. Altın ve mücevher surda kazanılır; satın almak sana zaman kazandırır, oyunun sonunu değil.",
        },
        chat: {
          title: "Sohbet yok, yabancı yok",
          body: "Mesajlaşma yok ve oyuncuların birbirine ulaşmasının hiçbir yolu yok. Başkalarının gördüğü tek şey sıralamadaki bekçi adın ve puanındır; tek dokunuşla gizlenir.",
        },
        phone: {
          title: "Elindeki telefonda çalışır",
          body: "Android 8.0 veya iOS 15 ve üzeri. Önce birkaç yıllık telefonlarda yapılıp test edildi, çünkü çoğu insanın elinde olan bu.",
        },
      },
    },
    faq: {
      kicker: "Sorular",
      title: rich("Kısa ", { hl: "yanıtlar." }),
      body: rich(
        "Uzun olanlar, satın alma ve hesaplarla ilgili olanlar ",
        { link: "destek sayfasında", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Ücretli mi?",
          a: `Hayır. ${gemfire.name} ücretsiz ve her bölümü hiç para harcamadan bitirilebilir. Daha hızlı ilerlemek isteyenler için isteğe bağlı altın, mücevher ve daha büyük kalp şişeleri satın alınabilir.`,
        },
        {
          q: "Reklam var mı?",
          a: "Yalnızca senin seçtiklerin. Bölümler arasında reklam ve banner yok. Oyundaki her video, kalp, altın ya da ipucu karşılığında izlemek için senin dokunduğun bir videodur ve oyunun tamamını tek bir video izlemeden bitirebilirsin.",
        },
        {
          q: "Hesap ya da internet bağlantısı gerekiyor mu?",
          a: "İkisi de gerekmiyor. Her bölüm, telefon çekmese de telefonunda çalışır. İlerlemeni anonim bir hesap saklar; Google ya da Apple ile giriş yapman yalnızca telefonunu kaybettiğinde ilerlemenin korunmasını istiyorsan gerekir.",
        },
        {
          q: "Benim telefonumda çalışır mı?",
          a: "Android 8.0 veya iOS 15 yeterli, fazlası gerekmez. Birkaç yıllık telefonlar için yapıldı ve önce onlarda test edildi.",
        },
        {
          q: "Çocuklar için güvenli mi?",
          a: "Sohbet yok, mesajlaşma yok ve oyuncuların birbirine ulaşmasının hiçbir yolu yok. Başka bir oyuncunun görebileceği tek şey, seçtiğin ad ve yoldaş ile krallığının puanıdır; hepsini tek dokunuşla gizleyebilirsin.",
        },
      ],
    },
    getIt: {
      kicker: "Oyunu edin",
      free: "Android ve iOS'ta ücretsiz.",
    },
  },
  beatBash: {
    genre: "Ritim arcade",
    pitch: "Her zıplayış bir nota. Her iniş bir vuruş.",
    description: `${beatBash.name} neon bir ritim arcade oyunu. Müziğe göre dönen kulelere zıplamak için ritimde dokun; her inişin şarkının sıradaki notasını çalar. Tempo 200 BPM'e ve ötesine tırmanırken Perfect'leri dev kombolara bağla ve haftalık sıralamaların zirvesine çık.`,
    ogAlt: `${beatBash.name}: oyunun logosunun yanında neon bir kule ve basamaklarından zıplayarak çıkan parlak bir küp.`,
    hero: {
      body: "Kule her vuruşta bir basamak döner. Dokun, küpün zıplasın ve tam bir vuruş sonra önündeki basamağa insin; o iniş şarkının sıradaki notasını çalar. Ritmi yakalarsan müziği sen yaparsın. Her şarkı sakin başlar ve aşama aşama hızlanır, ta ki sen uçana kadar.",
      chips: ["Ücretsiz", "Android 8.0+", "iOS 15+", "Tek dokunuşla kontrol", "Can yok", "Özgün müzik"],
      stats: ["bölüm", "dünya", "zirvede BPM", "kaybedilecek can"],
      shotAlt: `${beatBash.name}, Starlight Spire: neon bir kulede Flawless bir zıplayışla inen küp; altta x3'te 40'lık bir kombo.`,
      bannerAlt: `${beatBash.name} görseli: oyunun tombul sarı-beyaz logosunun yanında neon bir kule ve renkli basamaklarından zıplayarak çıkan parlak bir küp.`,
    },
    play: {
      kicker: "Nasıl oynanır",
      title: rich("Dokun. İn. ", { hl: "Müziği yap." }),
      body: "Tek parmak, tek vuruş ve ancak senin oynadığın kadar iyi çalan bir şarkı.",
      steps: {
        tap: {
          title: "Zıplamak için dokun",
          body: "Her dokunuş bir zıplayıştır ve bir vuruş sonra, kulenin o an önüne çevirdiği basamağa iner. Bir boşluğu aşmak için havadayken bir kez daha dokun. Fazla yüksek bir basamağa çarparsan ya da kenardan düşersen koşu biter.",
          alt: "Crescendo: altın ışıktan bir kulede yukarı zıplayan küp.",
        },
        beat: {
          title: "Vuruşa in",
          body: "Vuruşa kıl payı yakın inersen PERFECT, tam kalbine inersen FLAWLESS. Her iniş şarkının sıradaki notasını örnek hassasiyetinde zamanlanmış olarak çalar; kusursuz bir koşu tıpkı parçanın kendisi gibi duyulur.",
          alt: "Breakneck: elektrik fırtınasındaki bir tesla kulesinde Flawless bir iniş.",
        },
        combo: {
          title: "Komboyu zincirle",
          body: "Art arda gelen Perfect'ler kombo merdivenini tırmanır: OVERDRIVE, HYPERDRIVE, STARBURST ve SUPERNOVA; puanını x5'e kadar katlar, küpünün izi de her basamakta büyür. 250'ye kadar sürdürürsen çubuk gökkuşağı renginde yanar.",
          alt: "Phantom Drift: karanlık bir phonk kulesinde x4'te 83'lük bir kombo, STARBURST.",
        },
      },
    },
    levels: {
      kicker: "Bölümler",
      title: rich("Üç dünya. ", { hl: "Tek ritim." }),
      body: "Her bölümün kendi şarkısı, kendi kulesi ve kendi gökyüzleri var; her şarkı sen tırmandıkça hızlanır: sakin bir başlangıçtan 200 BPM'e, hâlâ ayakta kalanlar için de 210'a ve 220'ye.",
      worlds: {
        helix: "Helix Tower",
        sunset: "Sunset Drive",
        vertigo: "Vertigo",
      },
      items: {
        starlightSpire: {
          body: "Her şeyin başladığı ilk neon tırmanış.",
          alt: "Starlight Spire: parlayan renkli basamaklarıyla neon bir kristal kule.",
        },
        phantomDrift: {
          body: "Çığlık atan 808'lerle karanlık drift phonk ve her yerde boşluklar.",
          alt: "Phantom Drift: gece mor bir şehirde krom bir kule.",
        },
        bassquake: {
          body: "Membranları basla birlikte fırlayan hoparlörlerden bir kule.",
          alt: "Bassquake: amfi kasası basamaklarıyla yeşil parlayan bir hoparlör sütunu.",
        },
        breakneck: {
          body: "Elektrik fırtınasında drum & bass. Drop'larda yıldırımlar düşer.",
          alt: "Breakneck: yıldırım çarpan bir tesla kulesi.",
        },
        crescendo: {
          body: "Cennetten cehenneme on üç bölümlük bir yolculuk boyunca piyanoyu sen çal.",
          alt: "Crescendo: bulutların arasından yükselen altın ışıktan bir sütun.",
        },
        odyssey: {
          body: "On üç bölümlük bir macera boyunca savaş davulcusu sen ol.",
          alt: "Odyssey: sancaklarla dolu bir savaş alanının üzerinde savaş davullarından bir kule.",
        },
        ironheart: {
          body: "Dişlileri tıkırdayan, pistonları ritimde vuran kurmalı bir reaktör.",
          alt: "Ironheart: erimiş ateşin üzerinde dişliler ve kirişlerden bir fabrika kulesi.",
        },
        jackpot: {
          body: "Poker fişleri, slot makaraları ve dönen bir rulet çarkından bir kumarhane kulesi.",
          alt: "Jackpot: neon Vegas'ta poker fişleri ve slot makinelerinden bir kule.",
        },
        jadeSerpent: {
          body: "Taş bir yılanın sarıldığı bir tapınakta kabile ritimli orman drum & bass'i.",
          alt: "Jade Serpent: bir şelalenin yanında taş bir yılanın sarıldığı yosunlu bir tapınak kulesi.",
        },
        leviathan: {
          body: "Drop'larda deniz canavarları üstüne atılırken çukurdan yüzeye yüksel.",
          alt: "Leviathan: derin denizde biyolüminesansla parlayan kemik bir omurga kulesi.",
        },
        kaleidofunk: {
          body: "Kuledeki her şeyin her drop'ta yeni bir figürle dans ettiği 70'ler funk'ı.",
          alt: "Kaleidofunk: dev bir disko topunun altında ayna toplarıyla ve hoparlörlerle dolu bir funk kulesi.",
        },
        sunsetDrive: {
          body: "Bir synthwave otoyolunda yarış, ritimde dikenlerin ve boşlukların üzerinden zıpla.",
          alt: "Sunset Drive: synthwave bir güneşe doğru uzanan neon bir pist.",
        },
        gravityRiot: {
          body: "Ritimde zıpladığın, uçtuğun ve yerçekimini ters çevirdiğin, elle tasarlanmış bir bölüm.",
          alt: "Gravity Riot: neon bir şehrin üzerinde pembe dikenlerin arasından kıvrılan parlak bir dalga izi.",
        },
      },
      more: "Bunlardan daha fazla bölüm var; yenileri çıktıkça uygulamayı güncellemeden indirilir.",
    },
    mastery: {
      kicker: "Ustalık",
      title: rich("Oynaması kolay. ", { hl: "Ustalaşması zor." }),
      body: "Koşular asla bir FAILED ekranıyla bitmez, yalnızca geçilecek bir puanla. Ritimle yaşayan oyuncular için de peşinden koşulacak çok şey var.",
      items: [
        {
          badge: "S++",
          title: "Notlar ve akış",
          body: "Her koşu isabetine göre D'den S++'ya kadar notlandırılır. Kesintisiz tek bir komboda Flawless vuruşları zincirleyerek 1'den 6'ya kadar bir akış durumuna gir.",
        },
        {
          badge: "#1",
          title: "Sıralamalar",
          body: "Her bölüm için haftalık ve tüm zamanlar sıralaması, üstüne hepsinin toplandığı genel bir sıralama. Kendi takma adını seç ve nerede durduğunu gör.",
        },
        {
          badge: "119",
          title: "Başarımlar",
          body: "Beş nadirlikte rozetler, sıralamalarda taşıyabileceğin unvanlar, haftalık görevler ve mücevherle ödeme yapan bir lig. Bazılarına yalnızca bir avuç oyuncu sahip olacak.",
        },
        {
          badge: "26",
          title: "Küp kaplamaları",
          body: "Küpünü bir zara, bir galaksiye, kutuya kapatılmış bir fırtınaya, gerçekten dönen bir zeka küpüne ve daha fazlasına dönüştür. Her kaplama her bölümde çalışır.",
        },
      ],
    },
    promises: {
      kicker: "Adil oyun",
      title: rich("Ritim ", { hl: "üzerine kurulu." }),
      list: {
        lives: {
          title: "Can yok, bekleme yok",
          body: "Dolmasını beklediğin bir şey yok, koşular arasında sayaç yok. Biten bir koşu puanını gösterir; bir sonraki tek dokunuşla başlar.",
        },
        sync: {
          title: "Örneği örneğine senkron",
          body: "Oyun ses saatine göre işler ve her dokunuşu, bir sonraki karenin çizildiği anda değil, parmağının ekrana değdiği anda değerlendirir.",
        },
        ads: {
          title: "Yolunu kesmeyen reklamlar",
          body: "İlk koşularında hiç yok, hiçbir koşunun ortasında yok, banner yok. Sonrasında sonuç ekranından çıkarken arada bir kısa bir reklam çıkabilir; No Ads aboneliği onları kapatır.",
        },
        fair: {
          title: "Güvenebileceğin sıralamalar",
          body: "Sunucumuz her koşuyu sıralamaya almadan önce dokunuş dokunuş yeniden oynatır; böylece sıralamadaki puan gerçekten oynanmış puandır.",
        },
        save: {
          title: "İlerlemen güvende",
          body: "İlerlemen ilk koşundan itibaren anonim bir hesapla yedeklenir. Başka bir telefona taşımak için Google ya da Apple ile giriş yap.",
        },
        downloads: {
          title: "Yeni bölümler, güncelleme yok",
          body: "Yeni bölümler onları ilk oynadığında indirilir ve sonra telefonunda kalır. Yere ihtiyacın olduğunda Settings'ten istediğin zaman temizleyebilirsin.",
        },
      },
    },
    faq: {
      kicker: "Sorular",
      title: rich("Kısa ", { hl: "cevaplar." }),
      body: rich(
        "Daha uzun olanlar, satın alma ve hesaplarla ilgili olanlar ",
        { link: "destek sayfasında", href: "/support" },
        "."
      ),
      items: [
        {
          q: "Ücretli mi?",
          a: `Hayır. ${beatBash.name} ücretsiz ve her bölüm hiçbir şey harcamadan oynanabilir. İstersen küp kaplamaları için mücevher, bir Starter Bundle ya da reklamları kapatan bir abonelik satın alabilirsin.`,
        },
        {
          q: "Reklam var mı?",
          a: "Var, ama nazikçe. İlk koşularında hiç yok, hiçbir koşunun ortasında yok, banner yok. Sonrasında sonuç ekranından çıkarken arada bir kısa bir reklam çıkabilir. No Ads aboneliği ya da Starter Bundle'ın 30 reklamsız günü onları kapatır.",
        },
        {
          q: "Kulaklık takmalı mıyım?",
          a: "Faydası olur. Her iniş şarkıyla aynı anda bir nota çalar ve oyun telefonunun kendi ses gecikmesini hesaba katar, ama Bluetooth kulaklıklar hiçbir oyunun göremeyeceği kendi gecikmelerini ekler. En hassas sonucu kablolu kulaklık ya da telefonun hoparlörü verir.",
        },
        {
          q: "Hesap ya da bağlantı gerekiyor mu?",
          a: "Hesap gerekmiyor: anonim bir hesap ilerlemeni yedekler, başka bir cihazda oynamak için Google ya da Apple ile giriş yapabilirsin. Uygulamayla gelen bölümler çevrimdışı oynanır; yeni bir bölüm indirmek için bir kez bağlantı ister. Sıralamalar da bağlantı ister.",
        },
        {
          q: "Telefonumda çalışır mı?",
          a: "Android 8.0 ya da iOS 15 ister.",
        },
        {
          q: "Çocuklar için uygun mu?",
          a: "Genel bir kitle için yapıldı. Sohbet yok, mesajlaşma yok. Diğer oyuncuların görebileceği tek şey takma adın, puanların ve sıralamalarda taşıdığın rozet ile unvandır.",
        },
      ],
    },
    getIt: {
      kicker: "Oyunu indir",
      free: "Android ve iOS'ta ücretsiz.",
    },
  },
};

export default tr;

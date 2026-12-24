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
    tagline: "Durağını kaçırmaya değer oyunlar.",
    description: `${site.company}, bağımsız bir mobil oyun stüdyosu. Her eşleştirmenin bir kuleyi ateşlediği üçlü eşleştirme ve kule savunması oyunu ${gemfire.name}'ın ve neon ritim arcade oyunu ${beatBash.name}'in evi.`,
    keywords: [
      "mobil oyun stüdyosu",
      "üçlü eşleştirme",
      "kule savunması",
      "ritim oyunu",
      "mobil oyunlar",
      "bağımsız oyun stüdyosu",
    ],
    ogAlt: `${site.company}. Durağını kaçırmaya değer oyunlar.`,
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
    menu: "Menü",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    language: "Dil",
  },

  clip: {
    play: "Oynat",
    pause: "Duraklat",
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
    title: "Burası senin durağın değil.",
    body: "Bu adreste bir şey yok. Hat diğer yönde geri dönüyor.",
    home: "Stüdyoya dön",
  },

  home: {
    hero: {
      title: "Durağını kaçırmaya değer oyunlar.",
      body: `${site.company}, cebindeki telefon için oyunlar yapan küçük, bağımsız bir stüdyo. Şu an iki oyunumuz var: mücevher eşleştirdikçe kulelerin ateş ettiği ${gemfire.name} ve her inişin şarkıyı çaldığı ${beatBash.name}.`,
    },
    games: {
      view: "Oyunu gör",
      gemfire: {
        alt: `${gemfire.name} görseli: bir kale surundaki dört kule, mücevher tahtasının üzerinden bir iskelet ordusuna ateş ediyor.`,
        status: "Android ve iOS'ta çıktı",
      },
      beatBash: {
        alt: `${beatBash.name} görseli: oyunun logosunun yanında neon bir kule ve basamaklarından zıplayarak çıkan parlak bir küp.`,
        status: "Android'de yayında",
      },
      nextTitle: "Sıradaki",
      nextBody: `${gemfire.name} ve ${beatBash.name}'ten öğrendiğimiz her şey onlardan sonra gelene aktarılıyor. Göstermeye değer bir şey olduğunda ilk burada görünecek.`,
    },
    studio: {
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
      title: rich("Merhaba de. ", { hl: "Hepsini okuyoruz." }),
      body: "Oyuncular, basın, platformlar ve iş ortakları aynı gelen kutusuna ulaşır. Destek sorularına bir iki gün içinde yanıt veriyoruz.",
      support: "Oyuncu desteği",
    },
  },

  gemfire: {
    genre: "Üçlü eşleştirme ve kule savunması",
    pitch: "Mücevherleri eşleştir. Kuleleri ateşle. Suru tut.",
    description: `${gemfire.name}, üçlü eşleştirme ve kule savunması oyunu. Tahtadaki her eşleştirme, suruna yürüyen sürüye aynı renkteki kuleyi ateşler. Dalgaları temizle, dört kuleni seç ve ne kadar dayanabildiğini gör.`,
    ogAlt: `${gemfire.name}: bir kale surundaki kuleler, mücevher tahtasının üzerinden bir iskelet ordusuna ateş ediyor.`,
    hero: {
      body: "Bir kale suruna vidalanmış üçlü eşleştirme tahtası. Üç mücevheri yan yana getir, o renkteki kule tepeden inen akıncılara ateş açsın. Suru tut, cephaneliğini geliştir ve sıradaki bölgeye geç.",
      chips: ["Ücretsiz", "Android 8.0+", "iOS 15+", "Çevrimdışı oynanır", "Zorunlu reklam yok"],
      stats: ["bölüm", "açılacak kule", "tanışılacak yoldaş", "zorunlu reklam"],
    },
    play: {
      title: rich("Eşleştir. Güçlen. ", { hl: "Savun." }),
      body: "Bir tahta, bir sur ve aşağı inmek isteyen şeylerle dolu bir tepe. Yaptığın her eşleştirme, atılmış bir atış.",
      steps: {
        match: {
          title: "Eşleştir",
          body: "Bir mücevheri yanındakinin üzerine kaydır. Aynı renkten üçünü yan yana getir, o renkteki kule enerjiyle dolsun. Sıra ne kadar uzunsa enerji o kadar çok. Gelen rengi eşleştir.",
        },
        power: {
          title: "Güçlen",
          body: "Mücevherle daha güçlü kuleler alınır; bir akıncının düşürdüğü dişli, savaşın ortasında bir kuleyi geliştirir. Ateş çömlekleri, şifalar ve güç yüklemeleri kötü giden bir aşamayı çevirir; dolu bir kuleye dokunarak her şeyi tek seferde boşaltabilirsin.",
        },
        defend: {
          title: "Savun",
          body: "Akıncılar tepeden gerçek zamanlı olarak iner. Bir atış en çok kendi rengindeki akıncıya vurduğunda can yakar. Geçmelerine izin verirsen surunu yıkarlar.",
        },
      },
    },
    arsenal: {
      title: rich("Otuz kule. ", { hl: "Sahada dört tanesi." }),
      body: "Her kulenin işi farklı: yakar, yavaşlatır, sersemletir, sıçrar. Her renk için ayrı alınır ve beş yıldıza kadar geliştirilir. Son onu efsanevidir; rengi yoktur ve her şeye ateş eder.",
      kit: "Çanta",
      charms: "Tahtadaki tılsımlar",
      charmNotes: {
        prism: "Gökkuşağı renkli bir mücevher. Hangi renkle eşleştirirsen o renk sayılır.",
        lance: "Bulunduğu satırı ve sütunu tek vuruşta temizler.",
        stormglass: "Bütün kule hattı tepedeki her şeye ateş eder.",
      },
    },
    campaign: {
      title: rich("On altı bölge. ", { hl: "Sonra hiç bitmeyen dalgalar." }),
      body: "Her bölgenin kendi haritası, kendi akıncıları ve kapıda bekleyen kendi patronları var. Bitiş çizgisi olmayan bir oyun istersen iki farklı mod daha seni bekliyor.",
    },
    companions: {
      title: "Otuz bir dost, teker teker.",
      body: "Monarch ilk savaştan beri yanında. Diğerleri oynadıkça katılır ve seçtiğin yoldaş sıralamalarda seni temsil eder.",
    },
    promises: {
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
          a: "Sohbet yok, mesajlaşma yok ve oyuncuların birbirine ulaşmasının bir yolu yok. Başka bir oyuncunun görebileceği tek şey seçtiğin ad, yoldaşın ve sıralamalardaki puanların; hepsini tek dokunuşla gizleyebilirsin.",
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
      chips: ["Ücretsiz", "Android 8.0+", "Tek dokunuşla kontrol", "Can yok", "Özgün müzik"],
      stats: ["bölüm", "dünya", "zirvede BPM", "kaybedilecek can"],
    },
    play: {
      title: rich("Dokun. İn. ", { hl: "Müziği yap." }),
      body: "Tek parmak, tek vuruş ve ancak senin oynadığın kadar iyi çalan bir şarkı.",
      steps: {
        tap: {
          title: "Zıplamak için dokun",
          body: "Her dokunuş bir zıplayıştır ve bir vuruş sonra, kulenin o an önüne çevirdiği basamağa iner. Bir boşluğu aşmak için havadayken bir kez daha dokun. Fazla yüksek bir basamağa çarparsan ya da kenardan düşersen koşu biter.",
        },
        beat: {
          title: "Vuruşa in",
          body: "Vuruşa kıl payı yakın inersen PERFECT, tam kalbine inersen FLAWLESS. Her iniş şarkının sıradaki notasını örnek hassasiyetinde zamanlanmış olarak çalar; kusursuz bir koşu tıpkı parçanın kendisi gibi duyulur.",
        },
        combo: {
          title: "Komboyu zincirle",
          body: "Art arda gelen Perfect'ler kombo merdivenini tırmanır: OVERDRIVE, HYPERDRIVE, STARBURST ve SUPERNOVA; puanını x5'e kadar katlar, küpünün izi de her basamakta büyür. 250'ye kadar sürdürürsen çubuk gökkuşağı renginde yanar.",
        },
      },
    },
    levels: {
      title: rich("Kırk beş bölüm. ", { hl: "Çal tuşuna bas." }),
      body: "Her bölümün kendi şarkısı, kendi görünümü ve kendi hikâyesi var; tempo da seninle birlikte 240 BPM'e kadar tırmanıyor. Otuz saniyesini dinlemek için bir kapağa dokun.",
      worlds: {
        helix: "Müzikle dönen bir kuleye, her vuruşta bir basamak, dayanabildiğin kadar tırman.",
        skyway: "Gökyüzünde bir yolda koş. Önüne çıkanın yanından kaydırarak geç ve giderken melodiyi topla.",
      },
      listen: "Dinle",
      stop: "Durdur",
    },
    mastery: {
      title: rich("Oynaması kolay. ", { hl: "Ustalaşması zor." }),
      body: "Koşular asla bir FAILED ekranıyla bitmez, yalnızca geçilecek bir puanla. Ritimle yaşayan oyuncular için de peşinden koşulacak çok şey var.",
      items: [
        {
          title: "Notlar ve akış",
          body: "Her koşu isabetine göre D'den S++'ya kadar notlandırılır. Kesintisiz tek bir komboda Flawless vuruşları zincirleyerek 1'den 6'ya kadar bir akış durumuna gir.",
        },
        {
          title: "Sıralamalar",
          body: "Her bölüm için haftalık ve tüm zamanlar sıralaması, üstüne hepsinin toplandığı genel bir sıralama. Kendi takma adını seç ve nerede durduğunu gör.",
        },
        {
          title: "Başarımlar",
          body: "Altı nadirlikte rozetler, sıralamalarda taşıyabileceğin unvanlar, haftalık görevler ve mücevherle ödeme yapan bir lig. Bazılarına yalnızca bir avuç oyuncu sahip olacak.",
        },
        {
          title: "Küp kaplamaları",
          body: "Küpünü bir zara, bir galaksiye, kutuya kapatılmış bir fırtınaya, gerçekten dönen bir zeka küpüne ve daha fazlasına dönüştür. Her kaplama her bölümde çalışır.",
        },
      ],
    },
    promises: {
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
      free: "Android'de ücretsiz.",
    },
  },
};

export default tr;

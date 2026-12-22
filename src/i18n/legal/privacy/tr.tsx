import Link from "next/link";
import { Summary } from "@/components/SiteChrome";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.tr.mail;
const label = gameTextFor("tr").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of privacy/en.tsx. Where the two differ, the English text applies. */
const doc: LegalDoc = {
  title: "Gizlilik Politikası",
  description: `${site.company}, ${game} ve ${bb} verilerini nasıl işliyor, sade bir dille.`,
  intro: `Oyunlarımızın, ${game} ve ${bb}'in, ve bu web sitesinin senin hakkında neler topladığını, neden topladığını ve bu konuda neler yapabileceğini burada anlatıyoruz.`,
  Body: () => (
    <>
      <Summary>
        <p className="mb-2">
          {game}&rsquo;ın tamamını bize adını, e-posta adresini ya da kendinle ilgili başka
          hiçbir bilgiyi vermeden oynayabilirsin. İlerlemen kaydedilip geri yüklenebilsin diye
          anonim bir hesap oluşturulur. Bu hesap bir kişiyi değil, bir kayıt dosyasını tanımlar.
        </p>
        <p className="mb-2">
          Reklamı yalnızca sen izlemeyi seçtiğinde gösteririz; reklamlar, reklam kimliği
          kullanabilen üçüncü taraflarca sağlanır. AB&rsquo;de ve Birleşik Krallık&rsquo;ta önce
          sana sorulur ve cevabını istediğin zaman ayarlar ekranından değiştirebilirsin.
        </p>
        <p>
          Verilerini satmayız. Kim olduğunla ilgilenmiyoruz; tek derdimiz oyunun çalışması.
        </p>
        <p className="mt-2">
          {bb} için de aynısı geçerli: ad yok, e-posta adresi yok, sadece ilerlemen için anonim
          bir hesap. {bb} ayrıca koşular arasında reklam gösterir.
        </p>

      </Summary>

      <h2 id="who-we-are">Biz kimiz</h2>
      <p>
        {game}, {site.company} adıyla faaliyet gösteren {site.entity} ({site.address})
        tarafından yayınlanır; mağaza sayfasında adı geçen yayıncı da budur. AB ve Birleşik
        Krallık Genel Veri Koruma Tüzüğü (GDPR) bakımından, burada anlatılan bilgilerin veri
        sorumlusu biziz. Bize{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> adresinden ulaşabilirsin.
      </p>
      <p>
        Bu politika Android ve iOS&rsquo;taki {game} ve {bb} oyunlarını ve bu web sitesini kapsar.
        İki oyun da {site.entity} tarafından {site.company} adıyla yayınlanır. Ayrı hesapları ve
        ayrı kayıtları olan ayrı uygulamalardır: aralarında hiçbir şey paylaşılmaz. Her oyunun
        topladıkları kendi tablosunda yer alır; önce {game}, sonra{" "}
        <a href="#beat-bash">{bb}</a>. Bu politikanın geri kalanı ikisi için de
        geçerlidir.
      </p>

      <h2 id="what-we-collect">Neleri topluyoruz ve neden</h2>
      <p>
        Her şeyi kapsıyormuş gibi görünmek yerine somut olmaya çalıştık. Bir şey bu tabloda
        yoksa, oyun onu toplamıyor demektir.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ne</th>
              <th>Neden</th>
              <th>Ne zaman</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Anonim bir hesap kimliği</strong>, Firebase Authentication tarafından
                oluşturulur
              </td>
              <td>
                İlerlemen sunucularımıza kaydedilsin ve yeni bir cihazda geri yüklenebilsin
                diye. Rastgele bir karakter dizisidir. Bir giriş hesabı bağlamayı seçmedikçe
                adınla, e-postanla ya da telefon numaranla ilişkilendirilmez.
              </td>
              <td>İlk açılışta</td>
            </tr>
            <tr>
              <td>
                <strong>Oyundaki ilerlemen</strong>: hangi kuşatmaları kaç yıldızla
                bitirdiğin, Sonsuz Nöbet&rsquo;teki en iyi aşaman, altınların, mücevherlerin,
                kalplerin ve ipuçların, sahip olduğun kuleler, çanta ve yoldaşlar, krallığının
                yerleşimi ve üzerinde durduğu topraklar, günlük serin ve ayarların
              </td>
              <td>
                Oyun kaldığın yerden devam etsin ve aynı ilerleme diğer cihazlarında da
                görünsün diye.
              </td>
              <td>Oynadıkça</td>
            </tr>
            <tr>
              <td>
                <strong>Herkese açık bir krallık kartı</strong>: seçtiğin bekçi adı, avatar
                olarak kullandığın yoldaş, bekçi seviyen, krallığının puanı ve yıldız sayısı ve
                ligin
              </td>
              <td>
                Diğer oyuncular seni sıralamada görebilsin ve krallığını ziyaret edebilsin diye.
                Diğer oyuncuların görebildiği tek bilgi budur. Profil sekmesinden istediğin zaman
                kapatabilirsin; kartın kaldırılır.
              </td>
              <td>Sıralama açık olduğu sürece</td>
            </tr>
            <tr>
              <td>
                <strong>Seçtiğin bekçi adı</strong>, iki oyuncu aynı adı alamasın diye
                rezervasyon olarak tutulur
              </td>
              <td>
                Adlar benzersiz kalsın diye. Bu adı sen seçersin; herkese açık olmasını
                istemiyorsan gerçek adını kullanma.
              </td>
              <td>Bir ad belirlersen</td>
            </tr>
            <tr>
              <td>
                <strong>Bağlı bir giriş hesabı</strong>: Apple&rsquo;dan ya da Google&rsquo;dan
                bir kimlik ve o sağlayıcının bize ilettiği bilgiler; buna e-posta adresin de
                dahil olabilir
              </td>
              <td>
                Yalnızca, cihazını kaybetsen de ilerlemen korunsun diye bir hesap bağlamayı
                seçersen. Şifren hiçbir zaman bize gelmez.
              </td>
              <td>Yalnızca bağlarsan</td>
            </tr>
            <tr>
              <td>
                <strong>Satın alma kayıtları</strong>: mağazadaki işlem kimliği ve neyin satın
                alındığı
              </td>
              <td>
                Bir satın almayı Apple ya da Google ile doğrulamak ve parasını ödediğin şeyi
                sana bir kez vermek için. <strong>Kart bilgilerini asla görmeyiz</strong>. Ödeme
                oyunun içinde değil, mağazanın içinde yapılır.
              </td>
              <td>Bir şey satın alırsan</td>
            </tr>
            <tr>
              <td>
                <strong>Reklam kimlikleri ve ilgili veriler</strong>, reklam ortaklarımız
                tarafından işlenir
              </td>
              <td>
                İzlemeyi seçtiğin reklamları göstermek ve oyunun ücretsiz olmasının bedelini
                karşılamak için. Aşağıdaki <a href="#advertising">Reklam</a> bölümüne bak.
              </td>
              <td>Bir reklam izlediğinde</td>
            </tr>
            <tr>
              <td>
                <strong>Oyun analitiği</strong>: bir kuşatmanın başlaması, kazanılması ya da
                kaybedilmesi, bir kule alınması, bir sandık açılması veya bir satın almanın
                tamamlanması gibi olaylar, cihaz düzeyinde bir kimlikle
              </td>
              <td>
                Oyuncuların nerede takıldığını ve oyunun hangi kısımlarının çalışmadığını görmek
                için. Google Analytics for Firebase tarafından işlenir. Aşağıdaki{" "}
                <a href="#analytics">Analitik ve atıf</a> bölümüne bak.
              </td>
              <td>Oynadıkça, gerektiği yerde onayınla</td>
            </tr>
            <tr>
              <td>
                <strong>Yükleme atfı</strong>: varsa seni oyunu yüklemeye hangi reklamın ya da
                bağlantının götürdüğü ve yaptığın satın almaların doğrulanması
              </td>
              <td>
                Reklamlarımızdan hangisinin parasına değdiğini bilmek için. AppsFlyer tarafından
                işlenir.
              </td>
              <td>Bir kez, onay tercihin netleştikten sonra</td>
            </tr>
            <tr>
              <td>
                Başka bir oyuncunun bekçi adı hakkında <strong>yaptığın bir bildirim</strong>
              </td>
              <td>
                Adı inceleyebilmek ve gerekirse değiştirebilmek için. Bildirimler sahte
                yapılamasın diye, bildirimi hangi hesabın yaptığı kaydedilir.
              </td>
              <td>Yalnızca bir adı bildirirsen</td>
            </tr>
            <tr>
              <td>
                <strong>Temel teknik bilgiler</strong>: cihaz modeli, işletim sistemi sürümü,
                dil ve hata tanılamaları
              </td>
              <td>
                Elimizde olmayan bir cihazda bir şeyin neden çöktüğünü ya da bir ekranın neden
                yanlış çizildiğini bulmak için.
              </td>
              <td>Gerektiğinde</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="beat-bash">{bb} neler topluyor, ve neden</h2>
      <p>
        {bb} de aynı şekilde kurulmuştur. Verileri, {game}&rsquo;dan ayrı kendi Firebase
        projesinde ve Avrupa Birliği&rsquo;nde tutulur. Bu tabloda olmayan bir şeyi {bb}{" "}
        toplamaz.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ne</th>
              <th>Neden</th>
              <th>Ne zaman</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Anonim bir hesap kimliği</strong>, Firebase Authentication tarafından
                oluşturulur
              </td>
              <td>
                İlerlemen ilk koşundan itibaren yedeklensin ve yeni bir cihazda geri
                yüklenebilsin diye. Rastgele bir dizedir; bir giriş bağlamadıkça seninle
                ilişkili değildir.
              </td>
              <td>Oyun ilk kez çevrimiçi olduğunda</td>
            </tr>
            <tr>
              <td>
                <strong>Oyun ilerlemen</strong>: her bölümdeki en iyi puanın, notun, isabetin,
                komban ve Flawless vuruşların, mücevherlerin (onları ekleyen satın almalar ve
                ödüller, onlarla açtığın kaplamalar), taktığın kaplama, reklamsız süren,
                nereden devam edeceğin ve ayarların
              </td>
              <td>
                Oyun kaldığın yerden devam etsin ve birkaç cihazdaki ilerleme hiçbir şey
                kaybolmadan birleştirilebilsin diye.
              </td>
              <td>Oynadıkça</td>
            </tr>
            <tr>
              <td>
                <strong>Koşuların</strong>: 16 ya da daha fazla dokunuşlu her koşu için bölüm,
                oyunun gösterdiği puan ve dokunuşlarının tam zamanları; her sıralamadaki en iyi
                koşun için bu dokunuşlar saklanır
              </td>
              <td>
                Sunucumuz her koşuyu sıralamaya almadan ya da bir başarıma saymadan önce
                dokunuşlarından yeniden oynatır; böylece sıralamalarda yalnızca gerçekten
                oynanmış puanlar görünür. Çevrimdışı oynanan koşular telefonun çevrimiçi
                olana kadar orada bekler.
              </td>
              <td>Her koşudan sonra, çevrimiçiyken</td>
            </tr>
            <tr>
              <td>
                <strong>Herkese açık bir oyuncu profili</strong>: takma adın (seçmediysen hesap
                kimliğinden üretilen bir ad), sıralamalardaki puanların ve yerlerin, taktığın
                rozet ve unvan, kazandığın rozetler ve unvanlar, en iyi komban, Flawless vuruş
                sayın, en yüksek tempon, koşu sayın, en iyi lig derecen, sıralamada geçirdiğin
                haftalar ve saate yuvarlanmış oyun süren
              </td>
              <td>
                Diğer oyuncular seni sıralamalarda görebilsin ve profilini oradan açabilsin
                diye. Diğer oyuncuların görebildiği tek bilgi budur. Sıralamalarda görünmek
                istemezsen bize yaz, seni sıralamalardan çıkaralım.
              </td>
              <td>Bir sıralamada bir koşun olduğunda</td>
            </tr>
            <tr>
              <td>
                <strong>Seçtiğin takma ad</strong>, iki oyuncu aynı adı alamasın diye
                rezervasyon olarak tutulur
              </td>
              <td>
                Adlar benzersiz kalsın ve saldırgan ya da başkasını taklit eden adlar
                elensin diye. Bu adı sen seçersin; herkese açık olmasını istemiyorsan gerçek
                adını kullanma.
              </td>
              <td>Bir takma ad belirlersen</td>
            </tr>
            <tr>
              <td>
                <strong>Başarım kaydın</strong>: yeniden oynatılan koşularından toplamlar
                (Flawless vuruşlar, en iyi kombo ve oyun süresi gibi), her bölümdeki en iyi
                sonuçların, bu haftanın görevleri, lig kümen, açtığın rozetler ve unvanlar ile
                ne zaman açtığın ve son koşularının kısa parmak izleri
              </td>
              <td>
                Sunucumuz rozet, unvan, görev ve lig ödüllerini verebilsin ve aynı koşu asla
                iki kez sayılmasın diye. Yalnızca sunucumuzda tutulur.
              </td>
              <td>Koşuların sayıldıkça</td>
            </tr>
            <tr>
              <td>
                <strong>Bağlı bir giriş</strong>: Google ya da Apple&rsquo;dan bir kimlik ve o
                sağlayıcının bize ilettikleri; adın ve e-posta adresin de olabilir
              </td>
              <td>
                Yalnızca giriş yapmayı seçersen, ilerlemen seninle başka bir cihaza gelsin diye.
                Şifren bize hiçbir zaman ulaşmaz.
              </td>
              <td>Yalnızca giriş yaparsan</td>
            </tr>
            <tr>
              <td>
                <strong>Satın alma kayıtları</strong>: mağazanın sipariş kimliği ve ne satın
                alındığı (bir mücevher paketi, Starter Bundle ya da No Ads aboneliği)
              </td>
              <td>
                Ödediğin şeyi oynadığın her cihazda bir kez vermek ve bir aboneliğin etkin olup
                olmadığını bilmek için. <strong>Kart bilgilerini hiçbir zaman görmeyiz</strong>.
              </td>
              <td>Bir şey satın alırsan</td>
            </tr>
            <tr>
              <td>
                <strong>Reklam kimlikleri ve ilgili veriler</strong>, Google AdMob tarafından
                işlenir
              </td>
              <td>
                Koşular arasında reklam göstermek için. Aşağıdaki{" "}
                <a href="#advertising">Reklam</a> bölümüne bak.
              </td>
              <td>Bir reklam istendiğinde</td>
            </tr>
            <tr>
              <td>
                <strong>Oyun istatistikleri</strong>: bir bölümün başlatılması ve bitirilmesi
                (puan, not, isabet ve geçen süreyle birlikte), bir bölümün indirilmesi, bir
                reklamın gösterilmesi, bir kaplamanın takılması, bir başarımın açılması ya da bir
                hatırlatıcının açılması gibi olaylar; bir cihaz kimliği ve hesap kimliğinle
              </td>
              <td>
                Hangi bölümlerin fazla zor olduğunu ve neyin çalışmadığını görmek için.
                Reklam özellikleri kapalı olarak Google Analytics for Firebase tarafından
                işlenir. Aşağıdaki <a href="#analytics">Analitik ve atıf</a> bölümüne bak.
              </td>
              <td>Oynadıkça, gerektiği yerde onayınla</td>
            </tr>
            <tr>
              <td>
                <strong>Çökme raporları</strong>: cihaz modeli, işletim sistemi sürümü,
                uygulamanın çöktüğü andaki durumu ve hesap kimliğin
              </td>
              <td>Çökmeleri bulup düzeltmek için. Firebase Crashlytics tarafından işlenir.</td>
              <td>Oyun çökerse</td>
            </tr>
            <tr>
              <td>
                <strong>Bir uygulama bütünlüğü denetimi</strong>: bir isteğin gerçek bir
                cihazdaki orijinal uygulamadan geldiğini doğrulayan, Google Play Integrity
                (Android) ya da Apple DeviceCheck (iOS) kaynaklı bir belirteç
              </td>
              <td>
                Betikleri ve değiştirilmiş uygulamaları sıralamalardan uzak tutmak için.
                Firebase App Check tarafından işlenir; bize senin hakkında hiçbir şey söylemez.
              </td>
              <td>Oyun sunucumuzla konuştuğunda</td>
            </tr>
            <tr>
              <td>
                <strong>Bir Firebase kurulum kimliği</strong>, oyunun ayarlarını almak için
                kullanılır
              </td>
              <td>
                Reklamların ne sıklıkla gösterildiği gibi şeyleri uygulamanın yeni bir
                sürümünü yayınlamadan ayarlayabilmemiz için. Firebase Remote Config tarafından
                işlenir.
              </td>
              <td>Zaman zaman, çevrimiçiyken</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {bb}&rsquo;in yalnızca telefonunda tuttuğu ve bize hiç göndermediği şeyler de var:
        reklamların senin için nasıl aralıklandırıldığı, hatırlatıcı ayarların, oyunun senden
        mağaza değerlendirmesi isteyip istemediği ve onay tercihlerin (Google&rsquo;ın onay
        formu tarafından saklanır). Hatırlatıcıları telefonunun kendisi planlar: bildirim
        sunucusu da bildirim belirteci de yoktur. {bb} kurulum ilişkilendirmesi kullanmaz,
        iOS&rsquo;tan seni izleme izni istemez ve aşağıda &ldquo;bilerek
        toplamadıklarımız&rdquo; başlığında sayılanlardan hiçbirini toplamaz.
      </p>

      <h3>Bilerek toplamadıklarımız</h3>
      <ul>
        <li>
          {game}&rsquo;da bekçi adı ya da {bb}&rsquo;te takma ad olarak yazmadıkça veya bir giriş
          sağlayıcısı bize iletmedikçe adın.
        </li>
        <li>Bize e-posta göndermedikçe ya da bir giriş hesabı bağlamadıkça e-posta adresin.</li>
        <li>Kişilerin, fotoğrafların, mikrofonun, kameran ya da tam konumun.</li>
        <li>Ödeme kartı bilgilerin. Bunlar bize hiç ulaşmaz.</li>
        <li>Mesajlar. Sohbet yok ve oyuncuların birbirine ulaşmasının hiçbir yolu yok.</li>
      </ul>

      <h2 id="legal-bases">Hukuki dayanaklarımız (Birleşik Krallık ve AB)</h2>
      <ul>
        <li>
          <strong>Sözleşmenin ifası</strong>: ilerlemeni kaydetmek ve geri yüklemek, bir satın
          almayı yerine getirmek. Bunlar olmadan oyun çalışmaz.
        </li>
        <li>
          <strong>Açık rıza</strong>: yasanın onay istediği durumlarda kişiselleştirilmiş
          reklam, oyun analitiği ve yükleme atfı ile herkese açık sıralamada yer almak. Bunların
          hepsi isteğe bağlıdır ve hepsinden vazgeçilebilir.
        </li>
        <li>
          <strong>Meşru menfaat</strong>: oyunları çalışır tutmak, çökmeleri incelemek, hangi
          bölümlerin fazla zor olduğunu ölçmek, {bb}&rsquo;in sıralamalarını ve oyuncu
          profillerini göstermek, adları incelemek ve filtrelemek, koşuları sıralamaya almadan
          önce doğrulamak ve oyun ekonomisinde dolandırıcılığı ve kötüye kullanımı önlemek.
        </li>
        <li>
          <strong>Yasal yükümlülük</strong>: vergi ve muhasebe için satın alma kayıtlarını
          saklamak.
        </li>
      </ul>

      <h2 id="advertising">Reklam</h2>
      <p>
        Oyun ücretsiz ve masrafını reklamlar karşılıyor. Reklamlar önemli olan anlamda isteğe
        bağlı: bölümler arasında reklam ve banner yok. {game}&rsquo;daki her reklam, kalp,
        altın ya da ipucu karşılığında izlemeyi senin seçtiğin bir reklamdır ve her türün
        günlük bir sınırı vardır.
      </p>
      <p>
        Reklamlar, aracılık platformu olarak <strong>Unity LevelPlay</strong> (ironSource) ve
        onun birlikte çalıştığı reklam ağları tarafından sunulur; bunlar şu anda{" "}
        <strong>Unity Ads</strong> ve <strong>Google AdMob</strong>&rsquo;u içerir. Bu
        ortaklar, topladıkları verilerin bağımsız sorumlularıdır ve kendi politikaları vardır:
      </p>
      <ul>
        <li>
          <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" rel="noopener noreferrer" target="_blank">
            Unity: oyuncu ve uygulama kullanıcısı gizlilik politikası
          </a>
        </li>
        <li>
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
            Google: Google, hizmetlerini kullanan site ve uygulamalardan gelen bilgileri nasıl
            kullanır
          </a>
        </li>
      </ul>

      <h3>{bb}&rsquo;te</h3>
      <p>
        İlk altı koşunda reklam yok, hiçbir koşunun ortasında reklam yok ve banner yok.
        Sonrasında, en az 40 saniye süren bir koşunun sonuç ekranından çıkarken tam ekran bir
        reklam çıkabilir: 90 saniyede birden fazla asla değil, genellikle iki ya da üç koşuda
        bir; art arda kötü giden koşulardan sonra ya da bir şey satın aldıktan sonra daha
        seyrek. No Ads aboneliği ve Starter Bundle&rsquo;daki reklamsız günler onları kapatır.
        Reklamların ne sıklıkla gösterildiği uzaktan ayarlanır ve telefonunda tutulur; bize
        gönderilmez.
      </p>
      <p>
        {bb}&rsquo;in reklamlarını yalnızca <strong>Google AdMob</strong> sağlar; AdMob topladığı
        veriler için bağımsız veri sorumlusudur (yukarıdaki Google politikasına bak).
        Android&rsquo;de AdMob cihazın reklam kimliğini kullanabilir; bunu Android ayarlarından
        sıfırlayabilir ya da silebilirsin. {bb} iOS&rsquo;tan izleme izni istemez, bu yüzden iOS&rsquo;ta
        reklam kimliğine erişemez.
      </p>
      <p>
        AEA ve Birleşik Krallık&rsquo;ta {bb} de önce Google onaylı bir onay formuyla sana sorar.
        Cevabını istediğin zaman <strong>Settings</strong> (Ayarlar) ›{" "}
        <strong>Ad privacy choices</strong> üzerinden değiştirebilirsin; bu düğme yasanın
        gerektirdiği her yerde görünür. {bb}&rsquo;te aynı form analitiği de kapsar (aşağıya
        bak).
      </p>

      <h3>Tercihin ve nasıl değiştireceğin</h3>
      <p>
        Avrupa Ekonomik Alanı&rsquo;nda ya da Birleşik Krallık&rsquo;taysan, herhangi bir
        kişiselleştirilmiş reklam gösterilmeden önce Google sertifikalı bir onay formuyla sana
        sorulur. Reddedersen yine reklam görürsün ve izlediğin reklamların ödüllerini yine
        alırsın. Yalnızca reklamlar senin hakkındaki bir profile dayanmaz.
      </p>
      <p>
        Cevabını istediğin zaman değiştirebilirsin: <strong>Ayarlar</strong>&rsquo;ı (Ana
        ekrandaki ya da Profil ekranındaki dişli simgesi) aç ve{" "}
        <strong>{label.privacyChoices}</strong> seçeneğine dokun.
      </p>
      <p>
        iOS&rsquo;ta ayrıca uygulamanın cihazın reklam kimliğini kullanıp kullanamayacağı
        sorulur. Bu cevap işletim sistemine aittir ve{" "}
        <strong>iOS Ayarlar › Gizlilik ve Güvenlik › Takip</strong> bölümünden değiştirilebilir.
      </p>

      <h2 id="analytics">Analitik ve atıf</h2>
      <p>
        Oyuncuların nerede zorlandığını ve neyin çalışmadığını görebilmek için bir kuşatmanın
        başlaması ya da bir sandığın açılması gibi oyun olaylarını{" "}
        <strong>Google Analytics for Firebase</strong> ile kaydediyoruz. Onayın gerektiği
        yerlerde bu olaylar yalnızca sen onay verdikten sonra kaydedilir.
      </p>
      <p>
        Varsa hangi reklamın ya da bağlantının bir yüklemeye yol açtığını öğrenmek ve satın
        almaları doğrulamak için <strong>AppsFlyer</strong> kullanıyoruz. AppsFlyer yalnızca onay
        tercihin belli olduktan sonra başlatılır; kişiselleştirmeyi kabul etmediysen anonim
        modda çalışır. Politikası{" "}
        <a href="https://www.appsflyer.com/legal/services-privacy-policy/" rel="noopener noreferrer" target="_blank">
          appsflyer.com
        </a>{" "}
        adresindedir.
      </p>

      <p>
        {bb}&rsquo;te bir bölümün bitirilmesi gibi olayları kaydediyoruz. Oyun senin tercihini
        bilene kadar analitik kapalıdır: AB&rsquo;de ve Birleşik Krallık&rsquo;ta yalnızca
        Google&rsquo;ın onay formunda bilgilerin cihazında saklanmasını ve içerik ölçümü ile
        istatistik için kullanılmasını kabul edersen başlar; kabul etmezsen hiçbir şey
        gönderilmez. {bb}&rsquo;te Google Analytics for Firebase hiçbir zaman reklam depolaması
        ya da kişiselleştirme kullanmaz: bu sinyaller oyunda kapalıdır ve olaylar yalnızca ölçüm
        içindir. {bb} ayrıca oyun çöktüğünde bir rapor alıp düzeltebilmemiz için{" "}
        <strong>Firebase Crashlytics</strong> kullanır; çökme raporları başka hiçbir şey için
        kullanılmaz. AppsFlyer yalnızca {game}&rsquo;da kullanılır.
      </p>

      <h2 id="sharing">Verilerin kimlerle paylaşılıyor</h2>
      <p>Her biri tek bir iş için az sayıda hizmet sağlayıcı kullanıyoruz:</p>
      <ul>
        <li>
          <strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud Functions,
          Analytics, Crashlytics, App Check, Remote Config): anonim hesaplar, kayıtlı ilerleme,
          iki oyunun sıralamaları, {bb}&rsquo;in koşu denetimleri ve başarımları ve çökme
          raporları. Kayıtlar Avrupa Birliği&rsquo;nde, her oyun için ayrı bir projede
          saklanır.
        </li>
        <li>
          <strong>Apple ve Google</strong>: uygulamanın dağıtımı, seçersen giriş, ödemeler ve
          satın alma doğrulaması.
        </li>
        <li>
          <strong>Unity LevelPlay ve reklam ağları</strong>: yukarıda anlatıldığı gibi reklam.
        </li>
        <li>
          <strong>AppsFlyer</strong>: yukarıda anlatıldığı gibi yükleme atfı.
        </li>
        <li>
          <strong>Google AdMob</strong>: yukarıda anlatıldığı gibi {bb}&rsquo;teki reklamlar.
        </li>
        <li>
          <strong>Upstash</strong>: {bb}&rsquo;in sıralamalarının sıralama dizinini (hesap
          kimliğin, puanların, takma adın ve taktığın rozet ile unvan) Almanya&rsquo;nın
          Frankfurt kentindeki sunucularda tutar. Koşuların kendisi Firebase&rsquo;te saklanır.
        </li>
        <li>
          <strong>Cloudflare</strong>: {bb}&rsquo;te indirdiğin bölümleri ve küp kaplamalarını
          ulaştırır. Her
          sunucu gibi dosyaları gönderebilmek için IP adresini görür; hesabını veya
          kayıtlarını almaz.
        </li>
        <li>
          <strong>Firebase Crashlytics</strong>: {bb}&rsquo;in çökme raporları. {bb}&rsquo;in kayıtları
          ayrı bir Firebase projesinde, yine AB&rsquo;de tutulur.
        </li>
      </ul>
      <p>
        Kişisel bilgileri satmayız ve yukarıdaki reklam ortaklarının senin onayınla yaptıklarının
        ötesinde, bağlamlar arası davranışsal reklamcılık için paylaşmayız.
      </p>

      <h2 id="transfers">Yurt dışına aktarım</h2>
      <p>
        Kayıt verilerimiz Avrupa Birliği&rsquo;nde tutulur. Hizmet sağlayıcılarımızdan bazıları
        Amerika Birleşik Devletleri&rsquo;nde yerleşiktir ve verileri orada işleyebilir; bunu
        Avrupa Komisyonu&rsquo;nun standart sözleşme maddelerine, AB-ABD Veri Gizliliği
        Çerçevesi&rsquo;ne ya da eşdeğer bir güvenceye dayanarak yaparlar.
      </p>

      <h2 id="retention">Ne kadar süre saklıyoruz</h2>
      <ul>
        <li>
          <strong>Kayıtlı ilerleme</strong>: hesap kullanıldığı sürece ve kullanılmaz hâle
          geldikten sonra 24 aya kadar; bu sürenin sonunda silinebilir.
        </li>
        <li>
          <strong>Herkese açık krallık kartın</strong>: gizleyene ya da verilerini silene kadar,
          hangisi önce olursa. Sıralamalar her gece yeniden oluşturulur; gizlenen bir kart bir gün
          içinde sıralamadan çıkar.
        </li>
        <li>
          <strong>Satın alma kayıtları</strong>: vergi ve muhasebe mevzuatının gerektirdiği süre
          boyunca, genellikle yedi yıl, ve bir makbuzun iki kez kullanılmasını önlemek için
          gereken süre boyunca. Bunları yok etmemize izin verilmediği için oyun verilerin
          silindiğinde de saklanırlar.
        </li>
        <li>
          Diğer oyuncuların adları hakkında <strong>yaptığın bildirimler</strong>: bildirilen
          hesap var olduğu sürece; incelemenin yapıldığı gösterilebilsin diye.
        </li>
        <li>
          <strong>{bb}&rsquo;in sıralamaları, profili ve başarımları</strong>: her sıralamadaki
          en iyi koşun, takma adın ve başarım kaydın hesabın var olduğu sürece saklanır.
          Haftalık sıralamalar, haftaları bittikten sonra dört hafta saklanır.
        </li>
        <li>
          <strong>Çökme raporları</strong> ({bb}): 90 gün.
        </li>
      </ul>

      <h2 id="rights">Hakların</h2>
      <p>
        AB ya da Birleşik Krallık GDPR&rsquo;ı senin için geçerliyse, verilerinin bir kopyasını
        isteme, düzeltilmesini isteme, silinmesini isteme, kullanımını kısıtlama ya da itiraz
        etme ve verdiğin onayı geri çekme hakların vardır. Kaliforniya Tüketici Gizliliği Yasası
        ve başka yasalar kapsamında da benzer haklar bulunur.
      </p>
      <p>
        En hızlı yollar oyunun içinde: sıralamadan çıkma seçeneği Profil sekmesinde, reklam
        tercihi Ayarlar&rsquo;da, hesap silme de Profil sekmesinde. Başka her şey için ya da her
        şeyi silmek için{" "}
        <Link href={localePath("tr", "/delete-account")}>verilerini silme</Link> sayfasına bak
        veya <a href={mailto(mail.privacy)}>{site.email}</a> adresine yaz. 30 gün içinde yanıt
        veririz.
      </p>
      <p>
        Hesaplar varsayılan olarak anonim olduğundan, bir talebi yerine getirmeden önce hangi
        hesabın sana ait olduğunu kanıtlamanı isteyebiliriz; bu genellikle talebi bağlı bir giriş
        hesabının e-posta adresinden göndererek ya da oyunda gösterilen hesap kimliğini bize
        ileterek yapılır.
      </p>
      <p>
        Verilerini kötü işlediğimizi düşünüyorsan, ülkendeki veri koruma otoritesine şikâyette
        bulunabilirsin.
      </p>

      <p>
        {bb}&rsquo;te reklam tercihi (<strong>Ad privacy choices</strong>) ve{" "}
        <strong>Delete account</strong> (hesabı sil) ikisi de <strong>Settings</strong>{" "}
        içindedir; takma adını ana menüdeki profil tuşundan değiştirirsin.
      </p>

      <h2 id="children">Çocuklar</h2>
      <p>
        {game} genel kitleye yönelik bir oyundur. 13 yaşından küçük çocuklara yönelik değildir
        ve reklam ortaklarımız nezdinde çocuklara yönelik uygulama olarak kayıtlı değildir. 13
        yaşından küçük çocuklardan bilerek kişisel bilgi toplamayız. Bir çocuğun bize bilgi
        verdiğini düşünüyorsan <a href={mailto(mail.child)}>{site.email}</a> adresine yaz;
        bilgileri sileriz.
      </p>

      <p>
        Aynısı {bb} için de geçerli: herkese yönelik bir oyundur, 13 yaşından küçük çocuklara
        yönelik değildir ve reklam ortaklarımıza çocuklara yönelik uygulama olarak kayıtlı
        değildir.
      </p>

      <h2 id="youtube">YouTube yayın aracımız</h2>
      <p>Oyunların yanı sıra, kendi ürettiğimiz kısa videoları bize ait bir YouTube kanalında yayınlamak ve bu videoların nasıl performans gösterdiğini görmek için BB Studio adlı dahili bir araç kullanıyoruz. BB Studio, YouTube API Hizmetlerini kullanır. Yalnızca kendi ekibimiz kullanır, yalnızca kendi kanalımızda oturum açar ve başka hiç kimseye sunulmaz.</p>
      <p>YouTube Data API ve YouTube Analytics API aracılığıyla yalnızca o kanalın kendi videolarına ve bunların istatistiklerine (görüntülenme, izlenme süresi, beğeniler, yorum ve paylaşım sayıları, kazanılan aboneler) erişir. Bu sayıları yalnızca sıradaki videolara karar vermek için kullanırız. Kendi bilgisayarımızda kalırlar ve 30 gün içinde güncellenir ya da silinirler.</p>
      <p>Başka hiçbir YouTube kullanıcısı veya kanalı hakkında bilgiye erişmez, toplamaz ya da saklamaz ve YouTube verilerini kimseyle paylaşmaz.</p>
      <p>YouTube’un bu araç üzerinden kullanımı YouTube Hizmet Şartları’na (<a href="https://www.youtube.com/t/terms">https://www.youtube.com/t/terms</a>) ve Google Gizlilik Politikası’na (<a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a>) tabidir. Kanal sahibi, aracın erişimini Google güvenlik ayarlarından istediği zaman iptal edebilir: <a href="https://security.google.com/settings/security/permissions">https://security.google.com/settings/security/permissions</a>.</p>

      <h2 id="tiktok">TikTok yayın aracımız</h2>
      <p>Aynı dahili araç olan BB Studio, kendi ürettiğimiz kısa videoları bize ait bir TikTok hesabında da yayınlar; bunu TikTok'un Login Kit, Content Posting API ve Display API hizmetleriyle yapar. Yalnızca kendi ekibimiz kullanır ve yalnızca kendi hesabımızda oturum açar.</p>
      <p>O hesabın temel profiline (bize ait olduğunu doğrulamak için) erişir, kendi ürettiğimiz videoları yayınlar ve bu videoların herkese açık istatistiklerini (görüntülenme, beğeni, yorum, paylaşım) okur. Bu sayıları yalnızca sıradaki videolara karar vermek için kullanırız. Kendi bilgisayarımızda kalırlar ve 30 gün içinde güncellenir ya da silinirler.</p>
      <p>Başka hiçbir TikTok kullanıcısı hakkında bilgiye erişmez ve TikTok verilerini kimseyle paylaşmaz.</p>
      <p>TikTok'un bu araç üzerinden kullanımı TikTok Hizmet Şartları'na (<a href="https://www.tiktok.com/legal/terms-of-service">https://www.tiktok.com/legal/terms-of-service</a>) ve Gizlilik Politikası'na (<a href="https://www.tiktok.com/legal/privacy-policy">https://www.tiktok.com/legal/privacy-policy</a>) tabidir. Hesap sahibi, aracın erişimini TikTok uygulamasından istediği zaman kaldırabilir: Ayarlar ve gizlilik › Güvenlik ve izinler › Uygulamalar ve hizmetler.</p>

      <h2 id="this-website">Bu web sitesi</h2>
      <p>
        Bu site statiktir. Çerez kullanmaz, analitik çalıştırmaz ve seni takip etmez. Senin
        hakkında bildiği tek şey, sayfayı sana gönderebilmesi için tarayıcının barındırma
        sağlayıcımıza ilettikleridir. Bir dil seçersen ya da dil önerisini kapatırsan, tarayıcın
        bunu sekme açık kaldığı sürece hatırlar; bu bilgi cihazında kalır ve bize hiçbir zaman
        gönderilmez.
      </p>

      <h2 id="changes">Değişiklikler</h2>
      <p>
        Bu politikayı değiştirirsek en üstteki tarihi güncelleriz; önemli bir değişiklik olursa,
        yürürlüğe girmeden önce oyunda duyururuz.
      </p>
      <p>
        Bu politika başka dillerde de yayınlanır. Bunlar bu İngilizce metnin çevirileridir;
        biri İngilizce metinden farklıysa İngilizce metin geçerlidir.
      </p>

      <h2 id="contact">İletişim</h2>
      <p>
        {site.entity}, {site.company} adıyla faaliyet göstermektedir
        <br />
        {site.address}
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </>
  ),
};

export default doc;

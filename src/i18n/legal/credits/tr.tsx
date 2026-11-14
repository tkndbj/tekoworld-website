import { localePath } from "@/i18n/locales";
import { Sources, beatSections, sections, type BeatUsed, type Used } from "@/i18n/legal/credits/sources";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, site } from "@/lib/site";

const game = gemfire.name;
const bb = beatBash.name;

const used: Used = {
  craftpix:
    "Gördüğün şeylerin çoğu: mücevherler, akıncılar ve animasyonları, kuleler, savaş alanları, arayüz kiti, dünya haritaları ve gökyüzleri ve köyün karo setleri.",
  layerlab:
    "Mağaza raflarındaki altın ve mücevher görselleri ve ekranın altındaki simgeler.",
  envato: "Hazine sandıkları ve açılış animasyonları ile üç akıncı ordusundan biri.",
  kaykit:
    "Krallığındaki binaların oluşturulduğu 3D modeller ve boss'lardan biri. CC0 lisansıyla yayınlanmıştır.",
  gameburp: "Oyundaki ses efektlerinin çoğu.",
  rpgmagic: "Büyüler: vurulmak yerine yapılan her şey.",
  craftpixMusic: "Menüde ve dünya haritasında duyduğun müzik.",
  titan:
    "Oyundaki her kelime bu yazı tipiyle yazılır. SIL Open Font License ile yayınlanmıştır; bizim kullandığımız kopya Türkçe, Lehçe, Çekçe ve Macarca adlar için aksanlı harfler ekler ve bu yüzden farklı bir adla anılır.",
};

const beatUsed: BeatUsed = {
  gabriel: "Küpün indiğinde çıkan patlamalar ve kıvılcımlar, ve sütunların ateşinin ve ışığının çizildiği doku.",
  layerlab: "Mağazadaki ve kaplamalar ekranındaki mücevher görselleri.",
  lilita: "Menülerdeki büyük yazılar. SIL Open Font License ile yayınlanmıştır.",
  unbounded: "Puanlar, değerlendirmeler ve menülerdeki diğer yazılar. SIL Open Font License ile yayınlanmıştır.",
  levelFonts:
    "Her bölümün kendi başlık yazı tipi: Audiowide, Cinzel, Almendra, Saira Stencil One, Orbitron, Bungee, Rubik Dirt, Iceberg, Creepster, Pirata One, Black Ops One ve Shrikhand. Hepsi SIL Open Font License ile yayınlanmıştır.",
};

/** Translation of credits/en.tsx. */
const doc: LegalDoc = {
  title: "Emeği geçenler",
  description: `${game} ve ${bb}'in yapıldığı görseller, sesler ve yazılımlar, ve onları kimin yaptığı.`,
  intro: `${game} ve ${bb}, ${site.company} tarafından yapılır. İçlerindeki görseller ve sesler aşağıdaki stüdyolardan lisanslanmıştır; onlara küçük puntolu yazılardan çok teşekkür borçluyuz.`,
  Body: () => (
    <>
      <p>
        Buradaki her paket ya satın alındı ya da kamu malı olarak yayınlandı ve lisansların
        hiçbiri adının anılmasını istemiyor. Yine de anıyoruz, çünkü bunların hepsini birileri
        çizdi.
      </p>

      <h2 id="gemfire">{game}</h2>

      <h3>Görseller</h3>
      <Sources ids={sections.art} used={used} />

      <h3>Ses ve müzik</h3>
      <Sources ids={sections.sound} used={used} />

      <h3>Yazı tipi</h3>
      <Sources ids={sections.type} used={used} />

      <h3>Yazılım</h3>
      <p>
        <strong>Unity</strong> ile, <strong>Google Firebase</strong> üzerinde geliştirildi.
        Reklamlar <strong>Unity LevelPlay</strong> ve <strong>Google AdMob</strong> üzerinden
        sunulur; onay ise Google&rsquo;ın Kullanıcı Mesajlaşma Platformu ile alınır. Bunların her
        birinin ne aldığı ve ne için kullandığı{" "}
        <a href={localePath("tr", "/privacy")}>gizlilik politikasında</a> anlatılıyor.
      </p>

      <h2 id="beat-bash">{bb}</h2>

      <h3>Görseller</h3>
      <Sources ids={beatSections.art} used={beatUsed} />
      <p>
        Kuleler, küp, gökyüzleri, yaratıklar, kaplamalar ve ana görsel oyun için yapıldı.
      </p>

      <h3>Ses ve müzik</h3>
      <p>
        {bb}&rsquo;teki her şarkı, her iniş enstrümanı ve her ses efekti oyun için yapıldı.
      </p>

      <h3>Yazı tipi</h3>
      <Sources ids={beatSections.type} used={beatUsed} />

      <h3>Yazılım</h3>
      <p>
        <strong>Unity</strong> ile, <strong>Google Firebase</strong> üzerinde yapıldı;
        sıralamalar için <strong>Upstash</strong>, indirmeler için <strong>Cloudflare</strong>{" "}
        kullanılır. Reklamları <strong>Google AdMob</strong> sağlar, onay Google&rsquo;ın User
        Messaging Platform&rsquo;u ile alınır.{" "}
        <a href={localePath("tr", "/privacy#beat-bash")}>Gizlilik politikasına</a> bak.
      </p>

      <h2>Eksik biri mi var?</h2>
      <p>
        {game}&rsquo;da görülen bir şeyi sen yaptıysan ve bu listede yoksan,{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> adresine yaz; düzeltelim.
      </p>
    </>
  ),
};

export default doc;

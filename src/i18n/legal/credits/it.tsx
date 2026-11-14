import { localePath } from "@/i18n/locales";
import { Sources, beatSections, sections, type BeatUsed, type Used } from "@/i18n/legal/credits/sources";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, site } from "@/lib/site";

const game = gemfire.name;
const bb = beatBash.name;

const used: Used = {
  craftpix:
    "Quasi tutto quello che vedi: le gemme, i predoni e le loro animazioni, le torrette, i campi di battaglia, il kit dell'interfaccia, le mappe e i cieli del mondo e i tileset del villaggio.",
  layerlab:
    "Le illustrazioni di monete e gemme sugli scaffali del negozio, e le icone in fondo allo schermo.",
  envato: "I forzieri del tesoro e il modo in cui si aprono, e uno dei tre eserciti di predoni.",
  kaykit:
    "I modelli 3D da cui vengono renderizzati gli edifici del tuo regno, e uno dei suoi boss. Pubblicati con licenza CC0.",
  gameburp: "La maggior parte degli effetti sonori del gioco.",
  rpgmagic: "Gli incantesimi: tutto ciò che viene lanciato invece che colpito.",
  craftpixMusic: "La musica del menu e della mappa del mondo.",
  titan:
    "Ogni parola del gioco è scritta con questo carattere. Pubblicato con la SIL Open Font License; la copia che distribuiamo aggiunge lettere accentate per nomi turchi, polacchi, cechi e ungheresi, e per questo ha un altro nome.",
};

const beatUsed: BeatUsed = {
  gabriel:
    "Le esplosioni e le scintille quando il tuo cubo atterra, e il rumore da cui sono disegnati il fuoco e la luce dei pilastri.",
  layerlab: "Le illustrazioni delle gemme nel negozio e nella schermata delle skin.",
  lilita: "Le grandi scritte dei menu. Pubblicato con la SIL Open Font License.",
  unbounded:
    "I punteggi, i giudizi e il resto delle scritte dei menu. Pubblicati con la SIL Open Font License.",
  levelFonts:
    "Il carattere del titolo di ogni livello: Audiowide, Cinzel, Almendra, Saira Stencil One, Orbitron, Bungee, Rubik Dirt, Iceberg, Creepster, Pirata One, Black Ops One e Shrikhand. Tutti pubblicati con la SIL Open Font License.",
};

/** Translation of credits/en.tsx. */
const doc: LegalDoc = {
  title: "Crediti",
  description: `La grafica, i suoni e il software con cui sono fatti ${game} e ${bb}, e chi li ha creati.`,
  intro: `${game} e ${bb} sono fatti da ${site.company}. La grafica e i suoni al loro interno sono concessi in licenza dagli studi qui sotto, a cui si devono più ringraziamenti che caratteri piccoli.`,
  Body: () => (
    <>
      <p>
        Ognuno di questi pacchetti è stato acquistato o pubblicato nel pubblico dominio, e
        nessuna delle licenze chiede di essere citata. Li citiamo comunque, perché qualcuno ha
        disegnato tutto questo.
      </p>

      <h2 id="gemfire">{game}</h2>

      <h3>Grafica</h3>
      <Sources ids={sections.art} used={used} />

      <h3>Suoni e musica</h3>
      <Sources ids={sections.sound} used={used} />

      <h3>Carattere</h3>
      <Sources ids={sections.type} used={used} />

      <h3>Software</h3>
      <p>
        Realizzato con <strong>Unity</strong>, su <strong>Google Firebase</strong>. La
        pubblicità è servita tramite <strong>Unity LevelPlay</strong> e{" "}
        <strong>Google AdMob</strong>, e il consenso è raccolto con la User Messaging Platform di
        Google. Cosa riceve ciascuno, e a cosa serve, è spiegato nell&rsquo;
        <a href={localePath("it", "/privacy")}>informativa sulla privacy</a>.
      </p>

      <h2 id="beat-bash">{bb}</h2>

      <h3>Grafica</h3>
      <Sources ids={beatSections.art} used={beatUsed} />
      <p>
        Le torri, il cubo, i cieli, le creature, le skin e l&rsquo;illustrazione principale
        sono stati creati per il gioco.
      </p>

      <h3>Suoni e musica</h3>
      <p>
        Ogni canzone, ogni strumento degli atterraggi e ogni effetto sonoro di {bb} sono stati
        creati per il gioco.
      </p>

      <h3>Carattere</h3>
      <Sources ids={beatSections.type} used={beatUsed} />

      <h3>Software</h3>
      <p>
        Realizzato con <strong>Unity</strong>, su <strong>Google Firebase</strong>, con{" "}
        <strong>Upstash</strong> per le classifiche e <strong>Cloudflare</strong> per i
        download. La pubblicità è fornita da <strong>Google AdMob</strong> e il consenso è
        raccolto con la User Messaging Platform di Google. Vedi l&rsquo;
        <a href={localePath("it", "/privacy#beat-bash")}>informativa sulla privacy</a>.
      </p>

      <h2>Manca qualcuno?</h2>
      <p>
        Se hai realizzato qualcosa che si vede in {game} e non sei in questo elenco, scrivi a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> e rimedieremo.
      </p>
    </>
  ),
};

export default doc;

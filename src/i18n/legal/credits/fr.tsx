import { localePath } from "@/i18n/locales";
import { Sources, beatSections, sections, type BeatUsed, type Used } from "@/i18n/legal/credits/sources";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, site } from "@/lib/site";

const game = gemfire.name;
const bb = beatBash.name;

const used: Used = {
  craftpix:
    "Presque tout ce que tu vois : les gemmes, les pillards et leurs animations, les tourelles, les champs de bataille, le kit d'interface, les cartes et les ciels du monde, et les tilesets du village.",
  layerlab:
    "Les illustrations de pièces et de gemmes sur les étagères de la boutique, et les icônes en bas de l'écran.",
  envato: "Les coffres au trésor et leur façon de s'ouvrir, et l'une des trois armées de pillards.",
  kaykit:
    "Les modèles 3D à partir desquels sont rendus les bâtiments de ton royaume, et l'un de ses boss. Publiés sous CC0.",
  gameburp: "La plupart des effets sonores du jeu.",
  rpgmagic: "Les sorts : tout ce qui est lancé plutôt que frappé.",
  craftpixMusic: "La musique du menu et de la carte du monde.",
  titan:
    "Tous les mots du jeu sont écrits dans cette police. Publiée sous la SIL Open Font License ; la copie que nous livrons ajoute des lettres accentuées pour les noms turcs, polonais, tchèques et hongrois, et porte donc un autre nom.",
};

const beatUsed: BeatUsed = {
  gabriel:
    "Les éclats et les étincelles quand ton cube atterrit, et le bruit dont sont tirés le feu et la lumière des piliers.",
  layerlab: "Les illustrations de gemmes dans la boutique et sur l'écran des skins.",
  lilita: "Les grandes lettres des menus. Publiée sous la SIL Open Font License.",
  unbounded: "Les scores, les jugements et le reste des textes des menus. Publiées sous la SIL Open Font License.",
  levelFonts:
    "La police de titre propre à chaque niveau : Audiowide, Cinzel, Almendra, Saira Stencil One, Orbitron, Bungee, Rubik Dirt, Iceberg, Creepster, Pirata One, Black Ops One et Shrikhand. Toutes publiées sous la SIL Open Font License.",
};

/** Translation of credits/en.tsx. */
const doc: LegalDoc = {
  title: "Crédits",
  description: `Les graphismes, les sons et les logiciels dont sont faits ${game} et ${bb}, et qui les a créés.`,
  intro: `${game} et ${bb} sont faits par ${site.company}. Leurs graphismes et leurs sons sont sous licence des studios ci-dessous, à qui l'on doit des remerciements plutôt que des petits caractères.`,
  Body: () => (
    <>
      <p>
        Chacun de ces packs a été acheté ou publié dans le domaine public, et aucune des
        licences ne demande de mention. Nous les citons quand même, parce que quelqu&rsquo;un a
        dessiné tout ça.
      </p>

      <h2 id="gemfire">{game}</h2>

      <h3>Art</h3>
      <Sources ids={sections.art} used={used} />

      <h3>Son et musique</h3>
      <Sources ids={sections.sound} used={used} />

      <h3>Typographie</h3>
      <Sources ids={sections.type} used={used} />

      <h3>Logiciels</h3>
      <p>
        Conçu avec <strong>Unity</strong>, sur <strong>Google Firebase</strong>. Les publicités
        sont diffusées via <strong>Unity LevelPlay</strong> et <strong>Google AdMob</strong>, et
        le consentement est recueilli avec la plateforme de messages aux utilisateurs de Google.
        Ce que chacun reçoit, et à quoi cela sert, est expliqué dans la{" "}
        <a href={localePath("fr", "/privacy")}>politique de confidentialité</a>.
      </p>

      <h2 id="beat-bash">{bb}</h2>

      <h3>Art</h3>
      <Sources ids={beatSections.art} used={beatUsed} />
      <p>
        Les tours, le cube, les ciels, les créatures, les skins et l&rsquo;illustration
        principale ont été créés pour le jeu.
      </p>

      <h3>Son et musique</h3>
      <p>
        Chaque morceau, chaque instrument joué à l&rsquo;atterrissage et chaque effet sonore de{" "}
        {bb} a été créé pour le jeu.
      </p>

      <h3>Typographie</h3>
      <Sources ids={beatSections.type} used={beatUsed} />

      <h3>Logiciels</h3>
      <p>
        Fait avec <strong>Unity</strong>, sur <strong>Google Firebase</strong>, avec{" "}
        <strong>Upstash</strong> pour les classements et <strong>Cloudflare</strong> pour les
        téléchargements. Les publicités sont fournies par <strong>Google AdMob</strong>, et le
        consentement est recueilli via la User Messaging Platform de Google. Voir la{" "}
        <a href={localePath("fr", "/privacy#beat-bash")}>politique de confidentialité</a>.
      </p>

      <h2>Il manque quelqu&rsquo;un ?</h2>
      <p>
        Si tu as créé quelque chose qu&rsquo;on voit dans {game} et que tu n&rsquo;es pas sur
        cette liste, écris à <a href={`mailto:${site.email}`}>{site.email}</a> et nous
        corrigerons ça.
      </p>
    </>
  ),
};

export default doc;

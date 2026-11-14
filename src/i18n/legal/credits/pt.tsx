import { localePath } from "@/i18n/locales";
import { Sources, beatSections, sections, type BeatUsed, type Used } from "@/i18n/legal/credits/sources";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, site } from "@/lib/site";

const game = gemfire.name;
const bb = beatBash.name;

const used: Used = {
  craftpix:
    "Quase tudo o que você vê: as gemas, os invasores e suas animações, as torres, os campos de batalha, o kit de interface, os mapas e céus do mundo e os tilesets da vila.",
  layerlab:
    "As artes de moedas e gemas nas prateleiras da loja, e os ícones na parte de baixo da tela.",
  envato: "Os baús de tesouro e o jeito como abrem, e um dos três exércitos de invasores.",
  kaykit:
    "Os modelos 3D a partir dos quais os prédios do seu reino são renderizados, e um dos chefes. Publicados sob CC0.",
  gameburp: "A maioria dos efeitos sonoros do jogo.",
  rpgmagic: "Os feitiços: tudo o que é lançado em vez de golpeado.",
  craftpixMusic: "A música que toca no menu e sobre o mapa do mundo.",
  titan:
    "Todas as palavras do jogo usam esta fonte. Publicada sob a SIL Open Font License; a cópia que distribuímos acrescenta letras acentuadas para nomes turcos, poloneses, tchecos e húngaros, e por isso tem outro nome.",
};

const beatUsed: BeatUsed = {
  gabriel:
    "As explosões e faíscas quando o seu cubo pousa, e o ruído a partir do qual são desenhados o fogo e a luz dos pilares.",
  layerlab: "As artes de gemas na loja e na tela de skins.",
  lilita: "As letras grandes dos menus. Publicada sob a SIL Open Font License.",
  unbounded:
    "As pontuações, as avaliações de acerto e o resto das palavras dos menus. Publicadas sob a SIL Open Font License.",
  levelFonts:
    "A fonte de título própria de cada fase: Audiowide, Cinzel, Almendra, Saira Stencil One, Orbitron, Bungee, Rubik Dirt, Iceberg, Creepster, Pirata One, Black Ops One e Shrikhand. Todas publicadas sob a SIL Open Font License.",
};

/** Translation of credits/en.tsx. */
const doc: LegalDoc = {
  title: "Créditos",
  description: `A arte, os sons e o software de que o ${game} e o ${bb} são feitos, e quem os fez.`,
  intro: `O ${game} e o ${bb} são feitos pela ${site.company}. A arte e os sons deles são licenciados dos estúdios abaixo, a quem devemos mais agradecimentos do que letras miúdas.`,
  Body: () => (
    <>
      <p>
        Todos estes pacotes foram comprados ou lançados em domínio público, e nenhuma das
        licenças pede crédito. Citamos mesmo assim, porque alguém desenhou tudo isso.
      </p>

      <h2 id="gemfire">{game}</h2>

      <h3>Arte</h3>
      <Sources ids={sections.art} used={used} />

      <h3>Som e música</h3>
      <Sources ids={sections.sound} used={used} />

      <h3>Tipografia</h3>
      <Sources ids={sections.type} used={used} />

      <h3>Software</h3>
      <p>
        Feito com <strong>Unity</strong>, sobre o <strong>Google Firebase</strong>. Os anúncios
        são servidos pelo <strong>Unity LevelPlay</strong> e pelo <strong>Google AdMob</strong>,
        e o consentimento é coletado pela Plataforma de Mensagens ao Usuário do Google. O que
        cada um recebe, e para que é usado, está explicado na{" "}
        <a href={localePath("pt", "/privacy")}>política de privacidade</a>.
      </p>

      <h2 id="beat-bash">{bb}</h2>

      <h3>Arte</h3>
      <Sources ids={beatSections.art} used={beatUsed} />
      <p>
        As torres, o cubo, os céus, as criaturas, as skins e a arte principal foram feitos para
        o jogo.
      </p>

      <h3>Som e música</h3>
      <p>
        Todas as músicas, todos os instrumentos dos pousos e todos os efeitos sonoros do {bb}{" "}
        foram feitos para o jogo.
      </p>

      <h3>Tipografia</h3>
      <Sources ids={beatSections.type} used={beatUsed} />

      <h3>Software</h3>
      <p>
        Feito com <strong>Unity</strong>, sobre o <strong>Google Firebase</strong>, com o{" "}
        <strong>Upstash</strong> para os rankings e a <strong>Cloudflare</strong> para os
        downloads. Os anúncios vêm do <strong>Google AdMob</strong>, e o consentimento é
        coletado pela User Messaging Platform do Google. Veja a{" "}
        <a href={localePath("pt", "/privacy#beat-bash")}>política de privacidade</a>.
      </p>

      <h2>Faltou alguém?</h2>
      <p>
        Se você fez algo que aparece no {game} e não está nesta lista, escreva para{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> e vamos corrigir.
      </p>
    </>
  ),
};

export default doc;

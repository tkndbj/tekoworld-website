import Link from "next/link";
import { Question } from "@/components/Question";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.pt.mail;
const label = gameTextFor("pt").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of support/en.tsx. Button names are the game's own Portuguese labels. */
const doc: LegalDoc = {
  title: "Suporte",
  description: `Ajuda com ${game} e ${bb}: progresso perdido, compras, sincronia, anúncios e contas.`,
  intro: `Algo não está funcionando no ${game} ou no ${bb}? Escreva para nós. Uma pessoa de verdade lê.`,
  Body: () => (
    <>
      <p className="not-prose mb-10">
        <a href={mailto(mail.support)} className="btn btn-fire">
          Escreva para {site.email}
        </a>
      </p>

      <p>
        Costumamos responder em um ou dois dias. Ajuda muito se você incluir seu{" "}
        <strong>identificador de conta</strong> (aba Perfil, cartão Conta), o modelo do seu
        aparelho e o que você esperava que acontecesse.
      </p>

      <h2>Perguntas frequentes</h2>

      <div className="not-prose">
        <Question q="Perdi meu progresso depois de reinstalar.">
          <p>
            Se você nunca vinculou uma conta da Apple ou do Google, o reino estava ligado a uma
            conta anônima naquele aparelho, e reinstalar pode deixá-lo para trás. Abra a aba{" "}
            <strong>Perfil</strong> e entre com Google ou Apple. É isso que faz o progresso
            sobreviver a um aparelho perdido ou apagado no futuro.
          </p>
          <p>
            Se você <em>vinculou</em>, entre com o mesmo provedor e seu reino deve voltar. Se
            não voltar, envie um e-mail com o endereço do login.
          </p>
        </Question>

        <Question q="Paguei por algo e não recebi.">
          <p>
            Primeiro, abra o jogo de novo com internet. Compras não concluídas são entregues de
            novo automaticamente ao abrir, e uma compra interrompida por um travamento ou queda
            de conexão costuma se resolver assim. O botão{" "}
            <strong>{label.restorePurchases}</strong> na loja faz o mesmo quando você quiser.
          </p>
          <p>
            Se ainda não chegou, envie um e-mail com o recibo da loja ou o número do pedido e
            resolveremos diretamente. É mais rápido que um reembolso.
          </p>
        </Question>

        <Question q="Como peço um reembolso?">
          <p>
            Reembolsos são feitos pela Apple e pelo Google, não por nós. Não podemos emitir um
            em nome deles. Use o processo de reembolso da própria loja, a partir do seu
            histórico de compras.
          </p>
          <p>
            Se o problema é que algo não chegou, e não que você mudou de ideia, escreva para nós
            primeiro; normalmente resolvemos isso em um dia.
          </p>
        </Question>

        <Question q="Como funcionam os corações?">
          <p>
            Perder um cerco custa um coração, e os corações voltam sozinhos com o tempo, até o
            limite do seu frasco. Os três primeiros cercos de cada capítulo podem ser perdidos
            de graça enquanto você aprende, e jogar de novo um cerco que você já venceu é sempre
            grátis.
          </p>
          <p>
            Se acabarem, você pode esperar, assistir a um vídeo para ganhar dois ou gastar
            gemas. Comprar um frasco maior aumenta o limite para sempre.
          </p>
        </Question>

        <Question q="O botão de assistir vídeo nunca encontra um vídeo.">
          <p>
            Isso significa que não havia anúncio disponível naquele momento. A disponibilidade
            varia por país, horário e quantos você já viu hoje. O jogo continua tentando em
            segundo plano, então normalmente volta a funcionar sozinho.
          </p>
          <p>
            Você nunca precisa assistir a um anúncio para terminar o jogo. Todos são opcionais e
            nada fica bloqueado atrás deles.
          </p>
        </Question>

        <Question q="Como paro de aparecer no ranking?">
          <p>
            Abra a aba <strong>Perfil</strong> e toque em{" "}
            <strong>{label.hideFromBoards}</strong> na seção do ranking. Seu cartão é retirado e
            seu nome de guardião deixa de ficar visível para outros jogadores. Você mantém o
            nome dentro do seu próprio jogo.
          </p>
        </Question>

        <Question q="Como mudo minha escolha de publicidade?">
          <p>
            <strong>Configurações</strong> (o ícone de engrenagem na tela Início ou Perfil),
            depois <strong>{label.privacyChoices}</strong>. No iOS, a permissão de rastreamento,
            que é separada, fica em{" "}
            <strong>Ajustes do iOS › Privacidade e Segurança › Rastreamento</strong>.
          </p>
        </Question>

        <Question q="Como apago tudo?">
          <p>
            Veja{" "}
            <Link href={localePath("pt", "/delete-account")}>
              como excluir sua conta e seus dados
            </Link>
            . Lembre que apagar só o app não apaga o que está nos nossos servidores.
          </p>
        </Question>

        <Question q="Meu nome de guardião foi recusado.">
          <p>
            Os nomes precisam ser únicos, e filtramos os que se passam por alguém, podem ser
            entendidos como assédio ou contêm caracteres que estragam as entradas de outros
            jogadores no ranking.
          </p>
          <p>
            Um nome recusado não é tirado de você. Você o mantém dentro do seu próprio jogo e
            aparece no ranking com um nome gerado.
          </p>
        </Question>

        <Question q="O nome de outro jogador é ofensivo.">
          <p>
            Abra o reino dessa pessoa pelo ranking e toque em <strong>{label.report}</strong>.
            Analisamos todas as denúncias, e um nome que viola as regras é substituído por um
            nome gerado. Você não vai saber quem denunciou, e a pessoa não vai saber que foi
            você.
          </p>
        </Question>

        <Question q="O jogo funciona offline?">
          <p>
            Sim. Todos os cercos rodam no seu celular sem conexão. O ranking, visitar outros
            reinos, a loja, os vídeos com recompensa e entrar ou excluir sua conta precisam de
            conexão, e os bônus diários precisam que você fique online uma vez para
            desbloqueá-los.
          </p>
        </Question>
      </div>

      <h2 id="beat-bash">{bb}: perguntas frequentes</h2>

      <div className="not-prose">
        <Question q="Perdi meu progresso depois de reinstalar.">
          <p>
            Seu progresso é salvo na nuvem desde a sua primeira partida, em uma conta anônima
            daquele aparelho. Reinstalar começa uma nova. Para levar o progresso entre
            instalações ou celulares, abra <strong>Settings</strong> e entre com o Google ou a
            Apple. Entre com o mesmo serviço na nova instalação e seu progresso volta.
          </p>
          <p>Se não voltar, escreva para nós a partir do e-mail desse login.</p>
        </Question>

        <Question q="Entrei em uma conta e meu progresso mudou.">
          <p>
            Esse login já tinha progresso próprio. O jogo pergunta antes de substituir o
            progresso do seu aparelho e só muda se você confirmar. As compras feitas no
            aparelho são mantidas de qualquer forma. Para voltar, saia e entre com a outra
            conta.
          </p>
        </Question>

        <Question q="Meus toques parecem atrasados, ou as notas soam fora de sincronia.">
          <p>
            Fones e caixas de som Bluetooth acrescentam um atraso próprio, muitas vezes de um
            quinto de segundo, que o jogo não consegue ver. Experimente o alto-falante do
            celular ou fones com fio. Os modos de economia de bateria também podem fazer o
            celular engasgar; desligá-los durante uma partida ajuda.
          </p>
          <p>
            Se ainda parecer fora no alto-falante, mande para nós o modelo do seu celular: usamos
            essa informação para ajustar a sincronia.
          </p>
        </Question>

        <Question q="Uma fase não baixa.">
          <p>
            A maioria das fases é baixada na primeira vez que você as joga, então elas precisam
            de conexão uma vez. Se o botão mostrar <strong>Try again</strong>, o download foi
            interrompido: confira sua conexão e toque nele. Se o seu celular estiver com pouco
            espaço, libere um pouco; <strong>Settings</strong> › <strong>Clear</strong> ao lado
            de <strong>Downloaded levels</strong> remove as fases que você já baixou (elas
            voltam quando você jogá-las de novo).
          </p>
        </Question>

        <Question q="Por que minha pontuação não está no ranking?">
          <p>
            Cada partida é repetida pelo nosso servidor a partir dos toques antes de ser
            classificada, o que exige conexão. Uma partida jogada offline espera no seu celular
            e é enviada quando você volta a ficar online, por até 14 dias. Um ranking só mostra
            a sua melhor partida da semana ou de todos os tempos, então uma partida abaixo do
            seu recorde não muda nada.
          </p>
        </Question>

        <Question q="Como mudo meu apelido?">
          <p>
            Toque no botão de perfil no menu principal, digite um nome novo e toque em{" "}
            <strong>Save</strong>. Os nomes têm de 3 a 16 letras, dígitos, <code>_</code> ou{" "}
            <code>-</code>, precisam ser únicos e podem ser trocados uma vez por dia. Um nome
            ofensivo ou que se passe por outra pessoa é recusado.
          </p>
        </Question>

        <Question q="Como funcionam as gemas e as skins?">
          <p>
            As gemas vêm dos pacotes de gemas e do Starter Bundle na loja, e também de
            conquistas, missões semanais e da liga. Gaste-as em skins de cubo em{" "}
            <strong>Skins</strong>; uma skin que você tem é sua em todos os aparelhos em que
            você entra na conta, e funciona em todas as fases. As skins mudam só a aparência do
            seu cubo, nunca a sua pontuação.
          </p>
        </Question>

        <Question q="Por que vejo anúncios?">
          <p>
            Não há nenhum nas suas primeiras partidas, e nunca durante uma partida. Depois disso,
            um anúncio curto pode aparecer de vez em quando ao sair da tela de resultados; é
            assim que o jogo continua gratuito. A assinatura <strong>No Ads</strong> da loja, ou
            os 30 dias sem anúncios do Starter Bundle, desligam esses anúncios.
          </p>
        </Question>

        <Question q="Como cancelo a assinatura No Ads?">
          <p>
            Na sua loja, não no jogo: no Android, Google Play › Pagamentos e assinaturas ›
            Assinaturas; no iOS, Ajustes › seu nome › Assinaturas. Ela continua ativa até o fim
            do mês já pago. Excluir o app ou a sua conta não cancela a assinatura.
          </p>
        </Question>

        <Question q="Paguei por algo e não recebi.">
          <p>
            Abra o jogo de novo com internet: compras não concluídas e uma assinatura ativa são
            recuperadas ao iniciar. Se ainda não chegou, escreva para nós com o recibo ou o
            número do pedido da loja e resolvemos. Reembolsos são feitos pela Apple e pelo
            Google, conforme as regras deles.
          </p>
        </Question>

        <Question q="Como ligo ou desligo os lembretes?">
          <p>
            Toque no botão do sino em <strong>Settings</strong>. Os lembretes são agendados pelo
            próprio celular, no máximo uns dois por dia no começo e menos depois disso; as
            configurações de notificação do seu celular também podem desligá-los.
          </p>
        </Question>

        <Question q="Como mudo minha escolha de publicidade?">
          <p>
            <strong>Settings</strong> › <strong>Ad privacy choices</strong>. O botão aparece
            onde a lei exige, como na UE e no Reino Unido.
          </p>
        </Question>

        <Question q="Como excluo minha conta?">
          <p>
            <strong>Settings</strong> › <strong>Delete account</strong> (aparece depois que
            você entra em uma conta). Os detalhes estão em{" "}
            <Link href={localePath("pt", "/delete-account#beat-bash")}>
              excluir sua conta e seus dados
            </Link>
            .
          </p>
        </Question>

        <Question q="O jogo funciona offline?">
          <p>
            Sim, depois que a fase está no seu celular. As fases que vêm com o app funcionam
            sem conexão, assim como qualquer fase que você já baixou. Seu progresso e suas
            partidas são enviados quando você volta a ficar online. Fases novas, os rankings, a
            loja, os anúncios e o login precisam de conexão.
          </p>
        </Question>
      </div>

      <p className="mt-8">
        <a href={mailto(mail.support, bb)}>Escreva para nós sobre o {bb}</a>
      </p>

      <h2>Como relatar um problema de segurança</h2>
      <p>
        Se você encontrou um jeito de quebrar a economia, ler o progresso salvo de outro jogador,
        colocar no ranking uma pontuação que não foi jogada ou acessar de alguma outra forma algo que não deveria, conte para nós em{" "}
        <a href={mailto(mail.security)}>{site.email}</a> antes de contar para qualquer outra
        pessoa. Não tomaremos nenhuma medida contra você por relatar algo de boa-fé.
      </p>
    </>
  ),
};

export default doc;

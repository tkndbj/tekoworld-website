import Link from "next/link";
import { Summary } from "@/components/SiteChrome";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.pt.mail;
const label = gameTextFor("pt").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of privacy/en.tsx. Where the two differ, the English text applies. */
const doc: LegalDoc = {
  title: "Política de Privacidade",
  description: `Como a ${site.company}, o ${game} e o ${bb} tratam seus dados, em palavras simples.`,
  intro: `Aqui explicamos o que nossos jogos, ${game} e ${bb}, e este site coletam sobre você, por quê, e o que você pode fazer a respeito.`,
  Body: () => (
    <>
      <Summary>
        <p className="mb-2">
          Você pode jogar o {game} inteiro sem nos dar seu nome, seu e-mail ou qualquer outra
          informação sobre você. Uma conta anônima é criada para que seu progresso possa ser
          salvo e restaurado. Ela identifica um arquivo de jogo salvo, não uma pessoa.
        </p>
        <p className="mb-2">
          Só mostramos anúncios quando você escolhe assistir a um, e eles são fornecidos por
          terceiros que podem usar um identificador de publicidade. Na UE e no Reino Unido você
          é consultado antes, e pode mudar sua resposta a qualquer momento na tela de
          configurações.
        </p>
        <p>
          Não vendemos seus dados. Não temos interesse em saber quem você é, só em saber se o
          jogo funciona.
        </p>
        <p className="mt-2">
          O mesmo vale para o {bb}: você não precisa nos dar nome nem e-mail, só existe uma
          conta anônima para o seu progresso. O {bb} também mostra anúncios entre as partidas.
        </p>

      </Summary>

      <h2 id="who-we-are">Quem somos</h2>
      <p>
        O {game} é publicado por {site.entity}, operando como {site.company}, com endereço em{" "}
        {site.address}, o mesmo editor indicado na página da loja. Para os fins do Regulamento
        Geral sobre a Proteção de Dados da UE e do Reino Unido, somos o controlador das
        informações descritas aqui. Você pode falar conosco em{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        Esta política cobre o {game} e o {bb} no Android e no iOS, e este site. Os dois jogos
        são publicados por {site.entity}, com o nome {site.company}. São apps separados, com
        contas e progressos separados: nada é compartilhado entre eles. O que cada jogo coleta
        está na sua própria tabela, primeiro o {game} e depois o{" "}
        <a href="#beat-bash">{bb}</a>; todo o resto desta política vale para os dois.
      </p>

      <h2 id="what-we-collect">O que coletamos e por quê</h2>
      <p>
        Tentamos ser específicos em vez de parecer exaustivos. Se algo não está nesta tabela, o
        jogo não coleta.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>O quê</th>
              <th>Por quê</th>
              <th>Quando</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Um identificador de conta anônimo</strong>, gerado pelo Firebase
                Authentication
              </td>
              <td>
                Para que seu progresso seja salvo nos nossos servidores e restaurado num
                aparelho novo. É uma sequência aleatória. Não está ligado ao seu nome, e-mail ou
                número de telefone, a menos que você escolha vincular uma conta de login.
              </td>
              <td>Primeira abertura</td>
            </tr>
            <tr>
              <td>
                <strong>Seu progresso no jogo</strong>: quais cercos você terminou e com quantas
                estrelas, sua melhor onda na Vigília Infinita, suas moedas, gemas, corações e
                dicas, as torres, a mochila e os companheiros que você tem, o layout do seu reino
                e as terras em que ele está, sua sequência diária e suas configurações
              </td>
              <td>
                Para que o jogo continue de onde você parou e o mesmo progresso apareça nos seus
                outros aparelhos.
              </td>
              <td>Enquanto você joga</td>
            </tr>
            <tr>
              <td>
                <strong>Um cartão público do reino</strong>: o nome de guardião que você
                escolheu, o companheiro que você usa como avatar, seu nível de guardião, a
                pontuação e as estrelas do seu reino e a sua liga
              </td>
              <td>
                Para que outros jogadores vejam você no ranking e visitem seu reino. É a única
                informação que outros jogadores podem ver. Você pode desativá-lo a qualquer
                momento na aba Perfil, o que retira seu cartão.
              </td>
              <td>Enquanto o ranking estiver ativado</td>
            </tr>
            <tr>
              <td>
                <strong>O nome de guardião que você escolher</strong>, guardado como reserva para
                que dois jogadores não fiquem com o mesmo
              </td>
              <td>
                Para manter os nomes únicos. Você escolhe este nome; não use seu nome verdadeiro
                se preferir que ele não seja público.
              </td>
              <td>Se você definir um nome</td>
            </tr>
            <tr>
              <td>
                <strong>Um login vinculado</strong>: um identificador da Apple ou do Google, e o
                que esse provedor nos repassar, o que pode incluir seu e-mail
              </td>
              <td>
                Só se você escolher vincular uma conta para que seu progresso sobreviva à perda
                do aparelho. Nunca recebemos sua senha.
              </td>
              <td>Só se você vincular</td>
            </tr>
            <tr>
              <td>
                <strong>Registros de compra</strong>: o identificador da transação na loja e o
                que foi comprado
              </td>
              <td>
                Para confirmar uma compra com a Apple ou o Google e entregar o que você pagou,
                uma única vez. <strong>Nunca vemos os dados do seu cartão</strong>. O pagamento
                acontece dentro da loja, não dentro do jogo.
              </td>
              <td>Se você comprar algo</td>
            </tr>
            <tr>
              <td>
                <strong>Identificadores de publicidade e dados relacionados</strong>, tratados
                pelos nossos parceiros de publicidade
              </td>
              <td>
                Para mostrar os anúncios que você escolhe assistir e para pagar pelo jogo ser
                grátis. Veja <a href="#advertising">Publicidade</a> abaixo.
              </td>
              <td>Quando você assiste a um anúncio</td>
            </tr>
            <tr>
              <td>
                <strong>Análise de jogo</strong>: eventos como um cerco começado, vencido ou
                perdido, uma torre comprada, um baú aberto ou uma compra concluída, com um
                identificador do aparelho
              </td>
              <td>
                Para ver onde os jogadores travam e quais partes do jogo não estão funcionando.
                Feito pelo Google Analytics para Firebase. Veja{" "}
                <a href="#analytics">Análise e atribuição</a> abaixo.
              </td>
              <td>Enquanto você joga, com seu consentimento quando exigido</td>
            </tr>
            <tr>
              <td>
                <strong>Atribuição de instalação</strong>: qual anúncio ou link, se houver,
                levou você a instalar o jogo, e a confirmação das compras que você faz
              </td>
              <td>
                Para saber em qual publicidade nossa vale a pena investir. Feito pela AppsFlyer.
              </td>
              <td>Uma vez, depois que o consentimento é definido</td>
            </tr>
            <tr>
              <td>
                <strong>Uma denúncia que você fizer</strong> sobre o nome de guardião de outro
                jogador
              </td>
              <td>
                Para podermos analisar o nome e, se necessário, substituí-lo. A denúncia registra
                qual conta a fez, para que denúncias não possam ser forjadas.
              </td>
              <td>Só se você denunciar um nome</td>
            </tr>
            <tr>
              <td>
                <strong>Informações técnicas básicas</strong>: modelo do aparelho, versão do
                sistema operacional, idioma e diagnósticos de erro
              </td>
              <td>
                Para descobrir por que algo travou ou uma tela foi desenhada errado num aparelho
                que não temos.
              </td>
              <td>Quando necessário</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="beat-bash">O que o {bb} coleta, e por quê</h2>
      <p>
        O {bb} é feito do mesmo jeito. Os dados dele ficam em um projeto do Firebase próprio,
        separado do {game}, e armazenados na União Europeia. Se algo não está nesta tabela, o{" "}
        {bb} não coleta.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>O quê</th>
              <th>Por quê</th>
              <th>Quando</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Um identificador de conta anônima</strong>, gerado pelo Firebase
                Authentication
              </td>
              <td>
                Para salvar seu progresso desde a primeira partida e restaurá-lo em um
                aparelho novo. É uma sequência aleatória, ligada a você só se você conectar um
                login.
              </td>
              <td>Na primeira vez que o jogo fica online</td>
            </tr>
            <tr>
              <td>
                <strong>Seu progresso</strong>: sua melhor pontuação, nota, precisão, combo e
                acertos Flawless em cada fase, suas gemas (as compras e recompensas que as
                adicionaram, e as skins que você desbloqueou com elas), a skin que você usa, o
                tempo sem anúncios, onde continuar e suas configurações
              </td>
              <td>
                Para o jogo continuar de onde você parou e para juntar o progresso de vários
                aparelhos sem perder nada.
              </td>
              <td>Enquanto você joga</td>
            </tr>
            <tr>
              <td>
                <strong>Suas partidas</strong>: para cada partida de 16 toques ou mais, a fase,
                a pontuação que o jogo mostrou e os instantes exatos dos seus toques; da sua
                melhor partida em cada ranking, esses toques são guardados
              </td>
              <td>
                Nosso servidor repete cada partida a partir dos toques antes de classificá-la ou
                contá-la para uma conquista, para que os rankings só mostrem pontuações jogadas de
                verdade. Partidas jogadas offline esperam no seu celular até ele ficar online.
              </td>
              <td>Depois de cada partida, quando online</td>
            </tr>
            <tr>
              <td>
                <strong>Um perfil público de jogador</strong>: seu apelido (ou um nome gerado a
                partir do identificador da sua conta, se você não escolheu um), suas pontuações
                e posições nos rankings, a insígnia e o título que você exibe, as insígnias e os
                títulos que conquistou, seu melhor combo, número de acertos Flawless, ritmo
                máximo, número de partidas, melhor resultado na liga, semanas classificado e seu
                tempo de jogo arredondado para a hora
              </td>
              <td>
                Para que outros jogadores possam ver você nos rankings e abrir seu perfil a partir
                deles. Esta é a única informação que outros jogadores podem ver. Se preferir não
                aparecer nos rankings, escreva para nós e tiraremos você deles.
              </td>
              <td>Assim que você tiver uma partida num ranking</td>
            </tr>
            <tr>
              <td>
                <strong>O apelido que você escolher</strong>, guardado como reserva para que dois
                jogadores não fiquem com o mesmo
              </td>
              <td>
                Para manter os nomes únicos e filtrar nomes ofensivos ou que se passem por outra
                pessoa. Você escolhe esse nome; não use seu nome verdadeiro se preferir que ele
                não seja público.
              </td>
              <td>Se você definir um apelido</td>
            </tr>
            <tr>
              <td>
                <strong>Seu registro de conquistas</strong>: totais das suas partidas repetidas
                pelo servidor (como acertos Flawless, melhor combo e tempo de jogo), seus
                melhores resultados em cada fase, as missões da semana, sua divisão na liga, as
                insígnias e os títulos que você desbloqueou e quando, e impressões digitais
                curtas das suas últimas partidas
              </td>
              <td>
                Para que nosso servidor possa conceder insígnias, títulos, missões e recompensas
                da liga, e para que a mesma partida nunca seja contada duas vezes. Fica só no
                nosso servidor.
              </td>
              <td>Conforme suas partidas são contadas</td>
            </tr>
            <tr>
              <td>
                <strong>Um login conectado</strong>: um identificador do Google ou da Apple e o
                que esse serviço nos repassa, o que pode incluir seu nome e seu e-mail
              </td>
              <td>
                Só se você escolher entrar, para que seu progresso vá com você para outro
                aparelho. Nunca recebemos sua senha.
              </td>
              <td>Só se você entrar</td>
            </tr>
            <tr>
              <td>
                <strong>Registros de compra</strong>: o identificador do pedido na loja e o que
                foi comprado (um pacote de gemas, o Starter Bundle ou a assinatura No Ads)
              </td>
              <td>
                Para entregar o que você pagou, uma única vez, em todos os aparelhos em que você
                joga, e saber se uma assinatura está ativa. <strong>Nunca vemos os dados do seu cartão</strong>.
              </td>
              <td>Se você comprar algo</td>
            </tr>
            <tr>
              <td>
                <strong>Identificadores de publicidade e dados relacionados</strong>, tratados
                pelo Google AdMob
              </td>
              <td>
                Para mostrar anúncios entre as partidas. Veja{" "}
                <a href="#advertising">Publicidade</a> abaixo.
              </td>
              <td>Quando um anúncio é solicitado</td>
            </tr>
            <tr>
              <td>
                <strong>Estatísticas de jogo</strong>: eventos como uma fase iniciada e
                terminada (com a pontuação, a nota, a precisão e o tempo gasto), uma fase
                baixada, um anúncio mostrado, uma skin usada, uma conquista desbloqueada ou um
                lembrete aberto, com um identificador do aparelho e o identificador da sua conta
              </td>
              <td>
                Para ver quais fases estão difíceis demais e o que não funciona. Tratadas pelo
                Google Analytics for Firebase, com os recursos de publicidade desligados. Veja{" "}
                <a href="#analytics">Análise</a> abaixo.
              </td>
              <td>Enquanto você joga, sujeito ao seu consentimento onde for exigido</td>
            </tr>
            <tr>
              <td>
                <strong>Relatórios de falha</strong>: modelo do aparelho, versão do sistema, o
                estado do app no momento da falha e o identificador da sua conta
              </td>
              <td>Para encontrar e corrigir falhas. Tratados pelo Firebase Crashlytics.</td>
              <td>Se o jogo travar</td>
            </tr>
            <tr>
              <td>
                <strong>Uma verificação de integridade do app</strong>: um token do Google Play
                Integrity (Android) ou do Apple DeviceCheck (iOS) que confirma que um pedido vem
                do app original num aparelho real
              </td>
              <td>
                Para manter scripts e apps modificados fora dos rankings. Tratada pelo Firebase
                App Check; não nos diz nada sobre você.
              </td>
              <td>Quando o jogo se comunica com nosso servidor</td>
            </tr>
            <tr>
              <td>
                <strong>Um identificador de instalação do Firebase</strong>, usado para buscar
                as configurações do jogo
              </td>
              <td>
                Para podermos ajustar coisas como a frequência dos anúncios sem lançar uma nova
                versão do app. Tratado pelo Firebase Remote Config.
              </td>
              <td>De tempos em tempos, quando online</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Algumas coisas o {bb} guarda só no seu celular e nunca nos envia: como os anúncios
        foram espaçados para você, suas configurações de lembretes, se o jogo já pediu uma
        avaliação na loja e suas escolhas de consentimento (guardadas pelo formulário de
        consentimento do Google). Os lembretes são agendados pelo próprio celular: não há
        servidor de push nem token de notificação. O {bb} não usa atribuição de instalação,
        não pede permissão ao iOS para rastrear você e não coleta nada do que está listado
        abaixo em &ldquo;o que deliberadamente não coletamos&rdquo;.
      </p>

      <h3>O que deliberadamente não coletamos</h3>
      <ul>
        <li>
          Seu nome, a menos que você o digite como nome de guardião no {game} ou como apelido no{" "}
          {bb}, ou que um serviço de login o repasse para nós.
        </li>
        <li>Seu e-mail, a menos que você nos escreva ou vincule uma conta de login.</li>
        <li>Seus contatos, fotos, microfone, câmera ou localização precisa.</li>
        <li>Os dados do seu cartão de pagamento. Eles nunca chegam até nós.</li>
        <li>Mensagens. Não há chat nem forma de os jogadores entrarem em contato.</li>
      </ul>

      <h2 id="legal-bases">Nossas bases legais (Reino Unido e UE)</h2>
      <ul>
        <li>
          <strong>Execução de contrato</strong>: salvar e restaurar seu progresso e entregar
          uma compra. Sem isso o jogo não funciona.
        </li>
        <li>
          <strong>Consentimento</strong>: publicidade personalizada, análise de jogo e
          atribuição de instalação quando a lei exige consentimento, e aparecer no ranking
          público. Tudo isso é opcional e pode ser retirado.
        </li>
        <li>
          <strong>Interesse legítimo</strong>: manter os jogos funcionando, diagnosticar
          travamentos, medir quais fases estão difíceis demais, mostrar os rankings e os perfis
          de jogador do {bb}, analisar e filtrar nomes, verificar partidas antes de
          classificá-las e prevenir fraudes e abusos da economia do jogo.
        </li>
        <li>
          <strong>Obrigação legal</strong>: manter registros de compras para fins fiscais e
          contábeis.
        </li>
      </ul>

      <h2 id="advertising">Publicidade</h2>
      <p>
        O jogo é grátis, e os anúncios são o que paga por ele. Os anúncios são opcionais no
        sentido que importa: não há anúncios entre as fases nem banners. Cada anúncio do{" "}
        {game} é um que você escolhe assistir em troca de corações, moedas ou uma dica, e cada
        tipo tem um limite diário.
      </p>
      <p>
        Os anúncios são entregues pelo <strong>Unity LevelPlay</strong> (ironSource) como
        plataforma de mediação, e pelas redes de publicidade com que ele trabalha, que hoje
        incluem <strong>Unity Ads</strong> e <strong>Google AdMob</strong>. Esses parceiros são
        controladores independentes dos dados que coletam e têm suas próprias políticas:
      </p>
      <ul>
        <li>
          <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" rel="noopener noreferrer" target="_blank">
            Unity: política de privacidade para jogadores e usuários de apps
          </a>
        </li>
        <li>
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
            Google: como o Google usa informações de sites ou apps que usam nossos serviços
          </a>
        </li>
      </ul>

      <h3>No {bb}</h3>
      <p>
        Não há anúncios nas suas primeiras seis partidas, nunca durante uma partida e nenhum
        banner. Depois disso, um anúncio em tela cheia pode aparecer quando você sai da tela de
        resultados de uma partida que durou pelo menos 40 segundos: nunca mais de um a cada 90
        segundos, geralmente um a cada duas ou três partidas, e menos depois de uma sequência
        de partidas ruins ou depois que você compra algo. A assinatura No Ads, e os dias sem
        anúncios do Starter Bundle, desligam os anúncios. A frequência dos anúncios é ajustada
        remotamente e guardada no seu celular; ela não é enviada para nós.
      </p>
      <p>
        Os anúncios do {bb} vêm só do <strong>Google AdMob</strong>, controlador independente
        dos dados que coleta (veja a política do Google acima). No Android, o AdMob pode usar o
        ID de publicidade do aparelho, que você pode redefinir ou excluir nas configurações do
        Android. O {bb} não pede permissão de rastreamento ao iOS, então no iOS o identificador
        de publicidade não fica disponível para ele.
      </p>
      <p>
        No Espaço Econômico Europeu e no Reino Unido, o {bb} também pergunta antes, por meio de
        um formulário de consentimento certificado pelo Google. Você pode mudar sua resposta a
        qualquer momento em <strong>Settings</strong> (Configurações) ›{" "}
        <strong>Ad privacy choices</strong>; o botão aparece onde a lei exige. No {bb}, o mesmo
        formulário também cobre a análise (veja abaixo).
      </p>

      <h3>Sua escolha, e como mudá-la</h3>
      <p>
        Se você está no Espaço Econômico Europeu ou no Reino Unido, é consultado antes de
        qualquer publicidade personalizada, por meio de um formulário de consentimento
        certificado pelo Google. Se recusar, você continua vendo anúncios e recebendo as
        recompensas por assisti-los. Eles só não serão baseados num perfil seu.
      </p>
      <p>
        Você pode mudar sua resposta a qualquer momento: abra <strong>Configurações</strong> (o
        ícone de engrenagem na tela Início ou Perfil) e escolha{" "}
        <strong>{label.privacyChoices}</strong>.
      </p>
      <p>
        No iOS, você é consultado separadamente sobre se o app pode usar o identificador de
        publicidade do aparelho. Essa resposta pertence ao sistema operacional e pode ser mudada
        em <strong>Ajustes do iOS › Privacidade e Segurança › Rastreamento</strong>.
      </p>

      <h2 id="analytics">Análise e atribuição</h2>
      <p>
        Usamos o <strong>Google Analytics para Firebase</strong> para registrar eventos de jogo,
        como um cerco começado ou um baú aberto, para vermos onde os jogadores têm dificuldade e
        o que não está funcionando. Quando o consentimento é exigido, esses eventos só são
        registrados depois que você o der.
      </p>
      <p>
        Usamos a <strong>AppsFlyer</strong> para saber qual anúncio ou link, se houver, levou a
        uma instalação, e para confirmar compras. A AppsFlyer só é iniciada depois que sua
        escolha de consentimento é conhecida, e se você não concordou com a personalização ela
        funciona em modo anonimizado. A política dela está em{" "}
        <a href="https://www.appsflyer.com/legal/services-privacy-policy/" rel="noopener noreferrer" target="_blank">
          appsflyer.com
        </a>
        .
      </p>

      <p>
        No {bb}, os eventos registrados são, por exemplo, uma fase terminada, e a análise fica
        desligada até o jogo conhecer a sua escolha: na UE e no Reino Unido ela só começa se
        você concordar, no formulário de consentimento do Google, que informações sejam
        guardadas no seu aparelho e usadas para medir conteúdo e para estatísticas; se não
        concordar, nada é enviado. A análise no {bb} nunca usa armazenamento nem personalização
        de publicidade: esses sinais ficam desligados no jogo, e os eventos servem só para
        medir. O {bb} também usa o <strong>Firebase Crashlytics</strong> para receber um
        relatório quando o jogo trava, para que possamos corrigir; os relatórios de falha não
        são usados para mais nada. O AppsFlyer é usado só no {game}.
      </p>

      <h2 id="sharing">Com quem seus dados são compartilhados</h2>
      <p>Usamos poucos fornecedores, cada um para uma tarefa:</p>
      <ul>
        <li>
          <strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud Functions,
          Analytics, Crashlytics, App Check, Remote Config): as contas anônimas, o progresso
          salvo, os rankings dos dois jogos, as verificações de partidas e as conquistas do{" "}
          {bb}, e os relatórios de falha. O progresso salvo fica na União Europeia, em um projeto
          separado para cada jogo.
        </li>
        <li>
          <strong>Apple e Google</strong>: distribuição do app, login se você escolher,
          pagamentos e verificação de compras.
        </li>
        <li>
          <strong>Unity LevelPlay e suas redes de publicidade</strong>: publicidade, como
          descrito acima.
        </li>
        <li>
          <strong>AppsFlyer</strong>: atribuição de instalação, como descrito acima.
        </li>
        <li>
          <strong>Google AdMob</strong>: publicidade no {bb}, como descrito acima.
        </li>
        <li>
          <strong>Upstash</strong>: guarda o índice de classificação dos rankings do {bb} (o
          identificador da sua conta, pontuações, apelido e a insígnia e o título que você
          exibe) em servidores em Frankfurt, na Alemanha. As partidas em si ficam no Firebase.
        </li>
        <li>
          <strong>Cloudflare</strong>: entrega as fases e as skins de cubo que você baixa no{" "}
          {bb}. Como qualquer servidor, vê o seu endereço IP para lhe enviar os arquivos; não
          recebe a sua conta nem o seu progresso salvo.
        </li>
      </ul>
      <p>
        Não vendemos informações pessoais nem as compartilhamos para publicidade comportamental
        entre contextos além do que os parceiros de publicidade acima fazem com o seu
        consentimento.
      </p>

      <h2 id="transfers">Transferências internacionais</h2>
      <p>
        Os dados de jogo salvos ficam na União Europeia. Alguns dos nossos fornecedores têm sede
        nos Estados Unidos e podem tratar dados lá, com base nas cláusulas contratuais padrão da
        Comissão Europeia, no Quadro de Privacidade de Dados UE-EUA ou em garantia equivalente.
      </p>

      <h2 id="retention">Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Progresso salvo</strong>: enquanto a conta estiver em uso, e por até 24 meses
          depois que ela ficar inativa, após o que pode ser excluído.
        </li>
        <li>
          <strong>Seu cartão público do reino</strong>: até você escondê-lo ou excluir seus
          dados, o que acontecer primeiro. O ranking é refeito toda noite, então um cartão
          escondido sai dele em até um dia.
        </li>
        <li>
          <strong>Registros de compra</strong>: pelo tempo que a legislação fiscal e contábil
          exigir, geralmente sete anos, e pelo tempo necessário para impedir que um recibo seja
          resgatado duas vezes. Eles sobrevivem à exclusão dos seus dados de jogo, porque não
          temos permissão para destruí-los.
        </li>
        <li>
          <strong>Denúncias que você fizer</strong> sobre nomes de outros jogadores: enquanto a
          conta denunciada existir, para que se possa demonstrar que a análise aconteceu.
        </li>
        <li>
          <strong>Rankings, perfil e conquistas do {bb}</strong>: sua melhor partida em cada
          ranking, seu apelido e seu registro de conquistas são guardados enquanto sua conta
          existir. Os rankings semanais são guardados por quatro semanas depois do fim da
          semana.
        </li>
        <li>
          <strong>Relatórios de falha</strong> ({bb}): 90 dias.
        </li>
      </ul>

      <h2 id="rights">Seus direitos</h2>
      <p>
        Se o RGPD da UE ou do Reino Unido se aplica a você, você tem direito de pedir uma cópia
        dos seus dados, de corrigi-los, de excluí-los, de restringir ou se opor ao modo como os
        usamos e de retirar um consentimento dado. Direitos parecidos existem na Lei de
        Privacidade do Consumidor da Califórnia e em outras leis.
      </p>
      <p>
        Os caminhos mais rápidos estão no próprio jogo: a opção de sair do ranking fica na aba
        Perfil, a escolha de publicidade nas Configurações e a exclusão da conta na aba Perfil.
        Para qualquer outra coisa, ou para excluir tudo, veja{" "}
        <Link href={localePath("pt", "/delete-account")}>como excluir seus dados</Link> ou
        escreva para <a href={mailto(mail.privacy)}>{site.email}</a>. Respondemos em até 30
        dias.
      </p>
      <p>
        Como as contas são anônimas por padrão, podemos precisar que você prove qual conta é a
        sua antes de atender um pedido, geralmente enviando o pedido a partir do e-mail de um
        login vinculado ou informando o identificador de conta mostrado no jogo.
      </p>
      <p>
        Se você acha que tratamos mal seus dados, pode reclamar à autoridade de proteção de
        dados do seu país.
      </p>

      <p>
        No {bb}, a escolha de publicidade (<strong>Ad privacy choices</strong>) e{" "}
        <strong>Delete account</strong> (excluir conta) ficam ambos em{" "}
        <strong>Settings</strong>, e o apelido é trocado pela botão de perfil no menu principal.
      </p>

      <h2 id="children">Crianças</h2>
      <p>
        O {game} é um jogo para o público em geral. Não é direcionado a menores de 13 anos e
        não está registrado como app direcionado a crianças junto aos nossos parceiros de
        publicidade. Não coletamos intencionalmente informações pessoais de menores de 13 anos.
        Se você acredita que uma criança nos deu informações, escreva para{" "}
        <a href={mailto(mail.child)}>{site.email}</a> e vamos excluí-las.
      </p>

      <p>
        O mesmo vale para o {bb}: um jogo para todos, não direcionado a menores de 13 anos e
        não registrado como app infantil junto aos nossos parceiros de publicidade.
      </p>

      <h2 id="youtube">Nossa ferramenta de publicação no YouTube</h2>
      <p>Além dos jogos, usamos uma ferramenta interna, o BB Studio, para publicar vídeos curtos feitos por nós em um canal do YouTube que é nosso e para ver como esses vídeos se saem. O BB Studio usa os serviços da API do YouTube. Só a nossa equipe a usa, ela só entra no nosso próprio canal e não é oferecida a mais ninguém.</p>
      <p>Por meio da YouTube Data API e da YouTube Analytics API, ela acessa apenas os vídeos desse canal e suas estatísticas (visualizações, tempo de exibição, curtidas, número de comentários e compartilhamentos, inscritos ganhos). Usamos esses números apenas para decidir quais vídeos fazer a seguir. Eles ficam no nosso próprio computador, e os atualizamos ou apagamos em até 30 dias.</p>
      <p>Ela não acessa, coleta nem guarda informações de nenhum outro usuário ou canal do YouTube e não compartilha dados do YouTube com ninguém.</p>
      <p>O uso do YouTube por meio desta ferramenta está sujeito aos Termos de Serviço do YouTube (<a href="https://www.youtube.com/t/terms">https://www.youtube.com/t/terms</a>) e à Política de Privacidade do Google (<a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a>). O dono do canal pode revogar o acesso da ferramenta a qualquer momento nas configurações de segurança do Google: <a href="https://security.google.com/settings/security/permissions">https://security.google.com/settings/security/permissions</a>.</p>

      <h2 id="tiktok">Nossa ferramenta de publicação no TikTok</h2>
      <p>O BB Studio, a mesma ferramenta interna, também publica nossos vídeos curtos em uma conta do TikTok que é nossa, por meio do Login Kit, da Content Posting API e da Display API do TikTok. Só a nossa equipe a usa, e ela só entra na nossa própria conta.</p>
      <p>Ela acessa o perfil básico dessa conta (para confirmar que é nossa), publica vídeos feitos por nós e lê as estatísticas públicas desses vídeos (visualizações, curtidas, comentários, compartilhamentos). Usamos esses números apenas para decidir quais vídeos fazer a seguir. Eles ficam no nosso próprio computador, e os atualizamos ou apagamos em até 30 dias.</p>
      <p>Ela não acessa informações de nenhum outro usuário do TikTok e não compartilha dados do TikTok com ninguém.</p>
      <p>O uso do TikTok por meio desta ferramenta está sujeito aos Termos de Serviço (<a href="https://www.tiktok.com/legal/terms-of-service">https://www.tiktok.com/legal/terms-of-service</a>) e à Política de Privacidade (<a href="https://www.tiktok.com/legal/privacy-policy">https://www.tiktok.com/legal/privacy-policy</a>) do TikTok. O dono da conta pode remover o acesso da ferramenta a qualquer momento no app do TikTok: Configurações e privacidade › Segurança e permissões › Apps e serviços.</p>

      <h2 id="this-website">Este site</h2>
      <p>
        Este site é estático. Ele não define cookies, não usa análise e não rastreia você. A
        única coisa que ele sabe sobre você é o que seu navegador informa ao nosso provedor de
        hospedagem para enviar a página. Se você escolher um idioma, ou fechar a sugestão de um,
        seu navegador se lembra disso enquanto a aba estiver aberta; fica no seu aparelho e
        nunca é enviado para nós.
      </p>

      <h2 id="changes">Alterações</h2>
      <p>
        Se mudarmos esta política, atualizaremos a data no topo, e em mudanças importantes
        avisaremos no jogo antes que entrem em vigor.
      </p>
      <p>
        Esta política também é publicada em outros idiomas. São traduções deste texto em inglês,
        e se alguma for diferente dele, vale o texto em inglês.
      </p>

      <h2 id="contact">Contato</h2>
      <p>
        {site.entity}, operando como {site.company}
        <br />
        {site.address}
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </>
  ),
};

export default doc;

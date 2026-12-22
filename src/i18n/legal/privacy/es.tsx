import Link from "next/link";
import { Summary } from "@/components/SiteChrome";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.es.mail;
const label = gameTextFor("es").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of privacy/en.tsx. Where the two differ, the English text applies. */
const doc: LegalDoc = {
  title: "Política de privacidad",
  description: `Cómo tratan tus datos ${site.company}, ${game} y ${bb}, en palabras sencillas.`,
  intro: `Aquí se explica qué recogen sobre ti nuestros juegos, ${game} y ${bb}, y esta web, por qué, y qué puedes hacer al respecto.`,
  Body: () => (
    <>
      <Summary>
        <p className="mb-2">
          Puedes jugar a todo {game} sin darnos tu nombre, tu correo electrónico ni ningún
          otro dato sobre ti. Se crea una cuenta anónima para que tu progreso se pueda guardar y
          recuperar. Identifica una partida guardada, no a una persona.
        </p>
        <p className="mb-2">
          Solo mostramos anuncios cuando eliges ver uno, y los proporcionan terceros que pueden
          usar un identificador publicitario. En la UE y el Reino Unido se te pregunta antes, y
          puedes cambiar tu respuesta cuando quieras desde la pantalla de ajustes.
        </p>
        <p>
          No vendemos tus datos. No nos interesa quién eres, solo si el juego funciona.
        </p>
        <p className="mt-2">
          Lo mismo vale para {bb}: ni nombre ni correo, solo una cuenta anónima para tu
          progreso. {bb} además muestra anuncios entre partidas.
        </p>

      </Summary>

      <h2 id="who-we-are">Quiénes somos</h2>
      <p>
        {game} lo publica {site.entity}, que opera como {site.company}, con domicilio en{" "}
        {site.address}, el mismo editor que figura en la ficha de la tienda. A efectos del
        Reglamento General de Protección de Datos de la UE y del Reino Unido, somos el
        responsable del tratamiento de la información descrita aquí. Puedes escribirnos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        Esta política cubre {game} y {bb} en Android e iOS, y esta web. Los dos juegos los
        publica {site.entity}, con el nombre {site.company}. Son apps independientes, con
        cuentas y partidas guardadas independientes: entre ellas no se comparte nada. Lo que
        recoge cada juego está en su propia tabla, primero {game} y después{" "}
        <a href="#beat-bash">{bb}</a>; todo lo demás de esta política se aplica a los
        dos.
      </p>

      <h2 id="what-we-collect">Qué recogemos y por qué</h2>
      <p>
        Hemos intentado que esto sea concreto en lugar de sonar exhaustivo. Si algo no está en
        esta tabla, el juego no lo recoge.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Qué</th>
              <th>Por qué</th>
              <th>Cuándo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Un identificador de cuenta anónimo</strong>, generado por Firebase
                Authentication
              </td>
              <td>
                Para que tu progreso se guarde en nuestros servidores y se recupere en un
                dispositivo nuevo. Es una cadena aleatoria. No está vinculado a tu nombre, correo
                ni número de teléfono salvo que decidas vincular una cuenta de inicio de sesión.
              </td>
              <td>Primer inicio</td>
            </tr>
            <tr>
              <td>
                <strong>Tu progreso en el juego</strong>: qué asedios has terminado y con cuántas
                estrellas, tu mejor oleada en la Guardia Infinita, tus monedas, gemas, corazones y
                pistas, las torres, la mochila y los compañeros que tienes, la distribución de tu
                reino y las tierras sobre las que se levanta, tu racha diaria y tus ajustes
              </td>
              <td>
                Para que el juego continúe donde lo dejaste y el mismo progreso aparezca en tus
                otros dispositivos.
              </td>
              <td>Mientras juegas</td>
            </tr>
            <tr>
              <td>
                <strong>Una tarjeta pública del reino</strong>: el nombre de guardián que
                elegiste, el compañero que usas como avatar, tu nivel de guardián, la puntuación
                y las estrellas de tu reino, y tu liga
              </td>
              <td>
                Para que otros jugadores te vean en la clasificación y visiten tu reino. Es la
                única información que pueden ver otros jugadores. Puedes desactivarla en
                cualquier momento desde la pestaña Perfil, lo que retira tu tarjeta.
              </td>
              <td>Mientras la clasificación esté activada</td>
            </tr>
            <tr>
              <td>
                <strong>El nombre de guardián que elijas</strong>, guardado como reserva para que
                dos jugadores no puedan quedarse con el mismo
              </td>
              <td>
                Para que los nombres sean únicos. Este nombre lo eliges tú; no uses tu nombre
                real si prefieres que no sea público.
              </td>
              <td>Si eliges un nombre</td>
            </tr>
            <tr>
              <td>
                <strong>Un inicio de sesión vinculado</strong>: un identificador de Apple o
                Google, y lo que ese proveedor nos envíe, que puede incluir tu correo electrónico
              </td>
              <td>
                Solo si decides vincular una cuenta para que tu progreso sobreviva a la pérdida
                de tu dispositivo. Nunca recibimos tu contraseña.
              </td>
              <td>Solo si la vinculas</td>
            </tr>
            <tr>
              <td>
                <strong>Registros de compra</strong>: el identificador de la transacción en la
                tienda y lo que se compró
              </td>
              <td>
                Para confirmar una compra con Apple o Google y darte lo que pagaste, una sola
                vez. <strong>Nunca vemos los datos de tu tarjeta</strong>. El pago se hace dentro
                de la tienda, no dentro del juego.
              </td>
              <td>Si compras algo</td>
            </tr>
            <tr>
              <td>
                <strong>Identificadores publicitarios y datos relacionados</strong>, gestionados
                por nuestros socios publicitarios
              </td>
              <td>
                Para mostrar los anuncios que eliges ver y para pagar que el juego sea gratis.
                Consulta <a href="#advertising">Publicidad</a> más abajo.
              </td>
              <td>Cuando ves un anuncio</td>
            </tr>
            <tr>
              <td>
                <strong>Analítica de juego</strong>: eventos como empezar, ganar o perder un
                asedio, comprar una torre, abrir un cofre o completar una compra, con un
                identificador del dispositivo
              </td>
              <td>
                Para ver dónde se atascan los jugadores y qué partes del juego no funcionan. Lo
                gestiona Google Analytics para Firebase. Consulta{" "}
                <a href="#analytics">Analítica y atribución</a> más abajo.
              </td>
              <td>Mientras juegas, con tu consentimiento cuando se requiera</td>
            </tr>
            <tr>
              <td>
                <strong>Atribución de la instalación</strong>: qué anuncio o enlace, si lo hubo,
                te llevó a instalar el juego, y la confirmación de las compras que haces
              </td>
              <td>
                Para saber qué publicidad nuestra merece la pena pagar. Lo gestiona AppsFlyer.
              </td>
              <td>Una vez, cuando se ha resuelto el consentimiento</td>
            </tr>
            <tr>
              <td>
                <strong>Una denuncia que presentes</strong> sobre el nombre de guardián de otro
                jugador
              </td>
              <td>
                Para poder revisar el nombre y, si hace falta, sustituirlo. La denuncia registra
                qué cuenta la presentó, para que no se puedan falsificar.
              </td>
              <td>Solo si denuncias un nombre</td>
            </tr>
            <tr>
              <td>
                <strong>Información técnica básica</strong>: modelo del dispositivo, versión del
                sistema operativo, idioma y diagnósticos de errores
              </td>
              <td>
                Para averiguar por qué algo se ha cerrado o una pantalla se ha dibujado mal en un
                dispositivo que no tenemos.
              </td>
              <td>Cuando hace falta</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="beat-bash">Qué recoge {bb}, y por qué</h2>
      <p>
        {bb} está hecho igual. Sus datos se guardan en su propio proyecto de Firebase,
        separado del de {game}, y se almacenan en la Unión Europea. Si algo no está en esta
        tabla, {bb} no lo recoge.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Qué</th>
              <th>Por qué</th>
              <th>Cuándo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Un identificador de cuenta anónima</strong>, generado por Firebase
                Authentication
              </td>
              <td>
                Para guardar tu progreso desde la primera partida y recuperarlo en un dispositivo
                nuevo. Es una cadena aleatoria, vinculada a ti solo si conectas un inicio de
                sesión.
              </td>
              <td>La primera vez que el juego se conecta</td>
            </tr>
            <tr>
              <td>
                <strong>Tu progreso</strong>: tu mejor puntuación, nota, precisión, combo y
                golpes Flawless en cada nivel, tus gemas (las compras y recompensas que las
                sumaron, y los aspectos que desbloqueaste con ellas), el aspecto que llevas, el
                tiempo sin anuncios, dónde continuar y tus ajustes
              </td>
              <td>
                Para que el juego siga donde lo dejaste y para unir el progreso de varios
                dispositivos sin perder nada.
              </td>
              <td>Mientras juegas</td>
            </tr>
            <tr>
              <td>
                <strong>Tus partidas</strong>: de cada partida de 16 toques o más, el nivel, la
                puntuación que mostró el juego y el momento exacto de cada toque; de tu mejor
                partida en cada clasificación se conservan esos toques
              </td>
              <td>
                Nuestro servidor repite cada partida a partir de sus toques antes de
                clasificarla o de contarla para un logro, así que las clasificaciones solo
                muestran puntuaciones que se jugaron de verdad. Las partidas jugadas sin
                conexión esperan en tu móvil hasta que vuelve a tenerla.
              </td>
              <td>Después de cada partida, con conexión</td>
            </tr>
            <tr>
              <td>
                <strong>Un perfil público de jugador</strong>: tu apodo (o un nombre generado a
                partir del identificador de tu cuenta si no has elegido uno), tus puntuaciones y
                puestos en las clasificaciones, la insignia y el título que llevas, las
                insignias y títulos que has conseguido, tu mejor combo, el número de golpes
                Flawless, tu tempo máximo, el número de partidas, tu mejor resultado en la liga,
                las semanas clasificado y tu tiempo de juego redondeado a la hora
              </td>
              <td>
                Para que otros jugadores puedan verte en las clasificaciones y abrir tu perfil
                desde ellas. Es lo único que otros jugadores pueden ver. Si prefieres no
                aparecer en las clasificaciones, escríbenos y te quitaremos de ellas.
              </td>
              <td>En cuanto tienes una partida en una clasificación</td>
            </tr>
            <tr>
              <td>
                <strong>El apodo que elijas</strong>, guardado como reserva para que dos
                jugadores no puedan tener el mismo
              </td>
              <td>
                Para que los nombres sean únicos y para filtrar los que sean ofensivos o
                suplanten a alguien. El nombre lo eliges tú; no uses tu nombre real si
                prefieres que no sea público.
              </td>
              <td>Si eliges un apodo</td>
            </tr>
            <tr>
              <td>
                <strong>Tu registro de logros</strong>: totales de tus partidas repetidas por el
                servidor (como golpes Flawless, mejor combo y tiempo de juego), tus mejores
                resultados en cada nivel, las misiones de esta semana, tu división en la liga,
                las insignias y títulos que has desbloqueado y cuándo, y huellas breves de tus
                últimas partidas
              </td>
              <td>
                Para que nuestro servidor pueda otorgar insignias, títulos, misiones y
                recompensas de liga, y para que la misma partida nunca cuente dos veces. Se
                guarda solo en nuestro servidor.
              </td>
              <td>A medida que se cuentan tus partidas</td>
            </tr>
            <tr>
              <td>
                <strong>Un inicio de sesión conectado</strong>: un identificador de Google o de
                Apple y lo que ese proveedor nos pase, que puede incluir tu nombre y tu correo
              </td>
              <td>
                Solo si decides iniciar sesión, para que tu progreso te acompañe a otro
                dispositivo. Nunca recibimos tu contraseña.
              </td>
              <td>Solo si inicias sesión</td>
            </tr>
            <tr>
              <td>
                <strong>Registros de compra</strong>: el identificador del pedido en la tienda y
                lo que se compró (un paquete de gemas, el Starter Bundle o la suscripción No
                Ads)
              </td>
              <td>
                Para darte una sola vez lo que pagaste, en todos los dispositivos en los que
                juegues, y saber si una suscripción está activa.{" "}
                <strong>Nunca vemos los datos de tu tarjeta</strong>.
              </td>
              <td>Si compras algo</td>
            </tr>
            <tr>
              <td>
                <strong>Identificadores publicitarios y datos relacionados</strong>, tratados
                por Google AdMob
              </td>
              <td>
                Para mostrar anuncios entre partidas. Consulta{" "}
                <a href="#advertising">Publicidad</a> más abajo.
              </td>
              <td>Cuando se pide un anuncio</td>
            </tr>
            <tr>
              <td>
                <strong>Estadísticas de juego</strong>: eventos como empezar y terminar un nivel
                (con la puntuación, la nota, la precisión y el tiempo), descargar un nivel,
                mostrar un anuncio, ponerse un aspecto, desbloquear un logro o abrir un
                recordatorio, con un identificador del dispositivo y el de tu cuenta
              </td>
              <td>
                Para ver qué niveles son demasiado difíciles y qué no funciona. Lo trata Google
                Analytics for Firebase, con sus funciones publicitarias desactivadas. Consulta{" "}
                <a href="#analytics">Analítica</a> más abajo.
              </td>
              <td>Mientras juegas, con tu consentimiento cuando se requiere</td>
            </tr>
            <tr>
              <td>
                <strong>Informes de fallos</strong>: modelo del dispositivo, versión del
                sistema, el estado de la app al fallar y el identificador de tu cuenta
              </td>
              <td>Para encontrar y corregir fallos. Los trata Firebase Crashlytics.</td>
              <td>Si el juego se cierra por un fallo</td>
            </tr>
            <tr>
              <td>
                <strong>Una comprobación de integridad de la app</strong>: un token de Google
                Play Integrity (Android) o de Apple DeviceCheck (iOS) que confirma que una
                petición viene de la app auténtica en un dispositivo real
              </td>
              <td>
                Para mantener los scripts y las apps modificadas fuera de las clasificaciones.
                Lo trata Firebase App Check; no nos dice nada sobre ti.
              </td>
              <td>Cuando el juego se comunica con nuestro servidor</td>
            </tr>
            <tr>
              <td>
                <strong>Un identificador de instalación de Firebase</strong>, que sirve para
                descargar los ajustes del juego
              </td>
              <td>
                Para poder ajustar cosas como la frecuencia de los anuncios sin publicar una
                nueva versión de la app. Lo trata Firebase Remote Config.
              </td>
              <td>De vez en cuando, con conexión</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Algunas cosas {bb} las guarda solo en tu móvil y nunca nos las envía: cómo se han
        repartido los anuncios en tu caso, tus ajustes de recordatorios, si el juego ya te ha
        pedido una valoración en la tienda y tus elecciones de consentimiento (que guarda el
        formulario de consentimiento de Google). Los recordatorios los programa tu propio
        móvil: no hay servidor de notificaciones push ni token de notificaciones. {bb} no usa
        atribución de instalaciones, no pide permiso a iOS para rastrearte y no
        recoge nada de lo que aparece más abajo en &laquo;lo que no recogemos a
        propósito&raquo;.
      </p>

      <h3>Lo que deliberadamente no recogemos</h3>
      <ul>
        <li>Tu nombre, salvo que lo escribas como nombre de guardián en {game} o como apodo en {bb}.</li>
        <li>Tu correo electrónico, salvo que nos escribas o vincules una cuenta.</li>
        <li>Tus contactos, fotos, micrófono, cámara o ubicación precisa.</li>
        <li>Los datos de tu tarjeta de pago. Nunca nos llegan.</li>
        <li>Mensajes. No hay chat ni forma de que los jugadores se pongan en contacto.</li>
      </ul>

      <h2 id="legal-bases">Nuestras bases legales (Reino Unido y UE)</h2>
      <ul>
        <li>
          <strong>Ejecución de un contrato</strong>: guardar y recuperar tu progreso, y
          cumplir una compra. Sin esto el juego no funciona.
        </li>
        <li>
          <strong>Consentimiento</strong>: publicidad personalizada, analítica de juego y
          atribución de instalaciones cuando la ley exige consentimiento, y aparecer en la
          clasificación pública. Todo esto es opcional y todo se puede retirar.
        </li>
        <li>
          <strong>Interés legítimo</strong>: mantener los juegos funcionando, diagnosticar
          cierres, medir qué niveles son demasiado difíciles, mostrar las clasificaciones y
          los perfiles de jugador de {bb}, revisar y filtrar nombres, verificar las partidas
          antes de clasificarlas y prevenir el fraude y el abuso de la economía del juego.
        </li>
        <li>
          <strong>Obligación legal</strong>: conservar registros de compras para fines
          fiscales y contables.
        </li>
      </ul>

      <h2 id="advertising">Publicidad</h2>
      <p>
        El juego es gratis, y los anuncios son lo que lo paga. Los anuncios son opcionales en
        el sentido que importa: no hay anuncios entre niveles ni banners. Cada anuncio de{" "}
        {game} es uno que eliges ver a cambio de corazones, monedas o una pista, y cada tipo
        tiene un límite diario.
      </p>
      <p>
        Los anuncios los sirve <strong>Unity LevelPlay</strong> (ironSource) como plataforma de
        mediación, junto con las redes publicitarias con las que trabaja, que actualmente
        incluyen <strong>Unity Ads</strong> y <strong>Google AdMob</strong>. Estos socios son
        responsables independientes de los datos que recogen y tienen sus propias políticas:
      </p>
      <ul>
        <li>
          <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" rel="noopener noreferrer" target="_blank">
            Unity: política de privacidad para jugadores y usuarios de apps
          </a>
        </li>
        <li>
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
            Google: cómo usa Google la información de los sitios o apps que usan sus servicios
          </a>
        </li>
      </ul>

      <h3>En {bb}</h3>
      <p>
        No hay anuncios en tus seis primeras partidas, nunca durante una partida y no hay
        banners. Después, puede aparecer un anuncio a pantalla completa al salir de la
        pantalla de resultados de una partida que haya durado al menos 40 segundos: nunca más
        de uno cada 90 segundos, normalmente uno cada dos o tres partidas, y menos tras una
        racha de malas partidas o cuando ya has comprado algo. La suscripción No Ads, y los
        días sin anuncios del Starter Bundle, los quitan. La frecuencia de los anuncios se
        ajusta a distancia y se guarda en tu móvil; no se nos envía.
      </p>
      <p>
        Los anuncios de {bb} los sirve únicamente <strong>Google AdMob</strong>, responsable
        independiente de los datos que recoge (consulta la política de Google más arriba). En
        Android, AdMob puede usar el ID de publicidad del dispositivo, que puedes restablecer o
        eliminar en los ajustes de Android. {bb} no pide a iOS permiso de seguimiento, así que
        en iOS no tiene acceso al identificador publicitario.
      </p>
      <p>
        En el EEE y el Reino Unido, {bb} también te pregunta antes, con un formulario de
        consentimiento certificado por Google. Puedes cambiar tu respuesta cuando quieras en{" "}
        <strong>Settings</strong> (Ajustes) › <strong>Ad privacy choices</strong>; el botón
        aparece allí donde la ley lo exige. En {bb}, ese mismo formulario cubre también la
        analítica (consulta más abajo).
      </p>

      <h3>Tu elección, y cómo cambiarla</h3>
      <p>
        Si estás en el Espacio Económico Europeo o en el Reino Unido, se te pregunta antes de
        mostrar cualquier publicidad personalizada, mediante un formulario de consentimiento
        certificado por Google. Si lo rechazas, seguirás viendo anuncios y recibiendo las
        recompensas por verlos. Simplemente no se basarán en un perfil tuyo.
      </p>
      <p>
        Puedes cambiar tu respuesta en cualquier momento: abre <strong>Ajustes</strong> (el
        icono del engranaje en la pantalla de Inicio o de Perfil) y elige{" "}
        <strong>{label.privacyChoices}</strong>.
      </p>
      <p>
        En iOS, se te pregunta aparte si la app puede usar el identificador publicitario del
        dispositivo. Esa respuesta pertenece al sistema operativo y se puede cambiar en{" "}
        <strong>Ajustes de iOS › Privacidad y seguridad › Rastreo</strong>.
      </p>

      <h2 id="analytics">Analítica y atribución</h2>
      <p>
        Usamos <strong>Google Analytics para Firebase</strong> para registrar eventos de juego,
        como empezar un asedio o abrir un cofre, y así ver dónde tienen problemas los jugadores
        y qué no funciona. Cuando se requiere consentimiento, estos eventos solo se registran
        después de que lo hayas dado.
      </p>
      <p>
        Usamos <strong>AppsFlyer</strong> para saber qué anuncio o enlace, si lo hubo, llevó a
        una instalación, y para confirmar compras. AppsFlyer solo se inicia cuando ya se conoce
        tu elección de consentimiento, y si no has aceptado la personalización funciona en un
        modo anonimizado. Su política está en{" "}
        <a href="https://www.appsflyer.com/legal/services-privacy-policy/" rel="noopener noreferrer" target="_blank">
          appsflyer.com
        </a>
        .
      </p>

      <p>
        En {bb}, Google Analytics for Firebase registra eventos como terminar un nivel, y la
        analítica está desactivada hasta que el juego conoce tu elección: en la UE y el Reino
        Unido solo se activa si aceptas, en el formulario de consentimiento de Google, que se
        guarde información en tu dispositivo y se use para medir contenido y con fines
        estadísticos; si no aceptas, no se envía nada. La analítica de {bb} nunca usa
        almacenamiento ni personalización publicitarios: esas señales están desactivadas en el
        juego y los eventos sirven solo para medir. {bb} usa además{" "}
        <strong>Firebase Crashlytics</strong> para recibir un informe cuando el juego falla, y
        así poder arreglarlo; esos informes no se usan para nada más. AppsFlyer solo se usa en{" "}
        {game}.
      </p>

      <h2 id="sharing">Con quién se comparten tus datos</h2>
      <p>Usamos unos pocos proveedores, cada uno para una tarea:</p>
      <ul>
        <li>
          <strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud Functions,
          Analytics): la cuenta anónima, el progreso guardado y la clasificación. Los datos se
          almacenan en la Unión Europea.
        </li>
        <li>
          <strong>Apple y Google</strong>: distribución de la app, inicio de sesión si lo
          eliges, pagos y verificación de compras.
        </li>
        <li>
          <strong>Unity LevelPlay y sus redes publicitarias</strong>: publicidad, como se
          describe arriba.
        </li>
        <li>
          <strong>AppsFlyer</strong>: atribución de instalaciones, como se describe arriba.
        </li>
        <li>
          <strong>Google AdMob</strong>: la publicidad de {bb}, como se describe arriba.
        </li>
        <li>
          <strong>Upstash</strong>: guarda el índice de puestos de las clasificaciones de{" "}
          {bb} (el identificador de tu cuenta, tus puntuaciones, tu apodo y la insignia y el
          título que llevas) en servidores de Fráncfort, Alemania. Las partidas en sí se
          guardan en Firebase.
        </li>
        <li>
          <strong>Cloudflare</strong>: entrega los niveles y aspectos de cubo que descargas en{" "}
          {bb}. Como
          cualquier servidor, ve tu dirección IP para enviarte los archivos; no recibe tu
          cuenta ni tus datos guardados.
        </li>
        <li>
          <strong>Firebase Crashlytics, App Check y Remote Config</strong>: los informes de
          fallos, las comprobaciones de integridad y los ajustes de {bb}. Las partidas
          guardadas de {bb}, sus clasificaciones, la verificación de sus partidas y sus logros
          están en un proyecto de Firebase aparte, también en la UE.
        </li>
      </ul>
      <p>
        No vendemos información personal ni la compartimos para publicidad comportamental entre
        contextos más allá de lo que hacen, con tu consentimiento, los socios publicitarios
        indicados arriba.
      </p>

      <h2 id="transfers">Transferencias internacionales</h2>
      <p>
        Los datos de las partidas se guardan en la Unión Europea. Algunos de nuestros
        proveedores tienen su sede en Estados Unidos y pueden tratar datos allí, amparados en
        las cláusulas contractuales tipo de la Comisión Europea, el Marco de Privacidad de
        Datos UE-EE. UU. o una garantía equivalente.
      </p>

      <h2 id="retention">Cuánto tiempo los conservamos</h2>
      <ul>
        <li>
          <strong>Progreso guardado</strong>: mientras la cuenta esté en uso, y hasta 24 meses
          después de que deje de usarse, tras lo cual puede eliminarse.
        </li>
        <li>
          <strong>Tu tarjeta pública del reino</strong>: hasta que la ocultes o borres tus
          datos, lo que ocurra primero. La clasificación se reconstruye cada noche, así que una
          tarjeta oculta desaparece de ella en menos de un día.
        </li>
        <li>
          <strong>Registros de compra</strong>: durante el tiempo que exija la normativa fiscal
          y contable, que suele ser de siete años, y el necesario para impedir que un recibo se
          canjee dos veces. Sobreviven al borrado de tus datos del juego, porque no se nos
          permite destruirlos.
        </li>
        <li>
          <strong>Denuncias que presentes</strong> sobre nombres de otros jugadores: mientras
          exista la cuenta denunciada, para poder demostrar que la revisión se hizo.
        </li>
        <li>
          <strong>Clasificaciones, perfil y logros de {bb}</strong>: tu mejor partida en cada
          clasificación, tu apodo y tu registro de logros se conservan mientras exista tu
          cuenta. Las clasificaciones semanales se conservan cuatro semanas después de que
          termine su semana.
        </li>
        <li>
          <strong>Informes de fallos</strong> ({bb}): 90 días.
        </li>
      </ul>

      <h2 id="rights">Tus derechos</h2>
      <p>
        Si te aplica el RGPD de la UE o del Reino Unido, tienes derecho a pedir una copia de
        tus datos, a que se corrijan, a que se eliminen, a limitar u oponerte a cómo los
        usamos y a retirar el consentimiento que hayas dado. Existen derechos similares en la
        Ley de Privacidad del Consumidor de California y otras leyes.
      </p>
      <p>
        Las vías más rápidas están en el propio juego: la opción de salir de la clasificación
        está en la pestaña Perfil, la elección sobre publicidad en Ajustes, y el borrado de la
        cuenta en la pestaña Perfil. Para cualquier otra cosa, o para borrarlo todo, consulta{" "}
        <Link href={localePath("es", "/delete-account")}>cómo borrar tus datos</Link> o escribe
        a <a href={mailto(mail.privacy)}>{site.email}</a>. Respondemos en un plazo de 30 días.
      </p>
      <p>
        Como las cuentas son anónimas por defecto, puede que tengamos que pedirte que
        demuestres qué cuenta es la tuya antes de atender una solicitud, normalmente enviándola
        desde la dirección de un inicio de sesión vinculado o dándonos el identificador de
        cuenta que aparece en el juego.
      </p>
      <p>
        Si crees que hemos tratado mal tus datos, puedes presentar una reclamación ante la
        autoridad de protección de datos de tu país.
      </p>

      <p>
        En {bb}, la elección sobre publicidad (<strong>Ad privacy choices</strong>) y{" "}
        <strong>Delete account</strong> (borrar cuenta) están las dos en{" "}
        <strong>Settings</strong>, y el apodo se cambia desde el botón de perfil del menú
        principal.
      </p>

      <h2 id="children">Menores</h2>
      <p>
        {game} es un juego para todos los públicos. No está dirigido a menores de 13 años ni
        está registrado como app dirigida a niños ante nuestros socios publicitarios. No
        recogemos a sabiendas información personal de menores de 13 años. Si crees que un
        menor nos ha dado información, escribe a{" "}
        <a href={mailto(mail.child)}>{site.email}</a> y la eliminaremos.
      </p>

      <p>
        Lo mismo vale para {bb}: es un juego para todos los públicos, no está dirigido a
        menores de 13 años y no está registrado como app infantil con nuestros socios
        publicitarios.
      </p>

      <h2 id="youtube">Nuestra herramienta de publicación en YouTube</h2>
      <p>Además de los juegos, usamos una herramienta interna, BB Studio, para publicar vídeos cortos que hacemos nosotros mismos en un canal de YouTube propio y ver cómo funcionan. BB Studio usa los servicios de la API de YouTube. Solo la usa nuestro equipo, solo inicia sesión en nuestro propio canal y no se ofrece a nadie más.</p>
      <p>A través de la YouTube Data API y la YouTube Analytics API accede únicamente a los vídeos de ese canal y a sus estadísticas (visualizaciones, tiempo de reproducción, me gusta, número de comentarios y de veces compartido, suscriptores ganados). Usamos estas cifras solo para decidir qué vídeos hacer a continuación. Se quedan en nuestro propio ordenador y las actualizamos o eliminamos en un plazo de 30 días.</p>
      <p>No accede, recopila ni guarda información de ningún otro usuario o canal de YouTube, y no comparte datos de YouTube con nadie.</p>
      <p>El uso de YouTube a través de esta herramienta está sujeto a los Términos de servicio de YouTube (<a href="https://www.youtube.com/t/terms">https://www.youtube.com/t/terms</a>) y a la Política de privacidad de Google (<a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a>). El propietario del canal puede revocar el acceso de la herramienta en cualquier momento en la configuración de seguridad de Google: <a href="https://security.google.com/settings/security/permissions">https://security.google.com/settings/security/permissions</a>.</p>

      <h2 id="tiktok">Nuestra herramienta de publicación en TikTok</h2>
      <p>BB Studio, la misma herramienta interna, también publica nuestros vídeos cortos en una cuenta de TikTok propia, mediante Login Kit, Content Posting API y Display API de TikTok. Solo la usa nuestro equipo y solo inicia sesión en nuestra propia cuenta.</p>
      <p>Accede al perfil básico de esa cuenta (para confirmar que es nuestra), publica vídeos que hacemos nosotros mismos y lee las estadísticas públicas de esos vídeos (visualizaciones, me gusta, comentarios, veces compartido). Usamos estas cifras solo para decidir qué vídeos hacer a continuación. Se quedan en nuestro ordenador y las actualizamos o eliminamos en un plazo de 30 días.</p>
      <p>No accede a información de ningún otro usuario de TikTok y no comparte datos de TikTok con nadie.</p>
      <p>El uso de TikTok a través de esta herramienta está sujeto a los Términos de servicio (<a href="https://www.tiktok.com/legal/terms-of-service">https://www.tiktok.com/legal/terms-of-service</a>) y la Política de privacidad (<a href="https://www.tiktok.com/legal/privacy-policy">https://www.tiktok.com/legal/privacy-policy</a>) de TikTok. El titular de la cuenta puede quitar el acceso de la herramienta en cualquier momento en la app de TikTok: Ajustes y privacidad › Seguridad y permisos › Apps y servicios.</p>

      <h2 id="this-website">Esta web</h2>
      <p>
        Esta web es estática. No instala cookies, no usa analítica y no te rastrea. Lo único
        que sabe de ti es lo que tu navegador le dice a nuestro proveedor de alojamiento para
        poder enviarte la página. Si eliges un idioma, o cierras la sugerencia de uno, tu
        navegador lo recuerda mientras la pestaña esté abierta; se guarda en tu dispositivo y
        nunca se nos envía.
      </p>

      <h2 id="changes">Cambios</h2>
      <p>
        Si cambiamos esta política, actualizaremos la fecha de arriba, y si el cambio es
        importante lo avisaremos en el juego antes de que entre en vigor.
      </p>
      <p>
        Esta política se publica también en otros idiomas. Son traducciones del texto en
        inglés, y si alguna difiere de él, prevalece el texto en inglés.
      </p>

      <h2 id="contact">Contacto</h2>
      <p>
        {site.entity}, que opera como {site.company}
        <br />
        {site.address}
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </>
  ),
};

export default doc;

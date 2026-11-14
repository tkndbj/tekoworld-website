import Link from "next/link";
import { Question } from "@/components/Question";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.es.mail;
const label = gameTextFor("es").labels;
const game = gemfire.name;
const bb = beatBash.name;

/**
 * Translation of support/en.tsx. Gemfire button names are the game's own Spanish labels;
 * Beat Bash is English-only, so its button names stay in English.
 */
const doc: LegalDoc = {
  title: "Ayuda",
  description: `Ayuda con ${game} y ${bb}: progreso perdido, compras, sincronización, anuncios y cuentas.`,
  intro: `¿Algo no funciona en ${game} o en ${bb}? Escríbenos. Lo lee una persona de verdad.`,
  Body: () => (
    <>
      <p className="not-prose mb-10">
        <a href={mailto(mail.support)} className="btn btn-fire">
          Escribe a {site.email}
        </a>
      </p>

      <p>
        Solemos responder en un par de días. Ayuda muchísimo que nos digas de qué juego se
        trata y que incluyas el modelo de tu dispositivo y lo que esperabas que ocurriera. Para{" "}
        {game}, añade tu <strong>identificador de cuenta</strong> (pestaña Perfil, tarjeta
        Cuenta); para {bb}, escríbenos desde la dirección con la que inicias sesión en Google o
        Apple, si la tienes.
      </p>

      <h2 id="gemfire">{game}: preguntas frecuentes</h2>

      <div className="not-prose">
        <Question q="He perdido mi progreso al reinstalar.">
          <p>
            Si nunca vinculaste una cuenta de Apple o Google, el reino estaba ligado a una
            cuenta anónima en ese dispositivo, y al reinstalar puede quedarse atrás. Abre la
            pestaña <strong>Perfil</strong> e inicia sesión con Google o Apple. Eso es lo que
            hace que el progreso sobreviva en el futuro a un dispositivo perdido o borrado.
          </p>
          <p>
            Si <em>sí</em> vinculaste una, inicia sesión con el mismo proveedor y tu reino
            debería volver. Si no vuelve, escríbenos indicando la dirección con la que inicias
            sesión.
          </p>
        </Question>

        <Question q="He pagado algo y no lo he recibido.">
          <p>
            Primero, vuelve a abrir el juego con conexión. Las compras sin terminar se entregan
            de nuevo automáticamente al iniciar, y una compra interrumpida por un cierre o una
            caída de la conexión suele resolverse así sola. El botón{" "}
            <strong>{label.restorePurchases}</strong> de la tienda hace lo mismo cuando lo
            pidas.
          </p>
          <p>
            Si aun así no ha llegado, escríbenos con el recibo de la tienda o el número de
            pedido y lo solucionaremos directamente. Es más rápido que un reembolso.
          </p>
        </Question>

        <Question q="¿Cómo consigo un reembolso?">
          <p>
            Los reembolsos los gestionan Apple y Google, no nosotros. No podemos emitirlos en
            su nombre. Usa el proceso de reembolso de la propia tienda desde tu historial de
            compras.
          </p>
          <p>
            Si el problema es que algo no llegó, y no que hayas cambiado de opinión,
            escríbenos primero; normalmente podemos arreglarlo en un día.
          </p>
        </Question>

        <Question q="¿Cómo funcionan los corazones?">
          <p>
            Perder un asedio cuesta un corazón, y los corazones se recuperan solos con el
            tiempo, hasta el límite de tu frasco. Los tres primeros asedios de cada capítulo se
            pueden perder gratis mientras lo aprendes, y repetir un asedio que ya has ganado
            siempre es gratis.
          </p>
          <p>
            Si te quedas sin corazones, puedes esperar, ver un vídeo para conseguir dos o
            gastar gemas. Comprar un frasco más grande sube el límite para siempre.
          </p>
        </Question>

        <Question q="El botón de ver un vídeo nunca encuentra ninguno.">
          <p>
            Eso significa que en ese momento no había ningún anuncio disponible. La
            disponibilidad varía según el país, la hora del día y cuántos hayas visto ya hoy.
            El juego sigue intentándolo en segundo plano, así que normalmente vuelve a
            funcionar solo.
          </p>
          <p>
            Nunca necesitas ver un anuncio para terminar el juego. Todos son opcionales y no
            hay nada bloqueado tras ellos.
          </p>
        </Question>

        <Question q="¿Cómo dejo de aparecer en la clasificación?">
          <p>
            Abre la pestaña <strong>Perfil</strong> y toca{" "}
            <strong>{label.hideFromBoards}</strong> en la sección de la clasificación. Tu
            tarjeta se retira y tu nombre de guardián deja de ser visible para otros jugadores.
            El nombre lo conservas dentro de tu propio juego.
          </p>
        </Question>

        <Question q="¿Cómo cambio mi elección sobre publicidad?">
          <p>
            <strong>Ajustes</strong> (el icono del engranaje en la pantalla de Inicio o de
            Perfil) y después <strong>{label.privacyChoices}</strong>. En iOS, el permiso de
            rastreo, que es aparte, está en{" "}
            <strong>Ajustes de iOS › Privacidad y seguridad › Rastreo</strong>.
          </p>
        </Question>

        <Question q="¿Cómo lo borro todo?">
          <p>
            Consulta{" "}
            <Link href={localePath("es", "/delete-account")}>
              cómo borrar tu cuenta y tus datos
            </Link>
            . Ten en cuenta que borrar solo la app no borra lo que hay en nuestros servidores.
          </p>
        </Question>

        <Question q="Han rechazado mi nombre de guardián.">
          <p>
            Los nombres tienen que ser únicos, y filtramos los que suplantan a alguien, se
            pueden interpretar como acoso o contienen caracteres que estropean las entradas de
            otros jugadores en la clasificación.
          </p>
          <p>
            Un nombre rechazado no se te quita. Lo conservas dentro de tu propio juego y en la
            clasificación apareces con un nombre generado.
          </p>
        </Question>

        <Question q="El nombre de otro jugador es ofensivo.">
          <p>
            Abre su reino desde la clasificación y toca <strong>{label.report}</strong>.
            Revisamos todas las denuncias, y un nombre que incumple las normas se sustituye por
            uno generado. No se te dirá quién lo denunció, y a esa persona tampoco se le dirá
            que fuiste tú.
          </p>
        </Question>

        <Question q="¿El juego funciona sin conexión?">
          <p>
            Sí. Cada asedio funciona en tu móvil sin conexión. La clasificación, visitar otros
            reinos, la tienda, los vídeos con recompensa y el inicio de sesión o el borrado de
            la cuenta necesitan conexión, y los bonus diarios necesitan que te conectes una vez
            para desbloquearlos.
          </p>
        </Question>
      </div>

      <h2 id="beat-bash">{bb}: preguntas frecuentes</h2>

      <div className="not-prose">
        <Question q="He perdido mi progreso al reinstalar.">
          <p>
            Tu progreso se guarda en la nube desde tu primera partida, con una cuenta anónima en
            ese dispositivo. Al reinstalar se empieza una nueva, así que para llevarte el
            progreso entre instalaciones o móviles, abre <strong>Settings</strong> (Ajustes) e
            inicia sesión con Google o Apple. Inicia sesión con el mismo proveedor en la nueva
            instalación y tu progreso volverá.
          </p>
          <p>Si no vuelve, escríbenos desde la dirección con la que iniciaste sesión.</p>
        </Question>

        <Question q="He iniciado sesión y mi progreso ha cambiado.">
          <p>
            Esa cuenta ya tenía su propio progreso. El juego te pregunta antes de sustituir el
            progreso de tu dispositivo y solo cambia si lo confirmas. Las compras hechas en el
            dispositivo se conservan en cualquier caso. Para volver atrás, cierra sesión e
            inicia sesión con la otra cuenta.
          </p>
        </Question>

        <Question q="Mis toques parecen ir tarde, o las notas suenan desincronizadas.">
          <p>
            Los auriculares y altavoces Bluetooth añaden un retardo propio, a menudo de una
            quinta parte de segundo, que el juego no puede ver. Prueba con el altavoz del
            móvil o con auriculares con cable. Los modos de ahorro de batería también pueden
            hacer que el móvil dé tirones; desactivarlos mientras juegas ayuda.
          </p>
          <p>
            Si con el altavoz sigue sin ir bien, escríbenos con el modelo de tu móvil: lo usamos
            para ajustar la sincronización.
          </p>
        </Question>

        <Question q="Un nivel no se descarga.">
          <p>
            La mayoría de los niveles se descargan la primera vez que los juegas, así que
            necesitan conexión una vez. Si el botón dice <strong>Try again</strong> (reintentar),
            la descarga se interrumpió: comprueba tu conexión y tócalo. Si tu móvil anda corto
            de almacenamiento, libera algo de espacio; <strong>Settings</strong> ›{" "}
            <strong>Clear</strong> (borrar), junto a <strong>Downloaded levels</strong> (niveles
            descargados), quita los niveles que ya has descargado (vuelven cuando los juegas de
            nuevo).
          </p>
        </Question>

        <Question q="¿Por qué mi puntuación no aparece en la clasificación?">
          <p>
            Nuestro servidor repite cada partida a partir de sus toques antes de clasificarla,
            y para eso hace falta conexión. Una partida jugada sin conexión espera en tu móvil
            y se envía cuando vuelves a estar en línea, durante un máximo de 14 días. Una
            clasificación solo muestra tu mejor partida de esa semana o de siempre, así que una
            partida por debajo de tu mejor marca no la cambia.
          </p>
        </Question>

        <Question q="¿Cómo cambio mi apodo?">
          <p>
            Toca el botón de perfil del menú principal, escribe un nombre nuevo y toca{" "}
            <strong>Save</strong> (guardar). Los nombres tienen de 3 a 16 letras, cifras,{" "}
            <code>_</code> o <code>-</code>, deben ser únicos y se pueden cambiar una vez al
            día. Un nombre ofensivo o que suplante a alguien se rechaza.
          </p>
        </Question>

        <Question q="¿Cómo funcionan las gemas y los aspectos?">
          <p>
            Las gemas se consiguen con los paquetes de gemas y el Starter Bundle de la tienda,
            y con logros, misiones semanales y la liga. Gástalas en aspectos de cubo en{" "}
            <strong>Skins</strong>; un aspecto que tienes es tuyo en todos los dispositivos en
            los que inicies sesión y funciona en todos los niveles. Los aspectos solo cambian
            cómo se ve tu cubo, nunca tu puntuación.
          </p>
        </Question>

        <Question q="¿Por qué veo anuncios?">
          <p>
            No hay ninguno en tus primeras partidas y nunca durante una partida. Después, puede
            salir de vez en cuando un anuncio corto al salir de la pantalla de resultados; así es como el juego sigue
            siendo gratis. La suscripción <strong>No Ads</strong> de la tienda, o los 30 días
            sin anuncios del Starter Bundle, los quitan.
          </p>
        </Question>

        <Question q="¿Cómo cancelo la suscripción No Ads?">
          <p>
            Desde tu tienda, no desde el juego: en Android, Google Play › Pagos y
            suscripciones › Suscripciones; en iOS, Ajustes › tu nombre › Suscripciones. Sigue
            activa hasta el final del mes ya pagado. Borrar la app o tu cuenta no la cancela.
          </p>
        </Question>

        <Question q="He pagado algo y no lo he recibido.">
          <p>
            Vuelve a abrir el juego con conexión: las compras sin terminar y una suscripción
            activa se recuperan al iniciar. Si aun así no ha llegado, escríbenos con el recibo
            de la tienda o el número de pedido y lo solucionaremos. Los reembolsos los
            gestionan Apple y Google según sus propias políticas.
          </p>
        </Question>

        <Question q="¿Cómo activo o desactivo los recordatorios?">
          <p>
            Toca el botón de la campana en <strong>Settings</strong> (Ajustes). Los
            recordatorios los programa tu propio móvil, como mucho un par al día al principio y
            menos después; los ajustes de notificaciones de tu móvil también pueden
            desactivarlos.
          </p>
        </Question>

        <Question q="¿Cómo cambio mi elección sobre publicidad?">
          <p>
            <strong>Settings</strong> (Ajustes) y después{" "}
            <strong>Ad privacy choices</strong> (opciones de privacidad de anuncios). El botón
            aparece allí donde la ley lo exige, como en la UE y el Reino Unido.
          </p>
        </Question>

        <Question q="¿Cómo borro mi cuenta?">
          <p>
            <strong>Settings</strong> y después <strong>Delete account</strong> (Borrar
            cuenta), que aparece una vez que has iniciado sesión. Consulta{" "}
            <Link href={localePath("es", "/delete-account#beat-bash")}>
              cómo borrar tu cuenta y tus datos
            </Link>{" "}
            para más detalles.
          </p>
        </Question>

        <Question q="¿El juego funciona sin conexión?">
          <p>
            Sí, una vez que el nivel está en tu móvil. Los niveles que vienen con la app se
            juegan sin conexión, igual que cualquier nivel que ya hayas descargado. Tu progreso
            y tus partidas se envían cuando vuelves a estar en línea. Los niveles nuevos, las
            clasificaciones, la tienda, los anuncios y el inicio de sesión necesitan conexión.
          </p>
        </Question>
      </div>

      <p className="mt-8">
        <a href={mailto(mail.support, bb)}>Escríbenos sobre {bb}</a>
      </p>

      <h2>Informar de un problema de seguridad</h2>
      <p>
        Si has encontrado una forma de romper la economía de cualquiera de los dos juegos, leer la partida de otro jugador,
        colar en las clasificaciones una puntuación que no se jugó o acceder de cualquier otro modo a algo a lo que no deberías, cuéntanoslo en{" "}
        <a href={mailto(mail.security)}>{site.email}</a> antes de contárselo a nadie más. No
        tomaremos medidas contra ti por informar de algo de buena fe.
      </p>
    </>
  ),
};

export default doc;

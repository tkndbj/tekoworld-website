import { beatBash, gemfire, placeName, site } from "@/lib/site";
import { rich } from "@/i18n/rich-text";
import type { Dictionary } from "./en";

/**
 * Spanish, neutral (tú, never vosotros), in the game's own vocabulary: torre, invasor,
 * colina, oleada, corazones, monedas, gemas, guardián, clasificación, pista.
 */
const es: Dictionary = {
  site: {
    tagline: "Juegos por los que vale la pena pasarse de parada.",
    description: `${site.company} es un estudio independiente de juegos para móvil. La casa de ${gemfire.name}, el juego de tres en raya y defensa de torres en el que cada combinación dispara una torre, y de ${beatBash.name}, el arcade de ritmo con luces de neón.`,
    keywords: [
      "estudio de juegos para móvil",
      "juego de combinar tres",
      "defensa de torres",
      "juego de ritmo",
      "juegos para móvil",
      "estudio indie",
    ],
    ogAlt: `${site.company}. Juegos por los que vale la pena pasarse de parada.`,
    skip: "Saltar al contenido",
  },

  nav: {
    main: "Principal",
    home: `Inicio de ${site.company}`,
    games: "Juegos",
    studio: "Estudio",
    support: "Ayuda",
    privacy: "Privacidad",
    terms: "Términos",
    deleteData: "Borrar tus datos",
    credits: "Créditos",
    menu: "Menú",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    language: "Idioma",
  },

  clip: {
    play: "Reproducir",
    pause: "Pausar",
  },

  footer: {
    blurb:
      "Un estudio independiente de juegos para móvil. Hacemos juegos pequeños y ruidosos, con mecánicas de verdad bajo el brillo, y los publicamos nosotros mismos.",
    studio: "Estudio",
    smallPrint: "La letra pequeña",
    copyright: (year: number) =>
      `© ${year} ${site.entity}, que opera como ${site.company}. ${gemfire.name}, ${beatBash.name} y sus ilustraciones son propiedad de ${site.company}.`,
  },

  suggest: {
    text: "Esta página también está disponible en español.",
    action: "Leer en español",
    dismiss: "Cerrar",
  },

  legal: {
    lastUpdated: "Última actualización:",
    inShort: "En resumen",
    translated:
      "Esta es una traducción del original en inglés. Si alguna vez no coinciden, prevalece el texto en inglés.",
    original: "Leer el original en inglés",
  },

  mail: {
    support: "Ayuda",
    privacy: "Solicitud de privacidad",
    child: "Privacidad de menores",
    terms: "Consulta sobre los términos",
    security: "Seguridad",
    deleteAccount: "Borrar mi cuenta",
    deleteSome: "Borrar parte de mis datos",
  },

  store: {
    comingSoon: "Muy pronto en Google Play y en el App Store",
    googlePlay: "Disponible en Google Play",
    appStore: "Descárgalo en el App Store",
  },

  notFound: {
    meta: "Página no encontrada",
    title: "Esta no es tu parada.",
    body: "No hay nada en esta dirección. La línea vuelve en el otro sentido.",
    home: "Volver al estudio",
  },

  home: {
    hero: {
      title: "Juegos por los que vale la pena pasarse de parada.",
      body: `${site.company} es un pequeño estudio independiente que hace juegos para el móvil que llevas en el bolsillo. Ahora mismo son dos: ${gemfire.name}, donde combinar gemas dispara las torres, y ${beatBash.name}, donde cada aterrizaje toca la canción.`,
    },
    games: {
      view: "Ver el juego",
      gemfire: {
        alt: `Ilustración de ${gemfire.name}: cuatro torres sobre la muralla de un castillo disparando a un ejército de esqueletos por encima de un tablero de gemas.`,
        status: "Ya disponible en Android e iOS",
      },
      beatBash: {
        alt: `Ilustración de ${beatBash.name}: el logotipo del juego junto a una torre de neón, con un cubo brillante saltando por sus escalones.`,
        status: "Ya disponible en Android",
      },
      nextTitle: "El siguiente",
      nextBody: `Todo lo que aprendemos con ${gemfire.name} y ${beatBash.name} va a parar a lo que venga después. Cuando haya algo que merezca la pena enseñar, aparecerá aquí primero.`,
    },
    studio: {
      title: rich("Equipo pequeño. ", { hl: "Explosiones grandes." }),
      body: `${site.company} es un estudio independiente de ${placeName("es")}. Hacemos juegos para móvil como nos gustaría que se hicieran más a menudo: honestos en lo mecánico, generosos con quien juega y terminados.`,
      pillars: {
        mechanics: {
          title: "Primero, las mecánicas",
          body: "Un juego tiene que ser interesante con las partículas apagadas. Probamos la regla antes de dibujar una sola gema, y si la regla no divierte en una cuadrícula gris, no sale.",
        },
        thumb: {
          title: "Respeto por el pulgar",
          body: "Partidas cortas, botones grandes y nada importante escondido tras un temporizador. Un juego de móvil se juega en el autobús, y en el autobús tiene que ser brillante.",
        },
        phone: {
          title: "Funciona en el móvil que ya tienes",
          body: "Desarrollamos para dispositivos de hace varios años y los probamos en ellos primero. Si un nivel va mal en tu móvil, es un error nuestro, no un requisito tuyo.",
        },
        self: {
          title: "Lo publicamos y lo respondemos nosotros",
          body: "No hay ninguna editorial entre tú y nosotros. Las mismas personas que hacen el juego leen el correo de ayuda, y un fallo que nos cuenta un jugador lo arregla quien escribió ese código.",
        },
      },
    },
    contact: {
      title: rich("Escríbenos. ", { hl: "Lo leemos todo." }),
      body: "Jugadores, prensa, plataformas y socios llegan todos al mismo buzón. Las consultas de ayuda reciben respuesta en un par de días.",
      support: "Ayuda para jugadores",
    },
  },

  gemfire: {
    genre: "Combina tres y defensa de torres",
    pitch: "Combina gemas. Dispara torres. Defiende la muralla.",
    description: `${gemfire.name} es un juego de combinar tres y defensa de torres. Cada combinación dispara la torre de ese color contra la horda que avanza hacia tu muralla. Supera las oleadas, elige tus cuatro torres y comprueba cuánto aguantas.`,
    ogAlt: `${gemfire.name}: torres sobre la muralla de un castillo disparando a una horda de esqueletos por encima de un tablero de gemas.`,
    hero: {
      body: "Un tablero de combinar tres atornillado a la muralla de un castillo. Junta tres gemas y la torre de ese color abre fuego contra los invasores que bajan por la colina. Defiende la muralla, mejora tu arsenal y lánzate al siguiente capítulo.",
      chips: ["Gratis", "Android 8.0+", "iOS 15+", "Se juega sin conexión", "Sin anuncios obligatorios"],
      stats: ["niveles", "torres por desbloquear", "compañeros por conocer", "anuncios obligatorios"],
    },
    play: {
      title: rich("Combina. Mejora. ", { hl: "Defiende." }),
      body: "Un tablero, una muralla y una colina llena de cosas que quieren bajar por ella. Cada combinación que haces es un disparo.",
      steps: {
        match: {
          title: "Combina",
          body: "Arrastra una gema hasta su vecina. Junta tres del mismo color y la torre de ese color se llena de energía. Cuanto más larga la línea, más energía. Combina el color que se acerca.",
        },
        power: {
          title: "Mejora",
          body: "Las gemas compran torres más fuertes, y el engranaje que suelta un invasor mejora una en plena batalla. Las bombas de fuego, las curas y las cargas le dan la vuelta a una mala oleada, y una torre llena se puede tocar para soltarlo todo de golpe.",
        },
        defend: {
          title: "Defiende",
          body: "Los invasores bajan por la colina en tiempo real. Un disparo duele más cuando alcanza a un invasor de su mismo color. Si los dejas pasar, te rompen la muralla.",
        },
      },
    },
    arsenal: {
      title: rich("Treinta torres. ", { hl: "Tú eliges cuatro." }),
      body: "Cada torre hace algo distinto: quema, ralentiza, aturde, encadena. Se compran por color y se mejoran hasta cinco estrellas. Las diez últimas son legendarias, no llevan color y disparan a todo.",
      kit: "La mochila",
      charms: "Amuletos del tablero",
      charmNotes: {
        prism: "Una gema arcoíris. Cuenta como el color con el que la combines.",
        lance: "Despeja toda su fila y su columna de un solo golpe.",
        stormglass: "Toda la línea de torres dispara a todo lo que hay en la colina.",
      },
    },
    campaign: {
      title: rich("Dieciséis capítulos. ", { hl: "Y luego, oleadas sin fin." }),
      body: "Cada capítulo tiene su propio mapa, sus propios invasores y sus propios jefes a las puertas. Y si te apetece una partida sin meta, hay dos formas más de jugar.",
    },
    companions: {
      title: "Treinta y un amigos, de uno en uno.",
      body: "Monarch está contigo desde la primera batalla. Los demás se unen según juegas, y el que elijas te representa en las clasificaciones.",
    },
    promises: {
      title: rich("Seis cosas que ", { hl: "no haremos." }),
      list: {
        ads: {
          title: "Sin anuncios obligatorios",
          body: "No hay anuncios entre niveles ni banners. Cada vídeo del juego es uno que tú decides ver tocando un botón, a cambio de corazones, monedas o una pista, y todos tienen un límite diario.",
        },
        offline: {
          title: "Se juega sin cobertura",
          body: "Cada asedio funciona en tu móvil en modo avión. La clasificación, la tienda y los vídeos con recompensa necesitan conexión; el juego no.",
        },
        save: {
          title: "Tu partida, en nuestros servidores",
          body: "El progreso se guarda en la nube desde el primer inicio con una cuenta anónima. Inicia sesión con Google o Apple y sobrevivirá a un móvil perdido o cambiado.",
        },
        grind: {
          title: "Nada que te obligue a pagar",
          body: "Todos los niveles se pueden terminar sin gastar nada. Las monedas y las gemas se ganan en la muralla; comprarlas te ahorra tiempo, no te compra el final.",
        },
        chat: {
          title: "Sin chat ni desconocidos",
          body: "No hay mensajes ni forma de que los jugadores se pongan en contacto. Lo único que ven los demás es tu nombre de guardián y tu puntuación en la clasificación, y un toque basta para ocultarlo.",
        },
        phone: {
          title: "Funciona en el móvil que ya tienes",
          body: "Android 8.0 o iOS 15 en adelante. Hecho y probado primero en móviles de hace varios años, porque son los que tiene la mayoría de la gente.",
        },
      },
    },
    faq: {
      title: rich("Las respuestas ", { hl: "cortas." }),
      body: rich(
        "Las largas, y las que tratan de compras y cuentas, están en la ",
        { link: "página de ayuda", href: "/support" },
        "."
      ),
      items: [
        {
          q: "¿Cuesta algo?",
          a: `No. ${gemfire.name} es gratis, y todos sus niveles se pueden terminar sin gastar nada. Hay compras opcionales de monedas, gemas y frascos de corazones más grandes para quien quiera avanzar más rápido.`,
        },
        {
          q: "¿Tiene anuncios?",
          a: "Solo los que tú eliges. No hay anuncios entre niveles ni banners. Cada vídeo del juego es uno que decides ver tocando un botón, a cambio de corazones, monedas o una pista, y puedes terminar el juego entero sin ver ni uno.",
        },
        {
          q: "¿Necesito una cuenta o conexión?",
          a: "Ninguna de las dos. Cada nivel funciona en tu móvil sin cobertura. Una cuenta anónima guarda tu partida; inicia sesión con Google o Apple solo si quieres que sobreviva a la pérdida del móvil.",
        },
        {
          q: "¿Funcionará en mi móvil?",
          a: "Necesita Android 8.0 o iOS 15 y poco más. Está hecho para móviles de hace varios años y se prueba en ellos primero.",
        },
        {
          q: "¿Es seguro para niños?",
          a: "No hay chat, ni mensajes, ni forma de que los jugadores se pongan en contacto. Lo único que otro jugador puede ver es el nombre y el compañero que elegiste y tus puntuaciones en las clasificaciones, y puedes ocultarlo todo con un toque.",
        },
      ],
    },
    getIt: {
      kicker: "Consigue el juego",
      free: "Gratis en Android e iOS.",
    },
  },

  beatBash: {
    genre: "Arcade de ritmo",
    pitch: "Cada salto es una nota. Cada aterrizaje, un golpe de ritmo.",
    description: `${beatBash.name} es un arcade de ritmo con luces de neón. Toca al ritmo para saltar por torres que giran con la música, y cada aterrizaje toca la siguiente nota de la canción. Encadena Perfects en combos enormes mientras el tempo sube hasta 200 BPM y más allá, y llega a lo más alto de las clasificaciones semanales.`,
    ogAlt: `${beatBash.name}: el logotipo del juego junto a una torre de neón, con un cubo brillante saltando por sus escalones.`,
    hero: {
      body: "Una torre gira un escalón por cada pulso. Toca y tu cubo salta, y aterriza exactamente un pulso después en el escalón que tenga delante; ese aterrizaje toca la siguiente nota de la canción. Si sigues el ritmo, la música la estás haciendo tú. Cada canción empieza con calma y se acelera, fase a fase, hasta que vas volando.",
      chips: ["Gratis", "Android 8.0+", "Se juega con un dedo", "Sin vidas", "Música original"],
      stats: ["niveles", "mundos", "BPM en la cima", "vidas que perder"],
    },
    play: {
      title: rich("Toca. Aterriza. ", { hl: "Haz la música." }),
      body: "Un dedo, un ritmo y una canción que solo suena tan bien como la tocas tú.",
      steps: {
        tap: {
          title: "Toca para saltar",
          body: "Cada toque es un salto que aterriza un pulso después en el escalón que la torre haya girado delante de ti. Vuelve a tocar en el aire para salvar un hueco. Si chocas con un escalón demasiado alto o te caes por el borde, la partida termina.",
        },
        beat: {
          title: "Aterriza a ritmo",
          body: "Aterriza a un pelo del pulso para un PERFECT, o justo en su centro para un FLAWLESS. Cada aterrizaje toca la siguiente nota de la canción, sincronizada a la muestra, así que una partida perfecta suena exactamente como el tema.",
        },
        combo: {
          title: "Encadena el combo",
          body: "Los Perfects seguidos suben la escalera de combos: OVERDRIVE, HYPERDRIVE, STARBURST y SUPERNOVA, que multiplican tu puntuación hasta x5, mientras la estela de tu cubo crece con cada nivel. Llega a 250 y la barra arde en arcoíris.",
        },
      },
    },
    levels: {
      title: rich("Cuarenta y cinco niveles. ", { hl: "Dale al play." }),
      body: "Cada nivel tiene su propia canción, su propio aspecto y su propia historia, y el tempo sube contigo hasta los 240 BPM. Toca una portada para escuchar treinta segundos.",
      worlds: {
        helix: "Sube por una torre que gira con la música, un escalón por pulso, hasta donde aguantes.",
        skyway: "Corre por una carretera en el cielo. Desliza para esquivar lo que se cruce y atrapa la melodía por el camino.",
      },
      listen: "Escuchar",
      stop: "Parar",
    },
    mastery: {
      title: rich("Fácil de jugar. ", { hl: "Difícil de dominar." }),
      body: "Las partidas nunca terminan con una pantalla de derrota, solo con una puntuación que superar. Y para quienes viven al ritmo, hay mucho que perseguir.",
      items: [
        {
          title: "Notas y flow",
          body: "Cada partida recibe una nota de D a S++ según tu precisión. Encadena golpes Flawless en un mismo combo sin cortes para entrar en un estado de flow, del 1 al 6.",
        },
        {
          title: "Clasificaciones",
          body: "Una clasificación semanal y otra histórica para cada nivel, y una general que los suma todos. Elige tu propio apodo y mira en qué puesto estás.",
        },
        {
          title: "Logros",
          body: "Insignias de seis rarezas, títulos para lucir en las clasificaciones, misiones semanales y una liga que paga en gemas. Algunos solo los tendrán unos pocos jugadores.",
        },
        {
          title: "Aspectos de cubo",
          body: "Viste tu cubo de dado, de galaxia, de tormenta en una caja, de cubo de colores que gira de verdad y mucho más. Cada aspecto funciona en todos los niveles.",
        },
      ],
    },
    promises: {
      title: rich("Hecho ", { hl: "a ritmo." }),
      list: {
        lives: {
          title: "Sin vidas ni esperas",
          body: "No hay nada que recargar ni temporizadores entre partidas. Una partida que termina te enseña tu puntuación, y la siguiente empieza con un toque.",
        },
        sync: {
          title: "Sincronizado a la muestra",
          body: "El juego va con el reloj del audio y juzga cada toque en el momento en que tu dedo tocó la pantalla, no cuando se dibujó el siguiente fotograma.",
        },
        ads: {
          title: "Anuncios que no estorban",
          body: "Ninguno en tus primeras partidas, nunca durante una y sin banners. Después puede salir de vez en cuando un anuncio corto al salir de la pantalla de resultados, y una suscripción No Ads los desactiva.",
        },
        fair: {
          title: "Clasificaciones de fiar",
          body: "Nuestro servidor repite cada partida toque a toque antes de clasificarla, así que la puntuación de la tabla es la que se jugó de verdad.",
        },
        save: {
          title: "Tu progreso, a salvo",
          body: "El progreso se guarda desde tu primera partida con una cuenta anónima. Inicia sesión con Google o Apple para llevártelo a otro móvil.",
        },
        downloads: {
          title: "Niveles nuevos sin actualizar",
          body: "Los niveles nuevos se descargan la primera vez que los juegas y luego se quedan en tu móvil. Puedes borrarlos desde Settings cuando necesites espacio.",
        },
      },
    },
    faq: {
      title: rich("Las respuestas ", { hl: "cortas." }),
      body: rich(
        "Las largas, y las que tratan de compras y cuentas, están en la ",
        { link: "página de ayuda", href: "/support" },
        "."
      ),
      items: [
        {
          q: "¿Cuesta algo?",
          a: `No. ${beatBash.name} es gratis, y todos los niveles se pueden jugar sin gastar nada. Puedes comprar gemas para aspectos de cubo, un Starter Bundle o una suscripción que quita los anuncios.`,
        },
        {
          q: "¿Tiene anuncios?",
          a: "Sí, con delicadeza. Ninguno en tus primeras partidas, nunca durante una partida y sin banners. Después, puede salir de vez en cuando un anuncio corto al salir de la pantalla de resultados. La suscripción No Ads, o los 30 días sin anuncios del Starter Bundle, los quitan.",
        },
        {
          q: "¿Debería usar auriculares?",
          a: "Ayuda. Cada aterrizaje toca una nota a tiempo con la canción, y el juego tiene en cuenta el retardo de audio de tu propio móvil, pero los auriculares Bluetooth añaden un retardo propio que ningún juego puede ver. Los auriculares con cable o el altavoz del móvil son lo más preciso.",
        },
        {
          q: "¿Necesito una cuenta o conexión?",
          a: "Cuenta, no: una anónima guarda una copia de tu progreso, y puedes iniciar sesión con Google o Apple para jugar en otro dispositivo. Los niveles que vienen con la app se juegan sin conexión; un nivel nuevo necesita conexión una vez, para descargarse. Las clasificaciones también la necesitan.",
        },
        {
          q: "¿Funcionará en mi móvil?",
          a: "Necesita Android 8.0 o iOS 15.",
        },
        {
          q: "¿Es apto para niños?",
          a: "Está hecho para todos los públicos. No hay chat ni mensajes. Lo único que otros jugadores pueden ver es tu apodo, tus puntuaciones y las insignias y el título que lleves en las clasificaciones.",
        },
      ],
    },
    getIt: {
      kicker: "Consigue el juego",
      free: "Gratis en Android.",
    },
  },
};

export default es;

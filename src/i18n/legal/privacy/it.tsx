import Link from "next/link";
import { Summary } from "@/components/SiteChrome";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.it.mail;
const label = gameTextFor("it").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of privacy/en.tsx. Where the two differ, the English text applies. */
const doc: LegalDoc = {
  title: "Informativa sulla privacy",
  description: `Come ${site.company}, ${game} e ${bb} trattano i tuoi dati, in parole semplici.`,
  intro: `Qui spieghiamo cosa raccolgono su di te i nostri giochi, ${game} e ${bb}, e questo sito, perché, e cosa puoi fare al riguardo.`,
  Body: () => (
    <>
      <Summary>
        <p className="mb-2">
          Puoi giocare a tutto {game} senza darci il tuo nome, il tuo indirizzo email o
          qualsiasi altra informazione su di te. Viene creato un account anonimo perché i tuoi
          progressi si possano salvare e ripristinare. Identifica un salvataggio, non una
          persona.
        </p>
        <p className="mb-2">
          Mostriamo pubblicità solo quando scegli di guardarne una, e la forniscono terze parti
          che possono usare un identificativo pubblicitario. Nell&rsquo;UE e nel Regno Unito ti
          viene chiesto prima, e puoi cambiare la tua risposta in qualsiasi momento dalla
          schermata delle impostazioni.
        </p>
        <p>
          Non vendiamo i tuoi dati. Non ci interessa chi sei, solo che il gioco funzioni.
        </p>
        <p className="mt-2">
          Lo stesso vale per {bb}: nessun nome, nessun indirizzo email, solo un account anonimo
          per i tuoi salvataggi, e un nickname nelle classifiche se ne scegli uno. {bb} mostra
          anche pubblicità tra una partita e l&rsquo;altra.
        </p>

      </Summary>

      <h2 id="who-we-are">Chi siamo</h2>
      <p>
        {game} è pubblicato da {site.entity}, che opera come {site.company}, con sede a{" "}
        {site.address}, lo stesso editore indicato nella scheda dello store. Ai fini del
        Regolamento generale sulla protezione dei dati dell&rsquo;UE e del Regno Unito, siamo
        il titolare del trattamento delle informazioni descritte qui. Puoi scriverci a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        Questa informativa riguarda {game} e {bb} su Android e iOS, e questo sito. Entrambi i
        giochi sono pubblicati da {site.entity}, con il nome {site.company}. Sono app separate,
        con account e salvataggi separati: tra loro non viene condiviso nulla. Ciò che ogni
        gioco raccoglie è nella sua tabella, prima {game} e poi{" "}
        <a href="#beat-bash">{bb}</a>; tutto il resto di questa informativa vale per
        entrambi.
      </p>

      <h2 id="what-we-collect">Cosa raccogliamo, e perché</h2>
      <p>
        Abbiamo cercato di essere precisi invece di sembrare esaustivi. Se qualcosa non è in
        questa tabella, il gioco non lo raccoglie.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Cosa</th>
              <th>Perché</th>
              <th>Quando</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Un identificativo di account anonimo</strong>, generato da Firebase
                Authentication
              </td>
              <td>
                Perché i tuoi progressi si salvino sui nostri server e si ripristinino su un
                nuovo dispositivo. È una stringa casuale. Non è collegata al tuo nome, alla tua
                email o al tuo numero di telefono, a meno che tu non scelga di collegare un
                account di accesso.
              </td>
              <td>Primo avvio</td>
            </tr>
            <tr>
              <td>
                <strong>I tuoi progressi di gioco</strong>: quali assedi hai completato e con
                quante stelle, la tua ondata migliore nella Veglia Infinita, le tue monete,
                gemme, cuori e indizi, le torrette, lo zaino e i compagni che possiedi, la
                disposizione del tuo regno e le terre su cui sorge, la tua serie giornaliera e le
                tue impostazioni
              </td>
              <td>
                Perché il gioco riprenda da dove avevi lasciato e gli stessi progressi compaiano
                sugli altri tuoi dispositivi.
              </td>
              <td>Mentre giochi</td>
            </tr>
            <tr>
              <td>
                <strong>Una scheda pubblica del regno</strong>: il nome da custode che hai
                scelto, il compagno che usi come avatar, il tuo livello da custode, il punteggio
                e le stelle del tuo regno e la tua lega
              </td>
              <td>
                Perché gli altri giocatori ti vedano in classifica e visitino il tuo regno. È
                l&rsquo;unica informazione che gli altri giocatori possono vedere. Puoi
                disattivarla in qualsiasi momento dalla scheda Profilo, e la tua scheda viene
                ritirata.
              </td>
              <td>Finché la classifica è attiva</td>
            </tr>
            <tr>
              <td>
                <strong>Il nome da custode che scegli</strong>, conservato come prenotazione
                perché due giocatori non possano prendere lo stesso
              </td>
              <td>
                Per mantenere i nomi unici. Il nome lo scegli tu; non usare il tuo vero nome se
                preferisci che non sia pubblico.
              </td>
              <td>Se imposti un nome</td>
            </tr>
            <tr>
              <td>
                <strong>Un accesso collegato</strong>: un identificativo di Apple o Google, e
                quello che quel fornitore ci trasmette, che può includere il tuo indirizzo email
              </td>
              <td>
                Solo se scegli di collegare un account perché i tuoi progressi sopravvivano alla
                perdita del dispositivo. Non riceviamo mai la tua password.
              </td>
              <td>Solo se colleghi un account</td>
            </tr>
            <tr>
              <td>
                <strong>Registri degli acquisti</strong>: l&rsquo;identificativo della
                transazione dello store e cosa è stato acquistato
              </td>
              <td>
                Per confermare un acquisto con Apple o Google e darti quello che hai pagato, una
                volta sola. <strong>Non vediamo mai i dati della tua carta</strong>. Il
                pagamento avviene nello store, non nel gioco.
              </td>
              <td>Se acquisti qualcosa</td>
            </tr>
            <tr>
              <td>
                <strong>Identificativi pubblicitari e dati collegati</strong>, gestiti dai nostri
                partner pubblicitari
              </td>
              <td>
                Per mostrare le pubblicità che scegli di guardare, e per pagare il fatto che il
                gioco sia gratis. Vedi <a href="#advertising">Pubblicità</a> più sotto.
              </td>
              <td>Quando guardi una pubblicità</td>
            </tr>
            <tr>
              <td>
                <strong>Statistiche di gioco</strong>: eventi come un assedio iniziato, vinto o
                perso, una torretta comprata, un forziere aperto o un acquisto completato, con un
                identificativo del dispositivo
              </td>
              <td>
                Per vedere dove i giocatori si bloccano e quali parti del gioco non funzionano.
                Gestite da Google Analytics per Firebase. Vedi{" "}
                <a href="#analytics">Statistiche e attribuzione</a> più sotto.
              </td>
              <td>Mentre giochi, con il tuo consenso quando richiesto</td>
            </tr>
            <tr>
              <td>
                <strong>Attribuzione dell&rsquo;installazione</strong>: quale pubblicità o link,
                se c&rsquo;è stato, ti ha portato a installare il gioco, e la conferma degli
                acquisti che fai
              </td>
              <td>
                Per sapere quale nostra pubblicità vale la pena pagare. Gestita da AppsFlyer.
              </td>
              <td>Una volta, dopo che la scelta sul consenso è nota</td>
            </tr>
            <tr>
              <td>
                <strong>Una segnalazione che invii</strong> sul nome da custode di un altro
                giocatore
              </td>
              <td>
                Per poter esaminare il nome e, se serve, sostituirlo. La segnalazione registra
                quale account l&rsquo;ha inviata, perché non si possano falsificare.
              </td>
              <td>Solo se segnali un nome</td>
            </tr>
            <tr>
              <td>
                <strong>Informazioni tecniche di base</strong>: modello del dispositivo,
                versione del sistema operativo, lingua e diagnostica degli errori
              </td>
              <td>
                Per capire perché qualcosa si è bloccato o una schermata è stata disegnata male
                su un dispositivo che non abbiamo.
              </td>
              <td>Quando serve</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="beat-bash">Cosa raccoglie {bb}, e perché</h2>
      <p>
        {bb} è costruito allo stesso modo. I suoi dati sono in un progetto Firebase a parte,
        separato da quello di {game}, e conservati nell&rsquo;Unione europea. Se qualcosa non
        è in questa tabella, {bb} non lo raccoglie.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Cosa</th>
              <th>Perché</th>
              <th>Quando</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Un identificativo di account anonimo</strong>, generato da Firebase
                Authentication
              </td>
              <td>
                Per salvare i tuoi progressi dalla prima partita e ripristinarli su un nuovo
                dispositivo. È una stringa casuale, collegata a te solo se colleghi un accesso.
              </td>
              <td>La prima volta che il gioco è online</td>
            </tr>
            <tr>
              <td>
                <strong>I tuoi progressi</strong>: il tuo miglior punteggio, voto, precisione,
                combo e colpi Flawless su ogni livello, le tue gemme (gli acquisti e le
                ricompense che le hanno aggiunte, e le skin che hai sbloccato con esse), la skin
                che indossi, il tempo senza pubblicità, da dove riprendere e le impostazioni
              </td>
              <td>
                Perché il gioco riprenda da dove avevi lasciato, e per unire i progressi di più
                dispositivi senza perderne nessuno.
              </td>
              <td>Mentre giochi</td>
            </tr>
            <tr>
              <td>
                <strong>Le tue partite</strong>: per ogni partita di almeno 16 tocchi, il
                livello, il punteggio mostrato dal gioco e i tempi esatti dei tuoi tocchi; per
                la tua partita migliore in ogni classifica, quei tocchi vengono conservati
              </td>
              <td>
                Il nostro server rigioca ogni partita a partire dai suoi tocchi prima di
                metterla in classifica o di contarla per un obiettivo, così le classifiche
                mostrano solo punteggi giocati davvero. Le partite giocate offline aspettano sul
                tuo telefono finché non è online.
              </td>
              <td>Dopo ogni partita, quando sei online</td>
            </tr>
            <tr>
              <td>
                <strong>Un profilo pubblico del giocatore</strong>: il tuo nickname (o un nome
                generato dal tuo identificativo di account se non ne hai scelto uno), i tuoi
                punteggi e le tue posizioni in classifica, il distintivo e il titolo che
                sfoggi, i distintivi e i titoli che hai guadagnato, la tua combo migliore, il
                numero di colpi Flawless, il tempo più alto raggiunto, il numero di partite, il
                miglior piazzamento in lega, le settimane in classifica e il tempo di gioco
                arrotondato all&rsquo;ora
              </td>
              <td>
                Perché gli altri giocatori possano vederti nelle classifiche e aprire il tuo
                profilo da lì. Sono le uniche informazioni che gli altri giocatori possono
                vedere. Se preferisci non comparire nelle classifiche, scrivici e ti toglieremo.
              </td>
              <td>Quando hai una partita in classifica</td>
            </tr>
            <tr>
              <td>
                <strong>Il nickname che scegli</strong>, conservato come prenotazione perché due
                giocatori non possano avere lo stesso
              </td>
              <td>
                Per mantenere i nomi unici e filtrare quelli offensivi o che si spacciano per
                qualcun altro. Il nome lo scegli tu; per favore non usare il tuo vero nome se
                preferisci che non sia pubblico.
              </td>
              <td>Se imposti un nickname</td>
            </tr>
            <tr>
              <td>
                <strong>Il registro dei tuoi obiettivi</strong>: i totali delle tue partite
                rigiocate (come colpi Flawless, combo migliore e tempo di gioco), i tuoi
                risultati migliori su ogni livello, le missioni di questa settimana, la tua
                divisione in lega, i distintivi e i titoli che hai sbloccato e quando, e brevi
                impronte delle tue ultime partite
              </td>
              <td>
                Perché il nostro server possa assegnare distintivi, titoli, missioni e
                ricompense della lega, e perché la stessa partita non venga mai contata due
                volte. È conservato solo sul nostro server.
              </td>
              <td>Man mano che le tue partite vengono contate</td>
            </tr>
            <tr>
              <td>
                <strong>Un accesso collegato</strong>: un identificativo di Google o Apple e ciò
                che quel servizio ci trasmette, che può includere il tuo nome e il tuo indirizzo
                email
              </td>
              <td>
                Solo se scegli di accedere, così i progressi ti seguono su un altro dispositivo.
                Non riceviamo mai la tua password.
              </td>
              <td>Solo se accedi</td>
            </tr>
            <tr>
              <td>
                <strong>Le ricevute d&rsquo;acquisto</strong>: l&rsquo;identificativo
                dell&rsquo;ordine dello store e cosa è stato acquistato (un pacchetto di gemme,
                lo Starter Bundle o l&rsquo;abbonamento No Ads)
              </td>
              <td>
                Per darti una sola volta ciò che hai pagato, su ogni dispositivo su cui giochi,
                e sapere se un abbonamento è attivo.{" "}
                <strong>Non vediamo mai i dati della tua carta</strong>.
              </td>
              <td>Se acquisti qualcosa</td>
            </tr>
            <tr>
              <td>
                <strong>Identificativi pubblicitari e dati collegati</strong>, gestiti da Google
                AdMob
              </td>
              <td>
                Per mostrare la pubblicità tra una partita e l&rsquo;altra. Vedi{" "}
                <a href="#advertising">Pubblicità</a> più sotto.
              </td>
              <td>Quando viene richiesta una pubblicità</td>
            </tr>
            <tr>
              <td>
                <strong>Statistiche di gioco</strong>: eventi come un livello iniziato e
                finito (con punteggio, voto, precisione e tempo impiegato), un livello
                scaricato, una pubblicità mostrata, una skin indossata, un obiettivo sbloccato o
                un promemoria aperto, con un identificativo del dispositivo e il tuo
                identificativo di account
              </td>
              <td>
                Per capire quali livelli sono troppo difficili e cosa non funziona. Gestite da
                Google Analytics for Firebase, con le funzioni pubblicitarie disattivate. Vedi{" "}
                <a href="#analytics">Statistiche</a> più sotto.
              </td>
              <td>Mentre giochi, con il tuo consenso dove è richiesto</td>
            </tr>
            <tr>
              <td>
                <strong>Rapporti sugli arresti anomali</strong>: modello del dispositivo,
                versione del sistema, lo stato dell&rsquo;app al momento del crash e il tuo
                identificativo di account
              </td>
              <td>Per trovare e correggere i crash. Gestiti da Firebase Crashlytics.</td>
              <td>Se il gioco va in crash</td>
            </tr>
            <tr>
              <td>
                <strong>Un controllo di integrità dell&rsquo;app</strong>: un token di Google
                Play Integrity (Android) o Apple DeviceCheck (iOS) che conferma che una
                richiesta arriva dall&rsquo;app originale su un dispositivo reale
              </td>
              <td>
                Per tenere script e app modificate fuori dalle classifiche. Gestito da Firebase
                App Check; non ci dice nulla di te.
              </td>
              <td>Quando il gioco comunica con il nostro server</td>
            </tr>
            <tr>
              <td>
                <strong>Un identificativo di installazione Firebase</strong>, usato per
                scaricare le impostazioni del gioco
              </td>
              <td>
                Per poter regolare cose come la frequenza della pubblicità senza pubblicare una
                nuova versione dell&rsquo;app. Gestito da Firebase Remote Config.
              </td>
              <td>Di tanto in tanto, quando sei online</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Alcune cose {bb} le tiene solo sul tuo telefono e non ce le invia mai: come è stata
        dosata la pubblicità per te, le impostazioni dei promemoria, se il gioco ti ha già
        chiesto una recensione nello store, e le tue scelte sul consenso (conservate dal modulo
        di consenso di Google). I promemoria li programma il telefono stesso: non c&rsquo;è
        nessun server di notifiche push e nessun token di notifica. {bb} non usa
        l&rsquo;attribuzione delle installazioni, non chiede a iOS il permesso di tracciarti e
        non raccoglie nulla di quanto elencato più sotto in &laquo;cosa non raccogliamo di
        proposito&raquo;.
      </p>

      <h3>Cosa non raccogliamo, di proposito</h3>
      <ul>
        <li>
          Il tuo nome, a meno che tu non lo scriva come nome da custode in {game} o come
          nickname in {bb}, o che un servizio di accesso ce lo trasmetta.
        </li>
        <li>Il tuo indirizzo email, a meno che tu non ci scriva o colleghi un account di accesso.</li>
        <li>I tuoi contatti, foto, microfono, fotocamera o posizione precisa.</li>
        <li>I dati della tua carta di pagamento. Non arrivano mai a noi.</li>
        <li>Messaggi. Non c&rsquo;è chat, né alcun modo per i giocatori di contattarsi.</li>
      </ul>

      <h2 id="legal-bases">Le nostre basi giuridiche (Regno Unito e UE)</h2>
      <ul>
        <li>
          <strong>Esecuzione di un contratto</strong>: salvare e ripristinare i tuoi progressi e
          onorare un acquisto. Senza questo il gioco non funziona.
        </li>
        <li>
          <strong>Consenso</strong>: pubblicità personalizzata, statistiche di gioco e
          attribuzione delle installazioni quando la legge richiede il consenso, e la presenza
          nella classifica pubblica. Tutto questo è facoltativo e tutto si può revocare.
        </li>
        <li>
          <strong>Legittimo interesse</strong>: far funzionare i giochi, diagnosticare i
          blocchi, capire quali livelli sono troppo difficili, mostrare le classifiche e i
          profili dei giocatori di {bb}, esaminare e filtrare i nomi, verificare le partite prima
          di metterle in classifica, e prevenire frodi e abusi dell&rsquo;economia di gioco.
        </li>
        <li>
          <strong>Obbligo legale</strong>: conservare i registri degli acquisti per fini fiscali
          e contabili.
        </li>
      </ul>

      <h2 id="advertising">Pubblicità</h2>
      <p>
        Il gioco è gratis, e la pubblicità è ciò che lo paga. La pubblicità è facoltativa nel
        senso che conta: niente pubblicità tra i livelli e niente banner. Ogni pubblicità in{" "}
        {game} è una che scegli di guardare in cambio di cuori, monete o un indizio, e ogni tipo
        ha un limite giornaliero.
      </p>
      <p>
        La pubblicità è fornita da <strong>Unity LevelPlay</strong> (ironSource) come
        piattaforma di mediazione e dalle reti pubblicitarie con cui lavora, che attualmente
        includono <strong>Unity Ads</strong> e <strong>Google AdMob</strong>. Questi partner
        sono titolari autonomi dei dati che raccolgono e hanno le proprie informative:
      </p>
      <ul>
        <li>
          <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy" rel="noopener noreferrer" target="_blank">
            Unity: informativa sulla privacy per giocatori e utenti delle app
          </a>
        </li>
        <li>
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
            Google: come Google utilizza le informazioni di siti o app che utilizzano i suoi
            servizi
          </a>
        </li>
      </ul>

      <h3>In {bb}</h3>
      <p>
        Nessuna pubblicità nelle tue prime sei partite, mai durante una partita e niente
        banner. Dopo, può comparire una pubblicità a schermo intero quando esci dalla schermata
        dei risultati di una partita durata almeno 40 secondi: mai più di una ogni 90 secondi,
        di solito una ogni due o tre partite, e meno dopo una serie di partite andate male o
        dopo che hai comprato qualcosa. L&rsquo;abbonamento No Ads, e i giorni senza
        pubblicità dello Starter Bundle, la disattivano. La frequenza della pubblicità è
        regolata a distanza e conservata sul tuo telefono; non ci viene inviata.
      </p>
      <p>
        La pubblicità di {bb} è fornita solo da <strong>Google AdMob</strong>, titolare
        autonomo dei dati che raccoglie (vedi l&rsquo;informativa di Google qui sopra). Su
        Android, AdMob può usare l&rsquo;ID pubblicità del dispositivo, che puoi reimpostare o
        eliminare nelle impostazioni di Android. {bb} non chiede a iOS il permesso di
        tracciamento, quindi su iOS l&rsquo;identificativo pubblicitario non gli è disponibile.
      </p>
      <p>
        Nello SEE e nel Regno Unito anche {bb} ti chiede prima il consenso, con un modulo
        certificato da Google. Puoi cambiare la tua risposta in qualsiasi momento da{" "}
        <strong>Settings</strong> (Impostazioni) › <strong>Ad privacy choices</strong>; il
        pulsante compare ovunque la legge lo richieda. In {bb}, lo stesso modulo riguarda anche
        le statistiche (vedi più sotto).
      </p>

      <h3>La tua scelta, e come cambiarla</h3>
      <p>
        Se ti trovi nello Spazio economico europeo o nel Regno Unito, ti viene chiesto prima di
        qualsiasi pubblicità personalizzata, con un modulo di consenso certificato da Google. Se
        rifiuti, vedrai comunque pubblicità e riceverai comunque le ricompense per averle
        guardate. Semplicemente non si baseranno su un tuo profilo.
      </p>
      <p>
        Puoi cambiare la tua risposta in qualsiasi momento: apri le{" "}
        <strong>Impostazioni</strong> (l&rsquo;icona dell&rsquo;ingranaggio nella schermata
        Home o Profilo) e scegli <strong>{label.privacyChoices}</strong>.
      </p>
      <p>
        Su iOS, ti viene chiesto a parte se l&rsquo;app può usare l&rsquo;identificativo
        pubblicitario del dispositivo. Quella risposta appartiene al sistema operativo e si può
        cambiare in <strong>Impostazioni di iOS › Privacy e sicurezza › Tracciamento</strong>.
      </p>

      <h2 id="analytics">Statistiche e attribuzione</h2>
      <p>
        Usiamo <strong>Google Analytics per Firebase</strong> per registrare eventi di gioco,
        come un assedio iniziato o un forziere aperto, così da vedere dove i giocatori fanno
        fatica e cosa non funziona. Quando è richiesto il consenso, questi eventi vengono
        registrati solo dopo che l&rsquo;hai dato.
      </p>
      <p>
        Usiamo <strong>AppsFlyer</strong> per sapere quale pubblicità o link, se c&rsquo;è
        stato, ha portato a un&rsquo;installazione, e per confermare gli acquisti. AppsFlyer
        viene avviato solo dopo che la tua scelta sul consenso è nota, e se non hai accettato la
        personalizzazione funziona in modalità anonimizzata. La sua informativa è su{" "}
        <a href="https://www.appsflyer.com/legal/services-privacy-policy/" rel="noopener noreferrer" target="_blank">
          appsflyer.com
        </a>
        .
      </p>

      <p>
        In {bb}, eventi come un livello finito vengono registrati allo stesso scopo, ma le
        statistiche restano spente finché il gioco non conosce la tua scelta:
        nell&rsquo;UE e nel Regno Unito partono solo se accetti, nel modulo di consenso di
        Google, che le informazioni vengano archiviate sul tuo dispositivo e usate per
        misurare i contenuti e a fini statistici; se non accetti, non viene inviato nulla. In{" "}
        {bb}, Google Analytics for Firebase non usa mai l&rsquo;archiviazione né la
        personalizzazione pubblicitarie: questi segnali sono disattivati nel gioco, e gli
        eventi servono solo a misurare. {bb} usa anche <strong>Firebase Crashlytics</strong>{" "}
        per ricevere un rapporto quando il gioco va in crash, così possiamo correggerlo; i
        rapporti sui crash non vengono usati per nient&rsquo;altro. AppsFlyer è usato solo in{" "}
        {game}.
      </p>

      <h2 id="sharing">Con chi condividiamo i tuoi dati</h2>
      <p>Ci affidiamo a pochi fornitori, ognuno per un compito:</p>
      <ul>
        <li>
          <strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud Functions,
          Analytics, Crashlytics, App Check, Remote Config): gli account anonimi, i progressi
          salvati, le classifiche di entrambi i giochi, le verifiche delle partite e gli
          obiettivi di {bb}, e i rapporti sui crash. I salvataggi sono conservati
          nell&rsquo;Unione europea, in un progetto separato per ciascun gioco.
        </li>
        <li>
          <strong>Apple e Google</strong>: distribuzione dell&rsquo;app, accesso se lo scegli,
          pagamenti e verifica degli acquisti.
        </li>
        <li>
          <strong>Unity LevelPlay e le sue reti pubblicitarie</strong>: pubblicità, come
          descritto sopra.
        </li>
        <li>
          <strong>AppsFlyer</strong>: attribuzione delle installazioni, come descritto sopra.
        </li>
        <li>
          <strong>Google AdMob</strong>: la pubblicità in {bb}, come descritto sopra.
        </li>
        <li>
          <strong>Upstash</strong>: conserva l&rsquo;indice delle posizioni nelle classifiche di{" "}
          {bb} (il tuo identificativo di account, i punteggi, il nickname e il distintivo e il
          titolo che sfoggi) su server a Francoforte, in Germania. Le partite stesse sono
          conservate in Firebase.
        </li>
        <li>
          <strong>Cloudflare</strong>: distribuisce i livelli e le skin del cubo che scarichi in{" "}
          {bb}. Come
          ogni server, vede il tuo indirizzo IP per inviarti i file; non riceve il tuo
          account né i tuoi salvataggi.
        </li>
        <li>
          <strong>Firebase Crashlytics</strong>: i rapporti sui crash di {bb}. I salvataggi di{" "}
          {bb} sono in un progetto Firebase separato, anch&rsquo;esso nell&rsquo;UE.
        </li>
      </ul>
      <p>
        Non vendiamo informazioni personali e non le condividiamo per pubblicità
        comportamentale tra contesti diversi, oltre a quello che fanno con il tuo consenso i
        partner pubblicitari indicati sopra.
      </p>

      <h2 id="transfers">Trasferimenti internazionali</h2>
      <p>
        I salvataggi sono conservati nell&rsquo;Unione europea. Alcuni dei nostri fornitori
        hanno sede negli Stati Uniti e possono trattare dati lì, sulla base delle clausole
        contrattuali tipo della Commissione europea, del quadro UE-USA per la protezione dei
        dati o di una garanzia equivalente.
      </p>

      <h2 id="retention">Per quanto tempo li conserviamo</h2>
      <ul>
        <li>
          <strong>Progressi salvati</strong>: finché l&rsquo;account è in uso, e fino a 24 mesi
          dopo che diventa inattivo, dopodiché possono essere cancellati.
        </li>
        <li>
          <strong>La tua scheda pubblica del regno</strong>: finché non la nascondi o cancelli i
          tuoi dati, a seconda di cosa avviene prima. Le classifiche vengono ricostruite ogni
          notte, quindi una scheda nascosta ne esce entro un giorno.
        </li>
        <li>
          <strong>Registri degli acquisti</strong>: per il tempo richiesto dalla normativa
          fiscale e contabile, in genere sette anni, e per il tempo necessario a impedire che una
          ricevuta venga riscattata due volte. Sopravvivono alla cancellazione dei tuoi dati di
          gioco, perché non ci è permesso distruggerli.
        </li>
        <li>
          <strong>Segnalazioni che invii</strong> sui nomi di altri giocatori: finché esiste
          l&rsquo;account segnalato, per poter dimostrare che l&rsquo;esame è avvenuto.
        </li>
        <li>
          <strong>Classifiche, profilo e obiettivi di {bb}</strong>: la tua partita migliore in
          ogni classifica, il tuo nickname e il registro dei tuoi obiettivi sono conservati
          finché esiste il tuo account. Le classifiche settimanali sono conservate per quattro
          settimane dopo la fine della loro settimana.
        </li>
        <li>
          <strong>Rapporti sui crash</strong> ({bb}): 90 giorni.
        </li>
      </ul>

      <h2 id="rights">I tuoi diritti</h2>
      <p>
        Se ti si applica il GDPR dell&rsquo;UE o del Regno Unito, hai il diritto di chiedere una
        copia dei tuoi dati, di farli correggere, di farli cancellare, di limitarne o opporti al
        loro uso e di revocare il consenso dato. Diritti simili esistono in base al California
        Consumer Privacy Act e ad altre leggi.
      </p>
      <p>
        Le strade più rapide sono nel gioco stesso: l&rsquo;uscita dalla classifica è nella
        scheda Profilo, la scelta sulla pubblicità nelle Impostazioni e la cancellazione
        dell&rsquo;account nella scheda Profilo. Per qualsiasi altra cosa, o per cancellare
        tutto, vedi{" "}
        <Link href={localePath("it", "/delete-account")}>come eliminare i tuoi dati</Link> o
        scrivi a <a href={mailto(mail.privacy)}>{site.email}</a>. Rispondiamo entro 30 giorni.
      </p>
      <p>
        Poiché gli account sono anonimi per impostazione predefinita, potremmo chiederti di
        dimostrare quale account è tuo prima di dare seguito a una richiesta, di solito
        inviandola dall&rsquo;indirizzo di un accesso collegato o comunicandoci
        l&rsquo;identificativo dell&rsquo;account mostrato nel gioco.
      </p>
      <p>
        Se pensi che abbiamo trattato male i tuoi dati, puoi presentare reclamo
        all&rsquo;autorità per la protezione dei dati del tuo paese.
      </p>

      <p>
        In {bb}, la scelta sulla pubblicità (<strong>Ad privacy choices</strong>) e{" "}
        <strong>Delete account</strong> (elimina account) sono entrambi in{" "}
        <strong>Settings</strong>, e il nickname si cambia dal tasto del profilo nel menu
        principale.
      </p>

      <h2 id="children">Minori</h2>
      <p>
        {game} è un gioco per tutti. Non è rivolto ai minori di 13 anni e non è registrato come
        app per bambini presso i nostri partner pubblicitari. Non raccogliamo consapevolmente
        informazioni personali di minori di 13 anni. Se ritieni che un minore ci abbia dato
        informazioni, scrivi a <a href={mailto(mail.child)}>{site.email}</a> e le
        cancelleremo.
      </p>

      <p>
        Lo stesso vale per {bb}: un gioco per tutti, non rivolto ai minori di 13 anni e non
        registrato come app per bambini presso i nostri partner pubblicitari.
      </p>

      <h2 id="youtube">Il nostro strumento di pubblicazione su YouTube</h2>
      <p>Oltre ai giochi, usiamo uno strumento interno, BB Studio, per pubblicare brevi video realizzati da noi su un canale YouTube di nostra proprietà e per vedere come vanno. BB Studio utilizza i servizi API di YouTube. Lo usa solo il nostro team, accede solo al nostro canale e non è offerto a nessun altro.</p>
      <p>Tramite la YouTube Data API e la YouTube Analytics API accede solo ai video di quel canale e alle loro statistiche (visualizzazioni, tempo di visualizzazione, Mi piace, numero di commenti e condivisioni, iscritti acquisiti). Usiamo questi numeri solo per decidere quali video realizzare. Restano sul nostro computer e li aggiorniamo o eliminiamo entro 30 giorni.</p>
      <p>Non accede, raccoglie né conserva informazioni su altri utenti o canali YouTube e non condivide dati di YouTube con nessuno.</p>
      <p>L’uso di YouTube tramite questo strumento è soggetto ai Termini di servizio di YouTube (<a href="https://www.youtube.com/t/terms">https://www.youtube.com/t/terms</a>) e alle Norme sulla privacy di Google (<a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a>). Il proprietario del canale può revocare l’accesso dello strumento in qualsiasi momento dalle impostazioni di sicurezza di Google: <a href="https://security.google.com/settings/security/permissions">https://security.google.com/settings/security/permissions</a>.</p>

      <h2 id="tiktok">Il nostro strumento di pubblicazione su TikTok</h2>
      <p>BB Studio, lo stesso strumento interno, pubblica anche i nostri brevi video su un account TikTok di nostra proprietà, tramite Login Kit, Content Posting API e Display API di TikTok. Lo usa solo il nostro team e accede solo al nostro account.</p>
      <p>Accede al profilo di base di quell’account (per confermare che è nostro), pubblica video realizzati da noi e legge le statistiche pubbliche di quei video (visualizzazioni, Mi piace, commenti, condivisioni). Usiamo questi numeri solo per decidere quali video realizzare. Restano sul nostro computer e li aggiorniamo o eliminiamo entro 30 giorni.</p>
      <p>Non accede a informazioni su altri utenti di TikTok e non condivide dati di TikTok con nessuno.</p>
      <p>L’uso di TikTok tramite questo strumento è soggetto ai Termini di servizio (<a href="https://www.tiktok.com/legal/terms-of-service">https://www.tiktok.com/legal/terms-of-service</a>) e all’Informativa sulla privacy (<a href="https://www.tiktok.com/legal/privacy-policy">https://www.tiktok.com/legal/privacy-policy</a>) di TikTok. Il titolare dell’account può rimuovere l’accesso dello strumento in qualsiasi momento nell’app TikTok: Impostazioni e privacy › Sicurezza e autorizzazioni › App e servizi.</p>

      <h2 id="this-website">Questo sito</h2>
      <p>
        Questo sito è statico. Non imposta cookie, non usa strumenti di statistica e non ti
        traccia. L&rsquo;unica cosa che sa di te è quello che il tuo browser comunica al nostro
        hosting per inviarti la pagina. Se scegli una lingua, o chiudi il suggerimento di una
        lingua, il tuo browser lo ricorda finché la scheda resta aperta; resta sul tuo
        dispositivo e non ci viene mai inviato.
      </p>

      <h2 id="changes">Modifiche</h2>
      <p>
        Se modifichiamo questa informativa aggiorneremo la data in alto, e per qualsiasi cambio
        importante lo diremo nel gioco prima che entri in vigore.
      </p>
      <p>
        Questa informativa è pubblicata anche in altre lingue. Sono traduzioni di questo testo
        inglese, e se una differisce da esso, vale il testo inglese.
      </p>

      <h2 id="contact">Contatti</h2>
      <p>
        {site.entity}, che opera come {site.company}
        <br />
        {site.address}
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </>
  ),
};

export default doc;

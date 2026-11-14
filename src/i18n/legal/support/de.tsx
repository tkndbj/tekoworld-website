import Link from "next/link";
import { Question } from "@/components/Question";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.de.mail;
const label = gameTextFor("de").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of support/en.tsx. Button names are the game's own German labels. */
const doc: LegalDoc = {
  title: "Hilfe",
  description: `Hilfe zu ${game} und ${bb}: verlorener Fortschritt, Käufe, Timing, Werbung und Konten.`,
  intro: `Funktioniert etwas in ${game} oder ${bb} nicht? Schreib uns. Ein echter Mensch liest es.`,
  Body: () => (
    <>
      <p className="not-prose mb-10">
        <a href={mailto(mail.support)} className="btn btn-fire">
          E-Mail an {site.email}
        </a>
      </p>

      <p>
        Wir antworten meist innerhalb von ein, zwei Tagen. Es hilft enorm, wenn du deine{" "}
        <strong>Konto-ID</strong> (Profil-Tab, Konto-Karte), dein Gerätemodell und das, was du
        erwartet hast, mitschickst.
      </p>

      <h2>Häufige Fragen</h2>

      <div className="not-prose">
        <Question q="Mein Fortschritt ist nach der Neuinstallation weg.">
          <p>
            Wenn du nie ein Apple- oder Google-Konto verknüpft hast, hing das Königreich an
            einem anonymen Konto auf diesem Gerät, und eine Neuinstallation kann es
            zurücklassen. Öffne den Tab <strong>Profil</strong> und melde dich mit Google oder
            Apple an. Genau das sorgt dafür, dass dein Fortschritt künftig ein verlorenes oder
            zurückgesetztes Gerät übersteht.
          </p>
          <p>
            Wenn du eines <em>verknüpft</em> hast, melde dich beim selben Anbieter an, dann
            sollte dein Königreich zurückkommen. Falls nicht, schreib uns mit der Adresse, mit
            der du dich anmeldest.
          </p>
        </Question>

        <Question q="Ich habe etwas bezahlt und es nicht erhalten.">
          <p>
            Öffne das Spiel zuerst noch einmal mit Internetverbindung. Unvollständige Käufe
            werden beim Start automatisch erneut ausgeliefert, und ein Kauf, der durch einen
            Absturz oder einen Verbindungsabbruch unterbrochen wurde, erledigt sich so meist von
            selbst. Die Schaltfläche <strong>{label.restorePurchases}</strong> im Shop macht
            dasselbe auf Wunsch.
          </p>
          <p>
            Wenn es immer noch nicht angekommen ist, schreib uns mit dem Store-Beleg oder der
            Bestellnummer, und wir klären es direkt. Das geht schneller als eine Erstattung.
          </p>
        </Question>

        <Question q="Wie bekomme ich eine Erstattung?">
          <p>
            Erstattungen laufen über Apple und Google, nicht über uns. Wir können keine in ihrem
            Namen veranlassen. Nutze das Erstattungsverfahren des Stores über deinen
            Kaufverlauf.
          </p>
          <p>
            Wenn das Problem ist, dass etwas nicht angekommen ist, und nicht, dass du es dir
            anders überlegt hast, schreib uns bitte zuerst; das können wir meist innerhalb eines
            Tages beheben.
          </p>
        </Question>

        <Question q="Wie funktionieren Herzen?">
          <p>
            Eine verlorene Belagerung kostet ein Herz, und Herzen füllen sich mit der Zeit von
            selbst wieder auf, bis zur Grenze deiner Flasche. Die ersten drei Belagerungen jedes
            Kapitels darfst du kostenlos verlieren, während du es lernst, und eine schon
            gewonnene Belagerung zu wiederholen ist immer kostenlos.
          </p>
          <p>
            Wenn du keine mehr hast, kannst du warten, ein Video für zwei Herzen ansehen oder
            Juwelen ausgeben. Eine größere Flasche zu kaufen hebt die Grenze dauerhaft an.
          </p>
        </Question>

        <Question q="Die Video-Schaltfläche findet nie ein Video.">
          <p>
            Das heißt, dass in dem Moment keine Werbung verfügbar war. Das Angebot schwankt je
            nach Land, Tageszeit und danach, wie viele du heute schon gesehen hast. Das Spiel
            versucht es im Hintergrund weiter, meist funktioniert es also bald wieder von
            selbst.
          </p>
          <p>
            Um das Spiel durchzuspielen, musst du nie Werbung ansehen. Jedes Video ist
            freiwillig, und nichts ist dahinter gesperrt.
          </p>
        </Question>

        <Question q="Wie erscheine ich nicht mehr in der Rangliste?">
          <p>
            Öffne den Tab <strong>Profil</strong> und tippe im Ranglistenbereich auf{" "}
            <strong>{label.hideFromBoards}</strong>. Deine Karte wird zurückgezogen, und dein
            Hütername ist für andere nicht mehr sichtbar. In deinem eigenen Spiel behältst du
            den Namen.
          </p>
        </Question>

        <Question q="Wie ändere ich meine Werbeeinstellung?">
          <p>
            <strong>Einstellungen</strong> (das Zahnradsymbol auf dem Start- oder
            Profilbildschirm), dann <strong>{label.privacyChoices}</strong>. Unter iOS findest
            du die separate Tracking-Erlaubnis unter{" "}
            <strong>iOS-Einstellungen › Datenschutz &amp; Sicherheit › Tracking</strong>.
          </p>
        </Question>

        <Question q="Wie lösche ich alles?">
          <p>
            Siehe{" "}
            <Link href={localePath("de", "/delete-account")}>
              dein Konto und deine Daten löschen
            </Link>
            . Beachte, dass das Löschen der App allein nichts auf unseren Servern löscht.
          </p>
        </Question>

        <Question q="Mein Hütername wurde abgelehnt.">
          <p>
            Namen müssen eindeutig sein, und wir filtern solche, die sich als jemand anderes
            ausgeben, als Belästigung verstanden werden können oder Zeichen enthalten, die die
            Einträge anderer in der Rangliste stören.
          </p>
          <p>
            Ein abgelehnter Name wird dir nicht weggenommen. Du behältst ihn in deinem eigenen
            Spiel und erscheinst in der Rangliste stattdessen unter einem erzeugten Namen.
          </p>
        </Question>

        <Question q="Der Name eines anderen Spielers ist beleidigend.">
          <p>
            Öffne sein Königreich aus der Rangliste und tippe auf{" "}
            <strong>{label.report}</strong>. Wir prüfen jede Meldung, und ein Name, der gegen
            die Regeln verstößt, wird durch einen erzeugten ersetzt. Dir wird nicht gesagt, wer
            ihn gemeldet hat, und der anderen Person wird nicht gesagt, dass du es warst.
          </p>
        </Question>

        <Question q="Funktioniert das Spiel offline?">
          <p>
            Ja. Jede Belagerung läuft ohne Verbindung auf deinem Handy. Die Rangliste, Besuche
            in anderen Königreichen, der Shop, Belohnungsvideos sowie das Anmelden oder Löschen
            deines Kontos brauchen eine Verbindung, und für die täglichen Boni musst du einmal
            online gehen, um sie freizuschalten.
          </p>
        </Question>
      </div>

      <h2 id="beat-bash">{bb}: häufige Fragen</h2>

      <div className="not-prose">
        <Question q="Nach einer Neuinstallation ist mein Fortschritt weg.">
          <p>
            Dein Fortschritt wird ab deinem ersten Lauf unter einem anonymen Konto auf diesem
            Gerät in der Cloud gesichert. Eine Neuinstallation beginnt ein neues. Um Fortschritt
            zwischen Installationen oder Handys mitzunehmen, öffne <strong>Settings</strong> und
            melde dich mit Google oder Apple an. Meldest du dich bei der neuen Installation mit
            demselben Anbieter an, kommt dein Fortschritt zurück.
          </p>
          <p>Wenn nicht, schreib uns von der E-Mail-Adresse dieser Anmeldung.</p>
        </Question>

        <Question q="Ich habe mich angemeldet und mein Fortschritt hat sich geändert.">
          <p>
            Diese Anmeldung hatte schon eigenen Fortschritt. Das Spiel fragt, bevor es den
            Fortschritt auf deinem Gerät ersetzt, und wechselt nur, wenn du bestätigst. Auf dem
            Gerät getätigte Käufe bleiben in jedem Fall erhalten. Um zurückzuwechseln, melde
            dich ab und mit dem anderen Konto an.
          </p>
        </Question>

        <Question q="Meine Tipps fühlen sich spät an, oder die Noten klingen nicht synchron.">
          <p>
            Bluetooth-Kopfhörer und -Lautsprecher bringen eine eigene Verzögerung mit, oft eine
            Fünftelsekunde, die das Spiel nicht sehen kann. Probier den Lautsprecher des Handys
            oder Kabelkopfhörer. Auch Energiesparmodi können ein Handy ruckeln lassen; sie für
            einen Lauf abzuschalten, hilft.
          </p>
          <p>
            Fühlt es sich auch über den Lautsprecher noch falsch an, schreib uns dein
            Handymodell: Damit stimmen wir das Timing ab.
          </p>
        </Question>

        <Question q="Ein Level lässt sich nicht herunterladen.">
          <p>
            Die meisten Level werden beim ersten Spielen heruntergeladen und brauchen dafür
            einmal eine Verbindung. Steht auf der Taste <strong>Try again</strong> (Erneut
            versuchen), wurde der Download unterbrochen: Prüf deine Verbindung und tippe darauf.
            Ist der Speicher deines Handys fast voll, schaff etwas Platz; <strong>Settings</strong>{" "}
            › <strong>Clear</strong> neben <strong>Downloaded levels</strong> entfernt Level,
            die du schon heruntergeladen hast (sie kommen zurück, wenn du sie wieder spielst).
          </p>
        </Question>

        <Question q="Warum steht meine Punktzahl nicht in der Rangliste?">
          <p>
            Jeder Lauf wird von unserem Server anhand seiner Tipps nachgespielt, bevor er
            gewertet wird, und dafür braucht es eine Verbindung. Ein offline gespielter Lauf
            wartet auf deinem Handy und wird bis zu 14 Tage lang gesendet, sobald du wieder
            online bist. Eine Rangliste zeigt nur deinen besten Lauf der Woche oder aller
            Zeiten, ein Lauf unter deinem Bestwert ändert sie also nicht.
          </p>
        </Question>

        <Question q="Wie ändere ich meinen Spitznamen?">
          <p>
            Tippe im Hauptmenü auf die Profiltaste, gib einen neuen Namen ein und tippe auf{" "}
            <strong>Save</strong> (Speichern). Namen bestehen aus 3 bis 16 Buchstaben, Ziffern,{" "}
            <code>_</code> oder <code>-</code>, müssen eindeutig sein und lassen sich einmal am
            Tag ändern. Ein Name, der beleidigend ist oder sich als jemand anderes ausgibt, wird
            abgelehnt.
          </p>
        </Question>

        <Question q="Wie funktionieren Juwelen und Skins?">
          <p>
            Juwelen bekommst du aus den Juwelenpaketen und dem Starter Bundle im Shop sowie
            durch Erfolge, wöchentliche Quests und die Liga. Gib sie unter{" "}
            <strong>Skins</strong> für Würfel-Skins aus; ein Skin, den du besitzt, gehört dir
            auf jedem Gerät, auf dem du dich anmeldest, und funktioniert in jedem Level. Skins
            ändern nur, wie dein Würfel aussieht, nie deine Punktzahl.
          </p>
        </Question>

        <Question q="Warum sehe ich Werbung?">
          <p>
            In deinen ersten Läufen gibt es keine und nie eine während eines Laufs. Danach kann
            ab und zu eine kurze Werbung laufen, wenn du den Ergebnisbildschirm verlässt; so
            bleibt das Spiel kostenlos. Das <strong>No Ads</strong>-Abo im Shop oder die 30 werbefreien
            Tage des Starter Bundle schalten sie ab.
          </p>
        </Question>

        <Question q="Wie kündige ich das No Ads-Abo?">
          <p>
            In deinem Store, nicht im Spiel: auf Android unter Google Play › Zahlungen und Abos
            › Abos, auf iOS unter Einstellungen › dein Name › Abonnements. Es bleibt bis zum
            Ende des bezahlten Monats aktiv. Das Löschen der App oder deines Kontos kündigt es
            nicht.
          </p>
        </Question>

        <Question q="Ich habe etwas bezahlt und nicht erhalten.">
          <p>
            Öffne das Spiel erneut mit Internetverbindung: Nicht abgeschlossene Käufe und ein
            aktives Abo werden beim Start wieder abgeholt. Ist es dann immer noch nicht da,
            schreib uns mit dem Beleg oder der Bestellnummer aus dem Store, und wir kümmern uns
            darum. Erstattungen laufen über Apple und Google nach deren eigenen Regeln.
          </p>
        </Question>

        <Question q="Wie schalte ich Erinnerungen ein oder aus?">
          <p>
            Tippe in <strong>Settings</strong> auf die Glockentaste. Erinnerungen plant dein
            Handy selbst, anfangs höchstens ein paar am Tag und danach weniger; auch die
            Benachrichtigungseinstellungen deines Handys können sie abschalten.
          </p>
        </Question>

        <Question q="Wie ändere ich meine Werbeeinstellung?">
          <p>
            <strong>Settings</strong> › <strong>Ad privacy choices</strong>. Der Knopf erscheint
            überall dort, wo das Gesetz es verlangt, etwa in der EU und im Vereinigten
            Königreich.
          </p>
        </Question>

        <Question q="Wie lösche ich mein Konto?">
          <p>
            <strong>Settings</strong> › <strong>Delete account</strong> (sichtbar, sobald du
            angemeldet bist). Einzelheiten unter{" "}
            <Link href={localePath("de", "/delete-account#beat-bash")}>
              Konto und Daten löschen
            </Link>
            .
          </p>
        </Question>

        <Question q="Funktioniert das Spiel offline?">
          <p>
            Ja, sobald ein Level auf deinem Handy ist. Die Level, die mit der App kommen, laufen
            ohne Verbindung, ebenso jedes Level, das du schon heruntergeladen hast. Dein
            Fortschritt und deine Läufe werden gesendet, sobald du wieder online bist. Neue
            Level, die Ranglisten, der Shop, Werbung und die Anmeldung brauchen eine Verbindung.
          </p>
        </Question>
      </div>

      <p className="mt-8">
        <a href={mailto(mail.support, bb)}>Schreib uns zu {bb}</a>
      </p>

      <h2>Ein Sicherheitsproblem melden</h2>
      <p>
        Wenn du einen Weg gefunden hast, die Spielökonomie auszuhebeln, den Spielstand eines
        anderen zu lesen, eine nicht gespielte Punktzahl in die Ranglisten zu bringen oder
        sonst an etwas zu kommen, an das du nicht kommen solltest, sag es
        uns bitte unter <a href={mailto(mail.security)}>{site.email}</a>, bevor du es jemand
        anderem erzählst. Wir gehen nicht gegen dich vor, wenn du etwas in gutem Glauben
        meldest.
      </p>
    </>
  ),
};

export default doc;

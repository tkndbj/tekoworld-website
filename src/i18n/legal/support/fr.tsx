import Link from "next/link";
import { Question } from "@/components/Question";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.fr.mail;
const label = gameTextFor("fr").labels;
const game = gemfire.name;
const bb = beatBash.name;

/** Translation of support/en.tsx. Button names are the game's own French labels. */
const doc: LegalDoc = {
  title: "Aide",
  description: `De l'aide pour ${game} et ${bb} : progression perdue, achats, synchro, publicités et comptes.`,
  intro: `Quelque chose ne marche pas dans ${game} ou ${bb} ? Écris-nous. Une vraie personne te lit.`,
  Body: () => (
    <>
      <p className="not-prose mb-10">
        <a href={mailto(mail.support)} className="btn btn-fire">
          Écrire à {site.email}
        </a>
      </p>

      <p>
        Nous répondons en général en un ou deux jours. Ça aide énormément si tu indiques ton{" "}
        <strong>identifiant de compte</strong> (onglet Profil, carte Compte), le modèle de ton
        appareil, et ce que tu t&rsquo;attendais à voir se passer.
      </p>

      <h2>Questions fréquentes</h2>

      <div className="not-prose">
        <Question q="J'ai perdu ma progression après une réinstallation.">
          <p>
            Si tu n&rsquo;as jamais associé de compte Apple ou Google, le royaume était lié à
            un compte anonyme sur cet appareil, et une réinstallation peut le laisser derrière.
            Ouvre l&rsquo;onglet <strong>Profil</strong> et connecte-toi avec Google ou Apple.
            C&rsquo;est ce qui permet à ta progression de survivre à l&rsquo;avenir à un
            appareil perdu ou effacé.
          </p>
          <p>
            Si tu <em>en as</em> associé un, connecte-toi avec le même fournisseur et ton
            royaume devrait revenir. Sinon, écris-nous en indiquant l&rsquo;adresse de
            connexion.
          </p>
        </Question>

        <Question q="J'ai payé quelque chose et je ne l'ai pas reçu.">
          <p>
            D&rsquo;abord, rouvre le jeu avec une connexion. Les achats inachevés sont livrés à
            nouveau automatiquement au lancement, et un achat interrompu par un plantage ou une
            coupure se règle généralement ainsi. Le bouton{" "}
            <strong>{label.restorePurchases}</strong> de la boutique fait la même chose à la
            demande.
          </p>
          <p>
            Si ce n&rsquo;est toujours pas arrivé, écris-nous avec le reçu du store ou le numéro
            de commande et nous réglerons ça directement. C&rsquo;est plus rapide qu&rsquo;un
            remboursement.
          </p>
        </Question>

        <Question q="Comment obtenir un remboursement ?">
          <p>
            Les remboursements sont gérés par Apple et Google, pas par nous. Nous ne pouvons pas
            en accorder à leur place. Utilise la procédure de remboursement du store depuis ton
            historique d&rsquo;achats.
          </p>
          <p>
            Si le problème est que quelque chose n&rsquo;est pas arrivé, et non que tu as changé
            d&rsquo;avis, écris-nous d&rsquo;abord ; nous pouvons en général régler ça en une
            journée.
          </p>
        </Question>

        <Question q="Comment fonctionnent les cœurs ?">
          <p>
            Un siège perdu coûte un cœur, et les cœurs reviennent tout seuls avec le temps,
            jusqu&rsquo;à la limite de ta fiole. Les trois premiers sièges de chaque chapitre
            peuvent être perdus gratuitement le temps de l&rsquo;apprendre, et rejouer un siège
            déjà gagné est toujours gratuit.
          </p>
          <p>
            Si tu n&rsquo;en as plus, tu peux attendre, regarder une vidéo pour en gagner deux,
            ou dépenser des gemmes. Acheter une fiole plus grande augmente la limite pour
            toujours.
          </p>
        </Question>

        <Question q="Le bouton pour regarder une vidéo n'en trouve jamais.">
          <p>
            Cela veut dire qu&rsquo;aucune publicité n&rsquo;était disponible à ce moment-là. La
            disponibilité varie selon le pays, l&rsquo;heure et le nombre de vidéos déjà vues
            aujourd&rsquo;hui. Le jeu continue d&rsquo;essayer en arrière-plan, donc ça remarche
            en général tout seul.
          </p>
          <p>
            Tu n&rsquo;as jamais besoin de regarder une publicité pour finir le jeu. Toutes sont
            facultatives, et rien n&rsquo;est bloqué derrière.
          </p>
        </Question>

        <Question q="Comment ne plus apparaître au classement ?">
          <p>
            Ouvre l&rsquo;onglet <strong>Profil</strong> et touche{" "}
            <strong>{label.hideFromBoards}</strong> dans la section du classement. Ta carte est
            retirée et ton nom de gardien n&rsquo;est plus visible des autres joueurs. Tu gardes
            le nom dans ton propre jeu.
          </p>
        </Question>

        <Question q="Comment changer mon choix publicitaire ?">
          <p>
            <strong>Réglages</strong> (l&rsquo;icône en forme d&rsquo;engrenage sur
            l&rsquo;écran d&rsquo;accueil ou de profil), puis{" "}
            <strong>{label.privacyChoices}</strong>. Sur iOS, l&rsquo;autorisation de suivi,
            séparée, se trouve dans{" "}
            <strong>Réglages iOS › Confidentialité et sécurité › Suivi</strong>.
          </p>
        </Question>

        <Question q="Comment tout supprimer ?">
          <p>
            Consulte la page{" "}
            <Link href={localePath("fr", "/delete-account")}>
              supprimer ton compte et tes données
            </Link>
            . Note que supprimer seulement l&rsquo;app n&rsquo;efface pas ce qui se trouve sur
            nos serveurs.
          </p>
        </Question>

        <Question q="Mon nom de gardien a été refusé.">
          <p>
            Les noms doivent être uniques, et nous filtrons ceux qui usurpent l&rsquo;identité
            de quelqu&rsquo;un, qui peuvent être perçus comme du harcèlement ou qui contiennent
            des caractères cassant l&rsquo;affichage des autres joueurs au classement.
          </p>
          <p>
            Un nom refusé ne t&rsquo;est pas retiré. Tu le gardes dans ton propre jeu et tu
            apparais au classement sous un nom généré.
          </p>
        </Question>

        <Question q="Le nom d'un autre joueur est offensant.">
          <p>
            Ouvre son royaume depuis le classement et touche <strong>{label.report}</strong>.
            Nous examinons chaque signalement, et un nom qui enfreint les règles est remplacé
            par un nom généré. On ne te dira pas qui l&rsquo;a signalé, et on ne lui dira pas
            que c&rsquo;était toi.
          </p>
        </Question>

        <Question q="Le jeu fonctionne-t-il hors ligne ?">
          <p>
            Oui. Chaque siège tourne sur ton téléphone sans connexion. Le classement, les
            visites d&rsquo;autres royaumes, la boutique, les vidéos récompensées, la connexion
            et la suppression du compte ont besoin d&rsquo;une connexion, et les bonus
            quotidiens demandent de te connecter une fois pour les débloquer.
          </p>
        </Question>
      </div>

      <h2 id="beat-bash">{bb} : questions fréquentes</h2>

      <div className="not-prose">
        <Question q="J'ai perdu ma progression après une réinstallation.">
          <p>
            Ta progression est sauvegardée dans le cloud dès ta première partie, sous un compte
            anonyme propre à cet appareil. Une réinstallation en crée un nouveau. Pour garder ta
            progression d&rsquo;une installation ou d&rsquo;un téléphone à l&rsquo;autre, ouvre{" "}
            <strong>Settings</strong> et connecte-toi avec Google ou Apple. Connecte-toi avec le
            même fournisseur sur la nouvelle installation et ta progression revient.
          </p>
          <p>Sinon, écris-nous depuis l&rsquo;adresse de cette connexion.</p>
        </Question>

        <Question q="Je me suis connecté et ma progression a changé.">
          <p>
            Ce compte avait déjà sa propre progression. Le jeu demande avant de remplacer celle
            de ton appareil et ne bascule que si tu confirmes. Les achats faits sur
            l&rsquo;appareil sont conservés dans tous les cas. Pour revenir en arrière,
            déconnecte-toi et connecte-toi avec l&rsquo;autre compte.
          </p>
        </Question>

        <Question q="Mes tapes semblent en retard, ou les notes sonnent décalées.">
          <p>
            Les casques et enceintes Bluetooth ajoutent leur propre délai, souvent un
            cinquième de seconde, que le jeu ne peut pas voir. Essaie le haut-parleur du
            téléphone ou un casque filaire. Les modes d&rsquo;économie de batterie peuvent aussi
            faire saccader un téléphone ; les couper le temps d&rsquo;une partie aide.
          </p>
          <p>
            Si ça te semble toujours décalé avec le haut-parleur, envoie-nous le modèle de ton
            téléphone : nous nous en servons pour régler la synchro.
          </p>
        </Question>

        <Question q="Un niveau ne se télécharge pas.">
          <p>
            La plupart des niveaux se téléchargent la première fois que tu y joues, ils ont donc
            besoin d&rsquo;une connexion une fois. Si la touche affiche{" "}
            <strong>Try again</strong> (réessayer), le téléchargement a été interrompu : vérifie
            ta connexion et touche-la. Si ton téléphone manque de stockage, libère de la place ;{" "}
            <strong>Settings</strong> › <strong>Clear</strong> (effacer) à côté de{" "}
            <strong>Downloaded levels</strong> supprime les niveaux déjà téléchargés (ils
            reviennent quand tu y rejoues).
          </p>
        </Question>

        <Question q="Pourquoi mon score n'est-il pas dans le classement ?">
          <p>
            Chaque partie est rejouée par notre serveur à partir de ses tapes avant d&rsquo;être
            classée, ce qui demande une connexion. Une partie jouée hors ligne attend sur ton
            téléphone et est envoyée quand tu es de nouveau en ligne, pendant 14 jours au plus.
            Un classement n&rsquo;affiche que ta meilleure partie de la semaine ou de tous les
            temps : une partie en dessous de ton record ne le change pas.
          </p>
        </Question>

        <Question q="Comment changer mon pseudo ?">
          <p>
            Appuie sur la touche du profil dans le menu principal, tape un nouveau nom et touche{" "}
            <strong>Save</strong> (enregistrer). Un pseudo fait de 3 à 16 lettres, chiffres,{" "}
            <code>_</code> ou <code>-</code>, doit être unique et peut être changé une fois par
            jour. Un nom injurieux ou qui usurpe l&rsquo;identité de quelqu&rsquo;un est refusé.
          </p>
        </Question>

        <Question q="Comment marchent les gemmes et les skins ?">
          <p>
            Les gemmes viennent des packs de gemmes et du Starter Bundle de la boutique, ainsi
            que des succès, des quêtes hebdomadaires et de la ligue. Dépense-les en skins de
            cube dans <strong>Skins</strong> ; un skin que tu possèdes te suit sur chaque
            appareil où tu te connectes, et fonctionne dans tous les niveaux. Les skins changent
            seulement l&rsquo;apparence de ton cube, jamais ton score.
          </p>
        </Question>

        <Question q="Pourquoi je vois des publicités ?">
          <p>
            Il n&rsquo;y en a aucune pendant tes premières parties, et jamais pendant une
            partie. Ensuite, une courte publicité peut passer de temps en temps quand tu quittes
            l&rsquo;écran des résultats ; c&rsquo;est ce qui garde le jeu gratuit. L&rsquo;abonnement{" "}
            <strong>No Ads</strong> de la boutique, ou les 30 jours sans publicité du Starter
            Bundle, les coupent.
          </p>
        </Question>

        <Question q="Comment résilier l'abonnement No Ads ?">
          <p>
            Dans ton store, pas dans le jeu : sur Android, Google Play › Paiements et
            abonnements › Abonnements ; sur iOS, Réglages › ton nom › Abonnements. Il reste
            actif jusqu&rsquo;à la fin du mois déjà payé. Supprimer l&rsquo;appli ou ton compte
            ne le résilie pas.
          </p>
        </Question>

        <Question q="J'ai payé et je n'ai rien reçu.">
          <p>
            Rouvre le jeu en étant connecté : les achats inachevés et un abonnement actif sont
            récupérés au lancement. Si ce n&rsquo;est toujours pas arrivé, écris-nous avec le
            reçu ou le numéro de commande du store et nous réglerons ça. Les remboursements
            sont gérés par Apple et Google selon leurs propres règles.
          </p>
        </Question>

        <Question q="Comment activer ou couper les rappels ?">
          <p>
            Touche la cloche dans <strong>Settings</strong>. Les rappels sont programmés par ton
            téléphone lui-même, deux par jour au plus au début et moins ensuite ; les réglages de
            notifications de ton téléphone peuvent aussi les couper.
          </p>
        </Question>

        <Question q="Comment changer mon choix publicitaire ?">
          <p>
            <strong>Settings</strong> › <strong>Ad privacy choices</strong>. Le bouton apparaît
            partout où la loi l&rsquo;exige, par exemple dans l&rsquo;UE et au Royaume-Uni.
          </p>
        </Question>

        <Question q="Comment supprimer mon compte ?">
          <p>
            <strong>Settings</strong> › <strong>Delete account</strong> (visible une fois
            connecté). Tous les détails sur{" "}
            <Link href={localePath("fr", "/delete-account#beat-bash")}>
              la suppression du compte et des données
            </Link>
            .
          </p>
        </Question>

        <Question q="Le jeu marche-t-il hors ligne ?">
          <p>
            Oui, une fois qu&rsquo;un niveau est sur ton téléphone. Les niveaux fournis avec
            l&rsquo;appli se jouent sans connexion, tout comme ceux que tu as déjà téléchargés.
            Ta progression et tes parties sont envoyées dès que tu es de nouveau en ligne. Les
            nouveaux niveaux, les classements, la boutique, les publicités et la connexion à un
            compte ont besoin d&rsquo;internet.
          </p>
        </Question>
      </div>

      <p className="mt-8">
        <a href={mailto(mail.support, bb)}>Nous écrire au sujet de {bb}</a>
      </p>

      <h2>Signaler un problème de sécurité</h2>
      <p>
        Si tu as trouvé un moyen de casser l&rsquo;économie, de lire la sauvegarde d&rsquo;un
        autre joueur, de faire entrer dans les classements un score qui n&rsquo;a pas été joué,
        ou d&rsquo;accéder d&rsquo;une autre façon à quelque chose qui ne devrait
        pas t&rsquo;être accessible, préviens-nous à{" "}
        <a href={mailto(mail.security)}>{site.email}</a> avant d&rsquo;en parler à qui que ce
        soit. Nous ne prendrons aucune mesure contre toi pour un signalement fait de bonne foi.
      </p>
    </>
  ),
};

export default doc;

import Link from "next/link";
import { Question } from "@/components/Question";
import { dictionaries } from "@/i18n/dictionaries";
import { gameTextFor } from "@/i18n/game-text";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.en.mail;
const label = gameTextFor("en").labels;
const game = gemfire.name;
const bb = beatBash.name;

/**
 * In-game labels are the game's own (`label`), so the button named here is the button on
 * screen. Beat Bash is English-only, so its labels are English in every translation.
 */
const doc: LegalDoc = {
  title: "Support",
  description: `Help with ${game} and ${bb}: lost progress, purchases, timing, adverts and accounts.`,
  intro: `Something not working in ${game} or ${bb}? Write to us. A real person reads it.`,
  Body: () => (
    <>
      <p className="not-prose mb-10">
        <a href={mailto(mail.support)} className="btn btn-fire">
          Email {site.email}
        </a>
      </p>

      <p>
        We usually answer within a couple of days. It helps enormously if you say which game
        it is about, and include your device model and what you expected to happen. For{" "}
        {game}, add your <strong>account identifier</strong> (Profile tab, Account card); for{" "}
        {bb}, write from the address of your Google or Apple sign-in if you have one.
      </p>

      <h2 id="gemfire">{game}: common questions</h2>

      <div className="not-prose">
        <Question q="I lost my progress after reinstalling.">
          <p>
            If you never linked an Apple or Google account, the kingdom was tied to an
            anonymous account on that device, and reinstalling can leave it behind. Open the{" "}
            <strong>Profile</strong> tab and sign in with Google or Apple. That is what makes
            progress survive a lost or wiped device in future.
          </p>
          <p>
            If you <em>did</em> link one, sign in with the same provider and your kingdom
            should return. If it does not, email us with the sign-in address.
          </p>
        </Question>

        <Question q="I paid for something and did not receive it.">
          <p>
            First, reopen the game while online. Unfinished purchases are re-delivered
            automatically on launch, and a purchase interrupted by a crash or a dropped
            connection usually resolves itself this way. The{" "}
            <strong>{label.restorePurchases}</strong> button in the shop does the same on
            demand.
          </p>
          <p>
            If it still has not arrived, email us with the store receipt or order number and
            we will sort it out directly. That is faster than a refund.
          </p>
        </Question>

        <Question q="How do I get a refund?">
          <p>
            Refunds are handled by Apple and Google, not by us. We cannot issue one on their
            behalf. Use the store&rsquo;s own refund process from your purchase history.
          </p>
          <p>
            If the problem is that something did not arrive rather than that you changed your
            mind, please write to us first; we can usually fix that in a day.
          </p>
        </Question>

        <Question q="How do hearts work?">
          <p>
            A lost siege costs one heart, and hearts come back on their own over time, up to
            your flask&rsquo;s limit. The first three sieges of every chapter are free to fail
            while you learn it, and a siege you have already won is always free to replay.
          </p>
          <p>
            If you are out, you can wait, watch a video for two, or spend gems. Buying a
            bigger flask raises the limit permanently.
          </p>
        </Question>

        <Question q="The watch-a-video button never finds a video.">
          <p>
            That means no advert was available at that moment. Fill varies by country, by time
            of day, and by how many you have already seen today. The game keeps trying in the
            background, so it usually starts working again on its own.
          </p>
          <p>
            You never need to watch an advert to finish the game. Every one is optional, and
            nothing is locked behind them.
          </p>
        </Question>

        <Question q="How do I stop appearing on the boards?">
          <p>
            Open the <strong>Profile</strong> tab and tap{" "}
            <strong>{label.hideFromBoards}</strong> in the boards section. Your card is
            withdrawn and your keeper name stops being visible to other players. You keep the
            name inside your own game.
          </p>
        </Question>

        <Question q="How do I change my advertising choice?">
          <p>
            <strong>Settings</strong> (the gear icon on the Home or Profile screen), then{" "}
            <strong>{label.privacyChoices}</strong>. On iOS, the separate tracking permission
            lives in <strong>iOS Settings › Privacy &amp; Security › Tracking</strong>.
          </p>
        </Question>

        <Question q="How do I delete everything?">
          <p>
            See{" "}
            <Link href={localePath("en", "/delete-account")}>
              deleting your account and data
            </Link>
            . Note that deleting the app alone does not delete what is on our servers.
          </p>
        </Question>

        <Question q="My keeper name was refused.">
          <p>
            Names have to be unique, and we filter ones that impersonate someone, read as
            harassment, or contain characters that break other players&rsquo; entries on the
            board.
          </p>
          <p>
            A refused name is not taken from you. You keep it inside your own game and appear
            on the boards under a generated handle instead.
          </p>
        </Question>

        <Question q="Another player's name is offensive.">
          <p>
            Open their kingdom from the boards and tap <strong>{label.report}</strong>. We
            review every report, and a name that breaks the rules is replaced with a generated
            handle. You will not be told who reported it, and they will not be told it was
            you.
          </p>
        </Question>

        <Question q="Does the game work offline?">
          <p>
            Yes. Every siege runs on your phone with no connection. The boards, visiting other
            kingdoms, the shop, rewarded videos, and signing in or deleting your account need
            a connection, and the daily bonuses need you to go online once to unlock them.
          </p>
        </Question>
      </div>

      <h2 id="beat-bash">{bb}: common questions</h2>

      <div className="not-prose">
        <Question q="I lost my progress after reinstalling.">
          <p>
            Your progress is backed up to the cloud from your first run, under an anonymous
            account on that device. Reinstalling starts a new one, so to carry progress
            between installs or phones, open <strong>Settings</strong> and sign in with
            Google or Apple. Sign in with the same provider on the new install and your
            progress comes back.
          </p>
          <p>If it does not, email us from the address of that sign-in.</p>
        </Question>

        <Question q="I signed in and my progress changed.">
          <p>
            That sign-in already had progress of its own. The game asks before replacing the
            progress on your device and only switches if you confirm. Purchases made on the
            device are kept either way. To go back, sign out and sign in with the other
            account.
          </p>
        </Question>

        <Question q="My taps feel late, or the notes sound out of sync.">
          <p>
            Bluetooth headphones and speakers add a delay of their own, often a fifth of a
            second, that the game cannot see. Try the phone&rsquo;s speaker or wired
            headphones. Battery-saver modes can also make a phone stutter; turning them off
            for a run helps.
          </p>
          <p>
            If it still feels off on the speaker, email us your phone model: we use that to
            tune the timing.
          </p>
        </Question>

        <Question q="A level will not download.">
          <p>
            Most levels are downloaded the first time you play them, so they need a
            connection once. If the key says <strong>Try again</strong>, the download was
            interrupted: check your connection and tap it. If your phone is low on storage,
            free some space; <strong>Settings</strong> › <strong>Clear</strong> beside{" "}
            <strong>Downloaded levels</strong> removes levels you have already downloaded
            (they come back when you play them again).
          </p>
        </Question>

        <Question q="Why is my score not on the leaderboard?">
          <p>
            Every run is replayed by our server from its taps before it is ranked, which
            needs a connection. A run played offline waits on your phone and is sent when you
            are back online, for up to 14 days. A board only shows your best run of that week
            or of all time, so a run below your best does not change it.
          </p>
        </Question>

        <Question q="How do I change my nickname?">
          <p>
            Tap the profile key on the main menu, type a new name and tap{" "}
            <strong>Save</strong>. Names are 3 to 16 letters, digits, <code>_</code> or{" "}
            <code>-</code>, must be unique, and can be changed once a day. A name that is
            offensive or impersonates someone is refused.
          </p>
        </Question>

        <Question q="How do gems and skins work?">
          <p>
            Gems come from the gem packs and the Starter Bundle in the shop, and from
            achievements, weekly quests and the league. Spend them on cube skins in{" "}
            <strong>Skins</strong>; a skin you own is yours on every device you sign in on,
            and works in every level. Skins change only how your cube looks, never your score.
          </p>
        </Question>

        <Question q="Why do I see adverts?">
          <p>
            There are none in your first runs and never one during a run. After that a short
            advert may play now and then as you leave the results screen; that is how the
            game stays free. The <strong>No Ads</strong> subscription in the shop, or the
            Starter Bundle&rsquo;s 30 ad-free days, turns them off.
          </p>
        </Question>

        <Question q="How do I cancel the No Ads subscription?">
          <p>
            In your store, not in the game: on Android, Google Play › Payments &amp;
            subscriptions › Subscriptions; on iOS, Settings › your name › Subscriptions. It
            stays active until the end of the month already paid for. Deleting the app or
            your account does not cancel it.
          </p>
        </Question>

        <Question q="I paid for something and did not receive it.">
          <p>
            Reopen the game while online: unfinished purchases and an active subscription are
            picked up again on launch. If it still has not arrived, email us with the store
            receipt or order number and we will sort it out. Refunds are handled by Apple and
            Google under their own policies.
          </p>
        </Question>

        <Question q="How do I turn reminders on or off?">
          <p>
            Tap the bell key in <strong>Settings</strong>. Reminders are scheduled by your
            phone itself, at most a couple a day at first and fewer after that; your
            phone&rsquo;s own notification settings can switch them off too.
          </p>
        </Question>

        <Question q="How do I change my advertising choice?">
          <p>
            <strong>Settings</strong>, then <strong>Ad privacy choices</strong>. The button
            is shown wherever the law requires it, such as in the EU and the UK.
          </p>
        </Question>

        <Question q="How do I delete my account?">
          <p>
            <strong>Settings</strong>, then <strong>Delete account</strong> (shown once you
            are signed in). See{" "}
            <Link href={localePath("en", "/delete-account#beat-bash")}>
              deleting your account and data
            </Link>{" "}
            for the details.
          </p>
        </Question>

        <Question q="Does the game work offline?">
          <p>
            Yes, once a level is on your phone. The levels that come with the app play
            without a connection, and so does any level you have already downloaded. Your
            progress and runs are sent when you are back online. New levels, the
            leaderboards, the shop, adverts and signing in need a connection.
          </p>
        </Question>
      </div>

      <p className="mt-8">
        <a href={mailto(mail.support, bb)}>Email us about {bb}</a>
      </p>

      <h2>Reporting a security problem</h2>
      <p>
        If you have found a way to break the economy of either game, read another
        player&rsquo;s save, get a score onto the boards that was not played, or
        otherwise get at something you should not, please tell us at{" "}
        <a href={mailto(mail.security)}>{site.email}</a> before telling anyone else. We will
        not take action against you for reporting something in good faith.
      </p>
    </>
  ),
};

export default doc;

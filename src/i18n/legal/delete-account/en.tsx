import Link from "next/link";
import { Summary } from "@/components/SiteChrome";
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
 * Google Play requires a publicly reachable URL where a player can request deletion of
 * their account and data, and it must be reachable without installing the app or signing
 * in. That is why this is its own page with its own link in the footer rather than a
 * paragraph inside the privacy policy.
 *
 * It has to say what is deleted AND what is kept, which is the part most deletion pages
 * skip: purchase records cannot lawfully be destroyed on request, and a page that implies
 * otherwise is a promise that will be broken.
 *
 * The in-app route is named FIRST and the email route second, because the in-app control
 * is the one that actually exists and finishes in seconds. The same URL is given to Play as
 * both the "delete account" and the "delete data" link, which is why the partial-deletion
 * section at the bottom is not optional.
 *
 * Button names are the game's own (`label`), in every language, so the steps can be
 * followed on the screen they describe. Beat Bash is English-only, so its button
 * names are written in English in every translation.
 */
const doc: LegalDoc = {
  title: "Delete your account and data",
  description: `How to delete your ${game} or ${bb} account and the data held with it.`,
  intro:
    "You can have everything we hold about you in either of our games erased. Here is exactly what happens.",
  Body: () => (
    <>
      <Summary>
        <p className="mb-2">
          The fastest way is inside the game. In {game}: the <strong>Profile</strong> tab,
          then the <strong>Account</strong> card, then <strong>{label.deleteAccount}</strong>.
          In {bb}: <strong>Settings</strong>, then <strong>Delete account</strong>. It takes
          effect immediately.
        </p>
        <p className="mb-2">
          If you can no longer open the game, email{" "}
          <a href={mailto(mail.deleteAccount)}>{site.email}</a> instead and we will do it for
          you within 30 days.
        </p>
        <p>
          Deleting the app on its own does <strong>not</strong> delete the data on our
          servers. It only removes the copy on that device.
        </p>
      </Summary>

      <p>
        The two games are separate apps with separate accounts, so deleting one leaves the
        other untouched. Sections 1 to 4 are about {game};{" "}
        <a href="#beat-bash">section 5</a> is about {bb}.
      </p>

      <h2 id="in-app">1. Delete it from inside the game</h2>
      <p>
        This is the real deletion, not a request for one. Nobody reads it, nobody has to
        approve it, and it does not wait 30 days.
      </p>
      <ol>
        <li>
          Open {game} and go to the <strong>Profile</strong> tab.
        </li>
        <li>
          Scroll to the <strong>Account</strong> card.
        </li>
        <li>
          Tap <strong>{label.deleteAccount}</strong>, the red button at the bottom of that
          card.
        </li>
        <li>
          Read what it lists, then tap <strong>{label.deleteEverything}</strong> and confirm
          once more.
        </li>
      </ol>
      <p>
        If you have linked an Apple or Google sign-in, you will be asked to sign in once
        more first, so that we know it is really you. You need an internet connection: if
        the game cannot reach our servers it tells you that nothing has been deleted, because
        a deletion we cannot carry out is not one we will claim to have done.
      </p>

      <h2 id="request">2. Or write to us</h2>
      <p>
        Use this if you have already uninstalled the game, lost the device, or cannot reach
        the button for any other reason.
      </p>
      <p>
        Accounts are anonymous, so we cannot look you up by name or email unless you have
        linked a sign-in. If you can still open the game, your account identifier is shown
        in the <strong>Account</strong> card of the <strong>Profile</strong> tab. Copy it or
        take a screenshot. If you have linked an Apple or Google account, you can skip that
        and simply write from that email address instead.
      </p>
      <p>
        Write to <a href={mailto(mail.deleteAccount)}>{site.email}</a> from any address, with
        the subject <strong>{mail.deleteAccount}</strong>, and include your account identifier
        or the linked sign-in address.
      </p>
      <p>
        We will confirm receipt, verify that the account is yours, and complete the deletion
        within <strong>30 days</strong>. We will tell you when it is done.
      </p>

      <h2 id="what-goes">3. What gets deleted</h2>
      <ul>
        <li>
          Your anonymous account and any linked Apple or Google sign-in. A Sign in with Apple
          grant is revoked with Apple.
        </li>
        <li>
          Your saved progress: finished sieges and stars, your best waves, coins, gems,
          hearts, whispers, turrets, kit, companions, and your whole kingdom.
        </li>
        <li>Your public kingdom card and every row you held on the boards.</li>
        <li>
          Your keeper name reservation, which is released for anyone else to claim. The one
          exception is a name that was refused by moderation: that one stays blocked so it
          cannot be claimed again by anyone.
        </li>
        <li>Reports other players filed about your name.</li>
      </ul>
      <p>This is irreversible. There is no way for us to restore a deleted kingdom.</p>

      <h2 id="what-stays">4. What we have to keep</h2>
      <p>
        Three things survive deletion, and we would rather say so plainly than surprise you
        later:
      </p>
      <ul>
        <li>
          <strong>Purchase records</strong>: the store transaction identifier and what it
          bought, kept for as long as tax and accounting law requires (generally seven
          years) and so that the same receipt cannot be redeemed twice. We are not permitted
          to destroy these on request. After deletion they are no longer linked to any
          gameplay.
        </li>
        <li>
          <strong>Reports you filed</strong> about other players&rsquo; names, so that the
          review of those names can be shown to have happened.
        </li>
        <li>
          <strong>Records of the deletion request itself</strong>, so we can show we acted on
          it.
        </li>
      </ul>
      <p>
        Apple and Google keep their own records of your purchases independently of us. If you
        want those removed, you will need to ask them.
      </p>

      <h2 id="beat-bash">5. {bb}</h2>
      <h3>Delete it from inside the game</h3>
      <ol>
        <li>
          Open {bb} and tap <strong>Settings</strong> (the gear key) on the main menu.
        </li>
        <li>
          If you have not signed in, sign in with Google or Apple first. This attaches your
          progress to that sign-in, so there is an account the button can delete.
        </li>
        <li>
          Tap <strong>Delete account</strong>, read the warning, and confirm.
        </li>
      </ol>
      <p>
        You may be asked to sign in once more, so we know it is really you, and you need an
        internet connection. If the deletion cannot be completed, the game says so and
        nothing is deleted.
      </p>
      <p>
        If you can no longer open the game, write to{" "}
        <a href={mailto(mail.deleteAccount, bb)}>{site.email}</a> from the email address of
        your Google or Apple sign-in, with the subject{" "}
        <strong>{mail.deleteAccount}</strong>, and we will delete it within{" "}
        <strong>30 days</strong>. If you never signed in, your progress belongs to an
        anonymous account we cannot match to you from an email alone. Use the steps above if
        you still have the game; if you do not, write to us anyway with the device model and
        roughly when you last played, and we will do what we can to find it.
      </p>
      <h3>What gets deleted</h3>
      <ul>
        <li>
          Your account and any linked Google or Apple sign-in. A Sign in with Apple grant is
          revoked with Apple.
        </li>
        <li>
          Your saved progress on our servers: your bests on every level, your gems, the skins
          you unlocked and wear, and your ad-free time.
        </li>
        <li>
          Your runs and places on every leaderboard, weekly and all-time, and your entry on
          the overall boards.
        </li>
        <li>
          Your public profile and your nickname, which is released for anyone else to claim.
        </li>
        <li>
          Your achievements record: badges, titles, quests, league standing and the totals
          they were counted from.
        </li>
        <li>The progress saved on the device you delete from.</li>
      </ul>
      <p>
        This is irreversible. As with {game}, <strong>purchase records</strong> are kept for
        as long as tax and accounting law requires, and Apple and Google keep their own.
        Deleting your account does <strong>not</strong> cancel a No Ads subscription: cancel
        it in your App Store or Google Play subscription settings.
      </p>

      <h2 id="less">If you want less than full deletion</h2>
      <p>
        You may not need to delete everything. Each of these takes effect straight away, and
        none of them touches the rest of your account:
      </p>
      <ul>
        <li>
          <strong>Leave the public boards</strong> ({game}): the <strong>Profile</strong> tab, then{" "}
          <strong>{label.hideFromBoards}</strong> in the boards section. Your published card is
          taken down and your keeper name is no longer visible to anyone. Your progress,
          purchases and kingdom are untouched.
        </li>
        <li>
          <strong>Withdraw advertising consent</strong>: in {game}, <strong>Settings</strong>{" "}
          (the gear icon), then <strong>{label.privacyChoices}</strong>; in {bb},{" "}
          <strong>Settings</strong>, then <strong>Ad privacy choices</strong>.
        </li>
        <li>
          <strong>Stop syncing {bb} to the cloud</strong>: <strong>Settings</strong>, then{" "}
          <strong>Sign out</strong>. The device carries on as a fresh guest.
        </li>
        <li>
          <strong>Change your {bb} nickname</strong>: the profile key on the main menu. The old
          name is released and the boards show the new one.
        </li>
        <li>
          <strong>Leave {bb}&rsquo;s boards</strong>: write to us and we will remove your runs
          and profile from the leaderboards, keeping the rest of your account.
        </li>
        <li>
          <strong>Clear {bb}&rsquo;s downloaded levels</strong>: <strong>Settings</strong>, then{" "}
          <strong>Clear</strong> beside <strong>Downloaded levels</strong>. This only frees
          space on your phone; they download again when you next play them.
        </li>
        <li>
          <strong>Change your keeper name</strong> ({game}): the <strong>Profile</strong> tab, then
          tap your name. The old name is released and the boards show the new one.
        </li>
      </ul>
      <p>
        If you would rather we did one of these for you, write to{" "}
        <a href={mailto(mail.deleteSome)}>{site.email}</a> and say which. See the{" "}
        <Link href={localePath("en", "/privacy")}>privacy policy</Link> for what each of those
        covers.
      </p>
    </>
  ),
};

export default doc;

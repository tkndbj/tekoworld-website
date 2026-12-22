import Link from "next/link";
import { Summary } from "@/components/SiteChrome";
import { dictionaries } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/locales";
import type { LegalDoc } from "@/i18n/legal/types";
import { beatBash, gemfire, mailto, site } from "@/lib/site";

const mail = dictionaries.en.mail;
const game = gemfire.name;
const bb = beatBash.name;

/** The original. Every translation beside it says so and links here. */
const doc: LegalDoc = {
  title: "Terms of Service",
  description: `The rules for playing ${game} and ${bb}.`,
  intro: `These are the terms you agree to by playing our games, ${game} and ${bb}.`,
  Body: () => (
    <>
      <Summary>
        <p className="mb-2">
          Play the games, do not cheat them, and do not pretend to be someone else on the
          boards. Anything you buy is a licence to use it inside the game you bought it in.
          Coins, gems and skins are not money and cannot be cashed out. A subscription renews
          until you cancel it in your store.
        </p>
        <p>
          Refunds are handled by Apple and Google, not by us. If something goes wrong, write
          to us before leaving a one-star review. We would rather fix it.
        </p>
      </Summary>

      <h2 id="agreement">1. The agreement</h2>
      <p>
        These terms are between you and {site.entity}, trading as {site.company}, of{" "}
        {site.address} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). They apply to each of our
        games, {game} and {bb} (each &ldquo;the game&rdquo;). By downloading or playing
        either game you accept them. If you do not accept them, please do not play.
      </p>
      <p>
        Your app store has its own terms as well, and where they apply to your purchase from
        that store, they apply alongside these.
      </p>
      <p>
        These terms are also published in other languages. They are translations of this
        English text, and where one differs from it, this text applies.
      </p>

      <h2 id="licence">2. Your licence</h2>
      <p>
        We give you a personal, non-exclusive, non-transferable, revocable licence to install
        and play the game on devices you control, for your own entertainment. We keep
        ownership of the game, its artwork, its music, its levels and its code. Some artwork
        and audio is licensed from third parties, who keep their rights in it.
      </p>
      <p>You agree not to:</p>
      <ul>
        <li>
          modify, reverse engineer or decompile the game, except where law expressly permits
          it;
        </li>
        <li>
          use cheats, automation, modified clients or memory editors, or otherwise interfere
          with the in-game economy;
        </li>
        <li>
          sell, rent or transfer your account, or the currency and items in it, to anyone
          else;
        </li>
        <li>attack, overload or probe our servers.</li>
      </ul>

      <h2 id="account">3. Your account</h2>
      <p>
        An anonymous account is created for you on first launch so your progress can be
        saved. You may link it to an Apple or Google account so that it survives losing your
        device.
      </p>
      <p>
        You are responsible for keeping any linked sign-in secure. If you lose access to an
        unlinked anonymous account, by deleting the app without linking, for example, the
        progress may not be recoverable, and we may not be able to identify it as yours.
      </p>
      <p>
        In {game}, a sign-in already attached to another kingdom cannot be merged with
        yours, because currency was earned and spent separately in each. The game warns you
        before anything is replaced.
      </p>
      <p>
        In {bb}, signing in with an account that already has progress switches to that
        account; the progress on your device is replaced only after you confirm. Purchases
        made on the device are kept either way.
      </p>
      <p>
        In {bb}, the game also counts on your runs being yours: a run is sent to our server
        with the times of its taps, and only a run our server can replay as it was played is
        ranked or counted towards an achievement.
      </p>

      <h2 id="virtual-items">4. Coins, gems, skins and items</h2>
      <p>
        Everything you collect or buy inside a game is a{" "}
        <strong>limited licence to use it inside that game</strong>. In {game} that includes
        coins, gems, hearts, whispers, turrets and their upgrades, kit, companions, kingdom
        pieces, land and larger heart flasks; in {bb} it includes gems, cube skins, badges,
        titles and ad-free time. It
        is not money, not a security, and not property. Specifically:
      </p>
      <ul>
        <li>it has no value outside the game and cannot be exchanged for cash;</li>
        <li>
          it cannot be transferred, sold or given to another player, or moved between our
          games;
        </li>
        <li>
          it may be rebalanced, retuned or discontinued as the game is developed, and prices
          and rewards may change;
        </li>
        <li>
          it does not survive the closure of your account or the discontinuation of the game,
          except where law says otherwise.
        </li>
      </ul>
      <p>
        In {game}, rewards from adverts, daily chests, the wheel and streaks are granted by
        our servers. In {bb}, gems earned from achievements, quests and the league are granted
        by our servers too. Where a reward cannot be verified, for example because a save
        file was modified or a run could not be replayed, it may be declined or reversed.
      </p>

      <h2 id="purchases">5. Purchases and refunds</h2>
      <p>
        Purchases are made through Apple&rsquo;s App Store or Google Play, and those stores
        take the payment. We never see your card details. The prices shown in the game are
        set by the store for your country.
      </p>
      <p>
        <strong>Refunds are handled by the store</strong>, under the store&rsquo;s own policy.
        We cannot issue a refund on their behalf. If a purchase was taken and you did not
        receive what you paid for, write to us first. That is usually something we can fix
        directly, and faster.
      </p>
      <p>
        If you are a consumer in the EU or the UK, you normally have a 14-day right to
        withdraw from a digital purchase, but that right is lost once delivery begins with
        your consent, which is what happens the moment currency lands in your balance. This
        does not affect your statutory rights where a product is faulty.
      </p>
      <p>
        Where a purchase is refunded or charged back after the currency has been granted, we
        may reduce your balance by the corresponding amount, and a refunded heart flask
        returns your heart capacity to what it was.
      </p>

      <h3>Subscriptions</h3>
      <p>
        {bb}&rsquo;s <strong>No Ads</strong> subscription turns off the adverts shown
        between runs while it is active. It renews automatically each month at the price shown in the store, and
        your store charges you at each renewal until you cancel. You can cancel at any time
        in your App Store or Google Play subscription settings; it then stays active until
        the end of the period already paid for. Deleting the app does not cancel it.
      </p>
      <p>
        The ad-free days in {bb}&rsquo;s Starter Bundle are a one-time purchase, not a
        subscription: they count down from the moment of purchase and never renew.
      </p>

      <h2 id="boards">6. Names, the boards and visiting</h2>
      <p>
        In {game}, if you choose a keeper name and leave the boards enabled, that name, your
        avatar, your level, your kingdom&rsquo;s score and your league are visible to other
        players, and other players may visit your kingdom to look at it. Choose accordingly.
      </p>
      <p>
        In {bb}, your nickname (or a generated name), your scores and places on the
        leaderboards, and your public profile (the badges and titles you have earned and
        wear, and your play statistics) are visible to other players. Only runs our server
        has replayed are ranked; we may remove from the boards a run, or an account&rsquo;s
        runs, that we have good reason to believe were not played by a person, and the
        league and its rewards follow the boards. A nickname can be changed once a day.
      </p>
      <p>We may refuse, change or remove a name that:</p>
      <ul>
        <li>impersonates another person, a company, or us;</li>
        <li>is offensive, or is likely to be read as harassment;</li>
        <li>contains characters that break the display of other players&rsquo; entries.</li>
      </ul>
      <p>
        A refused name is not taken away from you: you keep it inside your own game and are
        shown on the boards under a generated handle instead. In {game}, other players can
        report a name they believe breaks these rules, and we review every report, and you can
        leave the boards entirely from the Profile tab. In {bb}, a name that breaks these
        rules is refused when you choose it, and you can ask us to take you off the boards.
      </p>

      <h2 id="availability">7. The game may change</h2>
      <p>
        We add chapters and levels, retune difficulty, tempo and rewards, fix defects and
        occasionally remove things that are not working. Some of {bb}&rsquo;s levels and skins
        are downloaded when you first need them, and they need a connection to download. We may suspend the service for maintenance, and we may
        eventually discontinue the game, in which case we will give reasonable notice
        through the game or this site where we can.
      </p>
      <p>
        We do not promise the games will be uninterrupted or error-free, and some features,
        including the boards, the shop, adverts and cloud saving, need a working internet
        connection.
      </p>

      <h2 id="suspension">8. Suspension</h2>
      <p>
        We may suspend or close an account that breaks these terms, in particular one used
        to cheat, to defraud the economy, or to harass other players. Where it is
        proportionate we will warn first. You may stop playing at any time and delete your
        data as described on the{" "}
        <Link href={localePath("en", "/delete-account")}>deletion page</Link>.
      </p>

      <h2 id="liability">9. Disclaimers and liability</h2>
      <p>
        The game is provided &ldquo;as is&rdquo;. To the fullest extent the law allows, we
        exclude implied warranties of merchantability and fitness for a particular purpose.
      </p>
      <p>
        Nothing here limits liability for death or personal injury caused by negligence, for
        fraud, or for anything else that cannot lawfully be limited. Subject to that, our
        total liability to you is limited to the greater of the amount you paid us in the
        twelve months before the claim, or €50.
      </p>
      <p>
        <strong>
          If you are a consumer, your statutory rights are not affected by anything in
          these terms.
        </strong>
      </p>

      <h2 id="law">10. Governing law</h2>
      <p>
        These terms are governed by the laws of {site.jurisdiction}. If you are a consumer,
        you also keep the protection of the mandatory laws of the country you live in, and
        you may bring proceedings there.
      </p>

      <h2 id="apple">11. A note required by Apple</h2>
      <p>
        This agreement is between you and us, not with Apple, and Apple is not responsible for
        the game or its content. Apple has no obligation to provide support for it. If the app
        fails to conform to any applicable warranty, you may notify Apple and Apple will
        refund the purchase price; to the maximum extent permitted by law, Apple has no other
        warranty obligation. Apple and its subsidiaries are third-party beneficiaries of these
        terms and may enforce them against you.
      </p>

      <h2 id="youtube">12. YouTube &amp; TikTok</h2>
      <p>Our internal video tool uses YouTube API Services. Where you watch our videos on YouTube, the YouTube Terms of Service (<a href="https://www.youtube.com/t/terms">https://www.youtube.com/t/terms</a>) apply.</p>

      <p>Where you watch our videos on TikTok, TikTok’s Terms of Service (<a href="https://www.tiktok.com/legal/terms-of-service">https://www.tiktok.com/legal/terms-of-service</a>) apply.</p>

      <h2 id="contact">13. Contact</h2>
      <p>
        {site.entity}, trading as {site.company}
        <br />
        {site.address}
        <br />
        <a href={mailto(mail.terms)}>{site.email}</a>
      </p>
    </>
  ),
};

export default doc;

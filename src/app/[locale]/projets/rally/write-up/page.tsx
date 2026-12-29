import { use } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import { BASE, PERSON_ID, breadcrumb } from "@/lib/seo";

const CANONICAL = "https://lucas-attali.me/en/projets/rally/write-up";
const TITLE = "Rally: a shared real-time game where the server only steps in where trust matters";
const DESCRIPTION =
  "How Rally, a match companion built with React, TypeScript and AWS, makes every client derive the same clock while the server settles which picks count.";

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: TITLE,
  description: DESCRIPTION,
  image: `${BASE}/og-image-rally-2.png`,
  // À mettre à jour quand le texte de l'article change.
  datePublished: "2026-07-01",
  dateModified: "2026-12-23",
  inLanguage: "en",
  mainEntityOfPage: CANONICAL,
  author: { "@type": "Person", "@id": PERSON_ID, name: "Lucas Attali", url: BASE },
  publisher: { "@id": PERSON_ID },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: `${TITLE} · Lucas Attali`,
    description: DESCRIPTION,
    alternates: { canonical: CANONICAL },
    openGraph: {
      type: "article",
      siteName: "Lucas Attali",
      locale: "en_US",
      title: TITLE,
      description: DESCRIPTION,
      url: CANONICAL,
      images: [{ url: "/og-image-rally-2.png", width: 1200, height: 630, alt: TITLE }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: ["/og-image-rally-2.png"],
    },
  };
}

export default function RallyWriteUp({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const p = "text-[17px] leading-[1.72] mb-5";
  const h2 = "font-display font-semibold text-[clamp(23px,3.2vw,32px)] tracking-[-0.01em] mt-14 mb-4";
  const code = "font-mono text-[0.86em] bg-card border border-line rounded px-1.5 py-0.5";
  const ul = "list-disc pl-5 space-y-2.5 mb-5 marker:text-saffron-ink text-[17px] leading-[1.6]";

  return (
    <section className="wrap py-[clamp(56px,10vw,120px)]">
      <JsonLd data={ARTICLE_LD} />
      <JsonLd data={breadcrumb("en", [["Lucas Attali", ""], ["Work", "/realisations"], ["Rally", "/projets/rally"], ["Technical write-up", "/projets/rally/write-up"]])} />
      <article className="max-w-[calc(70*var(--ch-sans))] mx-auto" lang="en">
        <Link href="/projets/rally" locale="en" className="inline-flex items-center gap-1.5 font-mono text-[12px] text-cobalt-ink mb-9 hover:gap-2.5 transition-[gap]"
        >
          <span aria-hidden="true">←</span> Rally
        </Link>

        <p className="font-mono text-[11px] tracking-[.14em] text-saffron-ink mb-4">technical write-up</p>
        <h1 className="font-display font-bold text-[clamp(30px,5.4vw,52px)] leading-[1.05] tracking-[-0.02em] mb-5">
          {TITLE}
        </h1>
        <p className="text-[clamp(17px,2.4vw,21px)] leading-[1.5] text-muted mb-6 max-w-[calc(62*var(--ch-sans))]">
          A match companion built with React, TypeScript and AWS, where every client derives the same clock and the server settles which picks count.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] mb-12">
          <a href="https://rally.lucas-attali.me" target="_blank" rel="noopener noreferrer" className="text-cobalt-ink inline-flex items-center gap-1.5">
            Live demo <span aria-hidden="true">→</span>
          </a>
          <a href="https://github.com/Aylay/rally" target="_blank" rel="noopener noreferrer" className="text-cobalt-ink inline-flex items-center gap-1.5">
            Source code <span aria-hidden="true">→</span>
          </a>
        </div>

        <h2 className={h2}>The 30-second version</h2>
        <p className={p}>
          Rally replays the 2019 FIBA World Cup bronze medal game (France vs Australia) as a live experience. Everyone who opens the page sees the exact same second of the match. You join with a nickname, you see who else is watching, you make predictions on key moments, and you climb a live leaderboard against other visitors and three CPU bots.
        </p>
        <p className={p}>
          It looks like a classic client-server app. It isn’t. The server never ticks a clock: every browser derives the match time by itself. The server steps in where trust matters: it decides which picks count and computes the leaderboard when a browser asks for it. While someone is active, it also plays a data provider that sends the match message by message, with late, duplicate and wrong data. Two design rules drive the whole system:
        </p>
        <ol className="list-decimal pl-5 space-y-2.5 mb-5 marker:text-saffron-ink marker:font-mono text-[17px] leading-[1.6]">
          <li><strong className="font-semibold">Derive, don’t store.</strong> If a value can be computed from a fixed anchor, compute it. Never persist it.</li>
          <li><strong className="font-semibold">The server only stores what cannot be derived.</strong> Presence, nicknames, the picks of the current loop, the messages received from the feed and the daily totals of a fictional sponsor campaign. Everything else is derived by the same engine, in the browser and in the Lambda.</li>
        </ol>
        <p className={p}>
          I build interactive brand experiences (instant-win contests, gamified campaigns) for a living. Rally is the same craft, applied to live sports, rebuilt from scratch on a stack I wanted to prove: React, TypeScript, and event-driven AWS.
        </p>

        <h2 className={h2}>Problem #1: everyone must see the same second</h2>
        <p className={p}>
          A replay loop is trivial on one machine: <code className={code}>setInterval</code>, next event, repeat. But I wanted a shared experience: if you and I open Rally at the same time, we must see the same basket scored at the same moment, like a real broadcast. And the loop has to keep running when nobody is watching.
        </p>
        <p className={p}>
          The obvious answer is a server tick: a process that advances the match state every 1.5 seconds and pushes it out. I rejected it for two reasons. First, AWS EventBridge scheduled rules have a hard one-minute floor: you simply cannot tick a Lambda every 1.5 seconds with a scheduler. Second, a Lambda that keeps itself alive in a loop is fragile and wasteful: you pay compute to move a cursor forward, forever.
        </p>
        <p className={p}>
          So there is no cursor. There is only one timestamp in DynamoDB: <code className={code}>baseStartedAt</code>, the point every loop is counted from. Everything else is arithmetic:
        </p>
        <pre tabIndex={0} className="bg-card border border-line rounded-xl p-5 overflow-x-auto my-7">
          <code className="font-mono text-[13px] leading-[1.75] whitespace-pre">{`cycleMs    = lastSequence × tickMs + halfTimeMs + pauseMs
elapsed    = now − baseStartedAt
cycleIndex = floor(elapsed / cycleMs)        // which loop are we on
within     = elapsed % cycleMs               // where inside the loop
sequence   = the last one with
             startOf(sequence) <= within     // half time stretches two of them`}</code>
        </pre>
        <p className={p}>
          The match clock &quot;runs&quot; 24/7 at zero cost, because it doesn’t run at all: it’s derived on demand. The loop wraps instantly, there’s no drift, and there’s nothing to crash. The simulated feed, further down, does run, but only while someone is active, and the match goes on without it.
        </p>
        <p className={p}>
          Clients sync through a single public GET (a Lambda Function URL) that returns the anchor plus <code className={code}>serverNow</code>. The browser computes <code className={code}>offset = serverNow − Date.now()</code> once, then derives everything from <code className={code}>Date.now() + offset</code>. The client’s <code className={code}>setInterval</code>&nbsp;doesn’t own any state, it just repaints from the shared clock. I verified it the honest way: three browsers side by side, same sequence, every tick.
        </p>
        <p className={p}>
          One guardian Lambda runs hourly via EventBridge, with a single job: make sure the anchor exists (an idempotent conditional write). It’s a safety net. If Rally ever moved to live games, that seam would become the match-transition logic.
        </p>

        <h2 className={h2}>Problem #2: a multiplayer leaderboard without a game loop</h2>
        <p className={p}>
          The signature feature: your picks and everyone else’s feed one shared leaderboard. The reflex architecture is a game server that runs all the time, advances the match, scores every pick and broadcasts the standings.
        </p>
        <p className={p}>
          My first version went to the other extreme. The WebSocket layer was a pure relay and every browser computed the leaderboard on its own. It worked, but it trusted every browser to refuse late picks.
        </p>
        <p className={p}>
          The current version keeps the best of both. The WebSocket layer (API Gateway WebSocket, one Lambda, DynamoDB) is a referee that only works when it is asked:
        </p>
        <ul className={ul}>
          <li><strong className="font-semibold">Picks:</strong> the Lambda derives the current event from the same anchor as the browser and refuses any pick outside its window. A valid pick is stored for the current loop.</li>
          <li><strong className="font-semibold">Secrecy:</strong> until picks close, other players only learn who has answered. The choices do not leave the server.</li>
          <li><strong className="font-semibold">Leaderboard:</strong> browsers ask for it when picks close, when a result lands and when it changes or becomes official. The Lambda computes it on the spot with the same TypeScript engine. No leaderboard is computed in between.</li>
        </ul>
        <p className={p}>
          Correct answers, points and ranks are never stored. Three details make that possible.
        </p>
        <p className={p}>
          <strong className="font-semibold">Identity is the connection.</strong> When you send a pick, the server never trusts a name inside the message. It uses the nickname attached to your <code className={code}>connectionId</code>. You cannot pick as someone else, because you can only speak through your own socket. A random token kept in the tab gives you your nickname and picks back after a reload or a dropped connection. Only a hash of it reaches the database.
        </p>
        <p className={p}>
          <strong className="font-semibold">Nickname uniqueness is an atomic lock.</strong> Two people claiming &quot;cobra&quot; in the same millisecond is a textbook race. I don’t solve it in code, DynamoDB does: the <code className={code}>join</code> route claims the name with a single conditional write. Conditional writes on the same key are serialized by the database, so there are never two owners. The loser gets a <code className={code}>name_taken</code> message and picks another name. The claim is a lease: a player who drops keeps the name for five minutes, then it is free again.
        </p>
        <p className={p}>
          <strong className="font-semibold">Everything that touches shared rendering must be deterministic.</strong> This one bit me twice.
        </p>
        <p className={p}>
          The CPU bots used to call <code className={code}>Math.random()</code>, which means every client saw different bots, and a shared leaderboard is impossible. The fix: seed a small PRNG (xmur3 → mulberry32, 32-bit integer ops only, so identical output on every JS engine) with <code className={code}>(cycleIndex, predictionId, botId)</code>. Same seed everywhere → same bot decisions everywhere, with zero communication. The bots still vary between loops, because the loop index is in the seed.
        </p>
        <p className={p}>
          Then ranking. Ties share a rank (10, 10, 10 → ranks 1, 1, 1, then 4, standard competition ranking), and tied players are ordered by name. My first tiebreak used <code className={code}>localeCompare()</code>, which depends on the runtime’s locale. Two clients in different locales could render the same standings in different orders. Deterministic means deterministic: I switched to plain code-unit comparison.
        </p>
        <p className={p}>
          The result is a leaderboard computed as a pure fold: <code className={code}>(loopIndex, sequence, stored picks, merged feed messages) → standings</code>. The server’s clock settles two things: whether a pick arrived in time, and when a missing message has been missing for too long. The visitor’s own clock is never an input.
        </p>

        <h2 className={h2}>Problem #3: the data can be late, duplicated or wrong</h2>
        <p className={p}>
          A match companion depends on a data provider, and its data is not always clean. So Rally has a made-up provider: one Lambda that sends the 2019 match message by message, with the same flaws. In every loop, one or two baskets come a few seconds late and some messages come twice. In every other loop, two baskets go to the wrong player before a correction, which changes who leads the scoring at half time.
        </p>
        <p className={p}>
          <strong className="font-semibold">The state is a merge, not a queue.</strong> Every message has an id and a version. The state of the match is the highest known version of each event, so the order of arrival and the copies change nothing. The browser and the Lambda run the same merge.
        </p>
        <p className={p}>
          <strong className="font-semibold">Provisional first, official later.</strong> A result counts as soon as it is known. A correction can still change it until the official message, which comes about nine seconds later. If a correction moves your points, the page tells you why.
        </p>
        <p className={p}>
          <strong className="font-semibold">A silent feed never stops the match.</strong> A message still missing three seconds after its time is filled in from the script. A log at the bottom of the page lists every message and never shows a filled-in one as received.
        </p>

        <h2 className={h2}>Honest limits</h2>
        <p className={p}>
          The server decides which picks count, but it cannot tell a person from a script. The origin check and the rate limits filter abuse. They do not prove identity.
        </p>
        <p className={p}>
          Shared play is capped at 50 simultaneous connections, to stay within the free capacity of the database. Beyond that, visitors still see the synced match and play solo.
        </p>
        <p className={p}>
          And it’s a replay, labeled as such: “Replay” sits right next to the logo. No fake &quot;live&quot;. The feed is simulated, and the page says so. It also knows the script, which is how it fills a gap. With a real provider, a gap would stay a gap. The seed is the real play-by-play of the bronze final: 73 events, every point attributed, quarter scores verified against the official box score. The interface is built around one line: the gap between the two teams, across the whole game.
        </p>
        <p className={p}>
          Also out of scope, permanently: real money. Rally is a fan-engagement game. No betting, ever.
        </p>

        <h2 className={h2}>Stack &amp; bill</h2>
        <ul className={ul}>
          <li><strong className="font-semibold">Frontend:</strong> Next.js (App Router), React, TypeScript. Deployed on Vercel.</li>
          <li><strong className="font-semibold">Engine:</strong> a framework-free TypeScript package (<code className={code}>@rally/engine</code>): event stream, feed script and merge, state folds, prediction resolution, seeded bots, leaderboard. Pure functions, no I/O: the same code runs in the browser and in the Lambdas.</li>
          <li><strong className="font-semibold">Backend:</strong> AWS SAM, eu-west-3, Node 24 on arm64. Six Lambdas (state read, guardian, WebSocket, campaign numbers, feed provider, feed receiver) and six DynamoDB tables: the anchor, connections, nickname leases, the picks of each loop, the messages of the feed and the daily totals of a fictional sponsor campaign. API Gateway WebSocket routes written as raw ApiGatewayV2 resources.</li>
          <li><strong className="font-semibold">Monthly bill:</strong> close to zero. One item read on page load, one hourly guardian invocation, and a feed and WebSocket messages only when someone is there. Derive-don’t-store is also a pricing strategy.</li>
        </ul>

        <p className="text-[17px] leading-[1.72] mt-10 mb-9">
          If you’re building fan engagement, second-screen experiences, or anything real-time in sports media, this is the kind of system I love designing.
        </p>

        <div className="border-t border-line pt-6 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[12px]">
          <Link href="/projets/rally" locale="en" className="text-cobalt-ink inline-flex items-center gap-1.5">
            <span aria-hidden="true">←</span> Back to Rally
          </Link>
          <Link href="/#contact" locale="en" className="text-cobalt-ink inline-flex items-center gap-1.5">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </section>
  );
}
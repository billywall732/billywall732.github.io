// Everything the site shows: the project cards on the home page, each project's
// page at /projects/<slug>/, the "Still on the Workbench" list, the Toolkit lists
// and "Proudly mediocre at".
//
// To add a project, copy one entry and change it, then run
//   node tools/make-pages.mjs
// to create its page at /projects/<slug>/.
//
//   slug        its address: /projects/<slug>/
//   name        the title
//   kicker      a short label ("Web App", "Game", ...)
//   icon        an emoji for its little tile
//   accent      its color (icon tile, badge, bullets, glow and Open App button)
//   tagline     one line, used in lists and as the page description
//   blurb       what it is: one or two sentences for a visitor
//   highlights  up to 3 short points: what they can do with it
//   why         why I built it
//   how         how it works, as a few short steps
//   status      where it's listed: 'live' (Production Ready - Live for Use, big cards), or
//               'rough' (works, not finished) and 'workshop' (still being built), which both go
//               in Projects Still on the Workbench (rough first). The Off the Clock counts come
//               from these too.
//   statusNote  where it stands right now
//   updated     the day this entry last changed in a way worth telling feed readers (YYYY-MM-DD).
//               Bump it when you change the project, then run node tools/make-pages.mjs (it
//               rewrites /feed.xml too)
//   next        what's next (the project page's "What's next")
//   tags        what it's built with, short, for the card. Any tool named here should also be in
//               toolkit (generic words like 'JavaScript' or 'Game' don't need to be).
//   toolkit     the Toolkit box: its main tools, six at most (see the note at the end of the file),
//               or leave it out for a project with no code yet
//   url         where it lives ('/my-repo/' for another GitHub Pages repo), or null
//   code        its GitHub repo, or null
//   follow      false hides the "Follow along" link (shown when there's no repo yet)
//   image       a screenshot of its cover page in img/ (1280 x 800), or null
//   art         when there's no image: 'chart', 'trivia', 'snowboard', 'wedding', 'dive', 'steps' or 'boat'
//
// Polished and rough projects show as big cards, in the order below; the first
// polished one is the widest. Workshop projects go in the compact list.
export const projects = [
  {
    slug: 'snow-and-surf-report',
    name: 'Snow and Surf Report',
    kicker: 'Web App',
    icon: '🌊',
    accent: '#14a39a',
    tagline: 'Hourly snow and surf ratings for 76 mountains and 52 beaches.',
    blurb: 'Find the best snow and surf every morning. Ratings for 76 mountains and 52 beaches, matched to your level, your board and your ski pass.',
    highlights: [
      'Today’s best bets for snow and surf at a glance',
      'Pin favorite spots to see snow, swell, tide and what to wear',
      'Morning alerts by email or phone when conditions line up',
    ],
    why: 'I was checking four different forecast sites every morning to decide whether to go to the mountains or the beach. I wanted one page with a simple 1–5 “should I go?” rating for every spot I care about.',
    how: [
      'Every hour, a GitHub Action pulls free public forecasts: Open-Meteo for snow and swell, NOAA for tides and buoys.',
      'It scores every mountain and beach from 1 to 5 and writes the results to a single report file.',
      'The site reads that file and draws the cards, charts and maps. There’s no server and no API key.',
      'Your profile (level, board, pass, home base) tunes the picks. Sign in with Google and the same Action emails you, or notifies your phone, on mornings something lines up.',
    ],
    status: 'live',
    statusNote: 'Live and updating every hour.',
    updated: '2026-11-08',
    next: [
      'A mountain bike trail conditions tab, based on recent rain',
      'A one-sentence morning verdict written by AI',
    ],
    tags: ['JavaScript', 'GitHub Actions', 'Supabase', 'Open-Meteo + NOAA'],
    toolkit: ['Supabase', 'Web Push', 'Node.js', 'GitHub Actions', 'Nodemailer', 'Open-Meteo + NOAA'],
    url: '/snow-surf/?cover', // short address: snow-surf/index.html redirects to /snow-surf-report/
    code: 'https://github.com/billywall732/snow-surf-report',
    image: '/img/snow-surf.webp',
  },
  {
    slug: 'fantasy-football',
    name: 'Fantasy Football',
    kicker: 'League Site',
    icon: '🏈',
    accent: '#5cc95f',
    tagline: 'Standings, live scores, awards and who owes an ice, for one fantasy league.',
    blurb: 'Everything about our fantasy league in one place: standings, live scores, awards, and who owes a Smirnoff Ice.',
    highlights: [
      'Live scores, updated every hour on Sundays',
      'Ices worked out automatically from every box score',
      'Standings and season awards at a glance',
    ],
    why: 'ESPN’s app answers “who won?” but not the questions our league actually argues about: who had the worst week, who’s on a heater, and who owes an ice. So I built the league its own site.',
    how: [
      'A script pulls the league’s scores and rosters from ESPN.',
      'A build step turns that data into a single fast page and publishes it to GitHub Pages.',
      'Scheduled refreshes run twice a day, and every hour on Sundays during games.',
      'Ices are worked out from the box scores the moment they lock in.',
    ],
    status: 'live',
    statusNote: 'Live for the 2026 season.',
    updated: '2026-11-11',
    next: [
      'More season awards and head-to-head history',
      'A recap of each week’s best and worst moments',
    ],
    tags: ['Node.js', 'ESPN Fantasy API', 'GitHub Actions', 'Cloudflare Workers'],
    toolkit: ['ESPN Fantasy API', 'Node.js', 'GitHub Actions', 'Cloudflare Workers', 'Nodemailer', 'GitHub Pages'],
    url: '/fantasy-football/',
    code: null,
    image: '/img/fantasy-football.webp',
  },
  {
    slug: 'slack-tide',
    name: 'Slack Tide',
    kicker: 'Boating Forecast',
    icon: '🚤',
    accent: '#2b8ad9',
    tagline: 'Wind, tides and seas for the Florida Keys, and what the day on the water is good for.',
    blurb: 'Plan a day on the water around the Florida Keys. Slack Tide reads the NOAA forecast, tides and buoys, then tells you which of eight boating activities are a go, a maybe or a no-go on the bay side and the ocean side, and the best time window for each. It installs on your phone like an app.',
    highlights: [
      'A go, maybe or no-go for eight activities, from lobstering to offshore fishing, for the bay side and the ocean side',
      'The best time window for today or tomorrow, plus a note on what changed since last night’s forecast',
      'Real NOAA wind, seas, tides and marine alerts, with lobster and stone crab seasons built in',
    ],
    why: 'Planning a day on the water in the Keys meant checking the wind, the tide chart, the marine forecast and the season calendar one by one, the night before and again in the morning. I wanted one phone screen that answers “is it a good boat day, and what should we do with it?”',
    how: [
      'One Cloudflare Worker serves the app and fetches and caches the free NOAA forecast, tide and buoy data.',
      'Each activity is scored for wind, seas, rain and tide on each side of the Keys. A marine alert, like a small craft advisory, sets the side it covers to no-go.',
      'Favorite fishing and diving spots are saved in Cloudflare KV, and changing them takes an edit code.',
      'A nightly job saves tomorrow’s forecast so the morning view can show what changed. The app also opens offline from your last saved forecast.',
    ],
    status: 'live',
    statusNote: 'Live. Install it on your phone from slacktide.offthewall.dev.',
    updated: '2026-12-10',
    next: [
      'Spot sheet with that spot’s own weather',
      'UV index on the hourly tab',
      'Fonts served from the app itself, for a faster first load',
    ],
    tags: ['React', 'Cloudflare Workers', 'Cloudflare KV', 'NOAA data'],
    toolkit: ['React', 'Vite', 'Cloudflare Workers', 'Cloudflare KV', 'NOAA data'],
    url: 'https://slacktide.offthewall.dev/',
    code: null,
    follow: false, // private repo
    image: '/img/slack-tide.webp',
  },
  {
    slug: 'budget-ledger',
    name: 'Budget Ledger',
    kicker: 'Money Tool',
    icon: '💸',
    accent: '#e8b130',
    tagline: 'Everyday and wedding budgets side by side.',
    blurb: 'Track everyday spending and a wedding budget side by side. Sign in with Google to keep it in your own private account, or try it with sample data first.',
    highlights: [
      'Budget vs. spending and cash flow at a glance',
      'Bring in months of expenses from Excel in one go',
      'Plan paychecks and see your take-home pay',
    ],
    why: 'Budgeting apps want your bank login and a monthly fee, and none of them handle planning a wedding next to normal life. I wanted something free, private, and shaped exactly the way I track money.',
    how: [
      'It’s one HTML file with no build step.',
      'Sign in with Google and your budget saves to your own account in Supabase, where security rules let only you read or change it. Google shares just your name and email.',
      'Without signing in you can try it with sample data; nothing you enter there is saved.',
      'Import months of expenses from an Excel template, with a preview and duplicate check before anything is added.',
    ],
    status: 'live',
    statusNote: 'Live and in daily use.',
    updated: '2026-11-08',
    next: [
      'Yearly summaries and year-over-year comparisons',
      'Smarter categories for imported expenses',
    ],
    tags: ['HTML', 'Supabase', 'Charts'],
    toolkit: ['Supabase', 'Google Sign-In', 'IndexedDB', 'SheetJS', 'SVG charts', 'Web Share API'],
    url: '/my-budget-ledger/cover.html',
    code: 'https://github.com/billywall732/my-budget-ledger',
    image: '/img/budget-ledger.webp',
  },
  {
    slug: 'contrail',
    name: 'Contrail',
    kicker: 'Travel Log',
    icon: '✈️',
    accent: '#9775fa',
    tagline: 'Every flight and hotel on one map, with the lounges my cards get me into.',
    blurb: 'A flight and hotel log: trips as flight strips, routes on a world map, a countdown to the next departure, and which lounges your cards open at every airport.',
    highlights: [
      'Routes on a world map, colored by how soon you fly',
      'Lounge access at each airport, based on the cards you carry',
      'A travel analytics page: miles, airlines, airports, countries',
    ],
    why: 'My trips lived in a hundred confirmation emails, and I could never remember which lounges my cards actually get me into. I wanted one page that answers “where have I been, where am I going, and where can I sit before the flight?”',
    how: [
      'Plain JavaScript and D3 draw the maps and charts. There’s no framework and no build step.',
      'Airports come from OurAirports’ public data, with time zones, so flight times and distances are worked out in the page.',
      'Lounge details are a hand-checked list. Each airport shows when it was last checked.',
      'The demo runs on made-up trips for “Alex & Jordan” that move with the calendar, so there’s always a trip coming up.',
      'Approved members sign in with Google and keep their own log, saved to their account. Next comes an import that reads booking confirmations from their Gmail, using Claude for emails without structured data.',
    ],
    status: 'live',
    statusNote: 'Live: a demo with sample data for everyone, and saved data for approved members.',
    updated: '2026-11-08',
    next: [
      'Gmail import of flight and hotel confirmations',
    ],
    tags: ['JavaScript', 'D3', 'OurAirports', 'Supabase'],
    toolkit: ['D3', 'TopoJSON', 'Supabase', 'OurAirports', 'Nominatim geocoding', 'Clipboard API'],
    url: '/contrail/cover/',
    code: 'https://github.com/billywall732/billywall732.github.io/tree/main/contrail',
    image: '/img/contrail.webp',
  },
  {
    slug: 'wallet',
    name: 'What’s in My Wallet?',
    kicker: 'Card Tracker',
    icon: '💳',
    accent: '#d9ab52',
    tagline: 'Every card I carry, which one to use, and when to keep, call or downgrade.',
    blurb: 'A credit card tracker: the best card for each kind of spending, credits used and left, sign-up bonus progress, 5/24, and a dated plan for every annual fee.',
    highlights: [
      'The best card for each category, by points value',
      'A renewal plan for every annual fee: when to call, what to downgrade to',
      'Credits, sign-up bonuses and 5/24 for everyone in the household',
    ],
    why: 'I kept paying annual fees I meant to cancel and forgetting which card earns what at the grocery store. I wanted a tracker that tells me what to do and when, not just a list of cards.',
    how: [
      'Plain JavaScript with no framework and no build step. Every rule (renewals, 5/24, retention timing) is ordinary code that runs in the page.',
      'Cards can be filled in from a catalog of common cards. Terms change often, so it says to check the issuer.',
      'The travel profile comes straight from Contrail, so card advice can weigh where you actually fly and stay. Approved members sign in with Google and their wallet saves to their account.',
      'Approved members can ask Claude about their cards and their wallet, through a small server that keeps the API key off the page and caps daily use.',
    ],
    status: 'live',
    statusNote: 'Live: a demo with sample data for everyone, and saved data for approved members.',
    updated: '2026-11-08',
    next: [
      'Ask Claude is live for approved members, through the AI Worker',
    ],
    tags: ['JavaScript', 'Rules engine', 'Supabase'],
    toolkit: ['Supabase', 'Claude API', 'Clipboard API', 'File downloads (Blob)', 'localStorage'],
    url: '/wallet/cover/',
    code: 'https://github.com/billywall732/billywall732.github.io/tree/main/wallet',
    image: '/img/wallet.webp',
  },
  {
    slug: 'wall-street-ledger',
    name: 'Wall Street Ledger',
    kicker: 'Investing Tool',
    icon: '📈',
    accent: '#6e7ff3',
    tagline: 'All your investment accounts in one place, with live prices.',
    blurb: 'See your investment accounts from different brokers in one place, with live prices and how your mix compares to your targets.',
    highlights: [
      'Import your broker statements in a couple of clicks',
      'Live prices, daily change and total gain or loss',
      'Saves privately to your own account',
    ],
    why: 'My investments are split across more than one broker, and none of them shows the whole picture or how my mix compares to the targets I set. This puts it all on one page.',
    how: [
      'Import the statement exports your brokers already give you. Each import shows a preview, checked against the statement’s own totals, before anything is saved.',
      'Live prices come through a small Cloudflare Worker, which keeps API keys out of the page.',
      'Sign in with Google and your holdings will save to your own account in Supabase, like the other apps here, where only you can read them.',
    ],
    status: 'rough',
    statusNote: 'Still on the workbench — a sample-data demo is coming.',
    // Shown under the title on its project page: nothing here is live yet
    notice: 'Coming soon — I’m building a sample-data demo first. Imports and live prices aren’t ready yet.',
    updated: '2026-11-12',
    next: [
      'Publish it',
      'Import from more brokers',
      'Charts of portfolio value over time',
      'A short weekly summary of what changed',
    ],
    tags: ['Cloudflare Workers', 'Live prices', 'Supabase'],
    // Supabase is the plan (Nov 2026); the code still saves to Google Drive until it moves over
    toolkit: ['Cloudflare Workers', 'Supabase', 'Google Sign-In', 'IndexedDB', 'SheetJS'],
    url: null,
    code: null,
    follow: false, // no repo yet
    image: null,
    art: 'chart',
  },
  {
    slug: 'quizzical',
    name: 'Quizzical',
    kicker: 'Daily Game',
    icon: '❓',
    accent: '#b46cf2',
    tagline: 'A daily round of trivia, the same questions for everyone.',
    blurb: 'A fresh round of trivia every day, the same questions for everyone. Keep your streak alive and see how you stack up against friends.',
    highlights: [
      'New questions every day at midnight',
      'Streaks and stats that track your best runs',
      'Share your score without spoiling the answers',
    ],
    why: 'I like daily games that take two minutes and give the group chat something to argue about. Trivia felt like the right one to build.',
    how: [
      'Everyone gets the same round each day, picked from a shared question bank.',
      'Your streak and stats are saved in your browser.',
      'A share button copies your score without giving away the answers.',
    ],
    status: 'workshop',
    statusNote: 'Sketching the question format.',
    updated: '2026-10-31',
    next: [
      'Build the question bank',
      'A first playable version',
    ],
    tags: ['JavaScript', 'Daily puzzles'],
    url: null,
    code: null,
    follow: false, // no repo yet
    image: null,
    art: 'trivia',
  },
  {
    slug: 'shred-lab',
    name: 'Shred Lab',
    kicker: 'Video Game',
    icon: '🏂',
    accent: '#38b6ff',
    tagline: 'A snowboarding game where your setup changes how you ride.',
    blurb: 'A snowboarding game where your setup matters. Build your board, bindings and stance, then feel the difference on every run.',
    highlights: [
      'Build and tune your own board setups',
      'Every setup rides differently: carve, float or pop',
      'Unlock new gear as you ride',
    ],
    why: 'In most snowboarding games, gear is just a skin. I wanted one where board flex, bindings and stance change how the run feels, the way they do on the mountain.',
    how: [
      'Each piece of gear has a few stats, like flex, edge hold and pop.',
      'Those stats change how the board turns, floats and jumps.',
      'Runs earn new gear to try.',
    ],
    status: 'workshop',
    statusNote: 'Prototyping how the board handles.',
    updated: '2026-10-31',
    next: [
      'A first playable run',
      'The gear builder',
    ],
    tags: ['JavaScript', 'Game'],
    url: null,
    code: null,
    image: null,
    art: 'snowboard',
  },
  {
    slug: 'wall-wedding',
    name: 'Wall Wedding',
    kicker: 'Wedding Site',
    icon: '💍',
    accent: '#ef6f8c',
    tagline: 'Schedule, travel, registry and RSVPs for our wedding guests.',
    blurb: 'Everything guests need for the big day: the schedule, travel and places to stay, the registry, and RSVPs, all in one place.',
    highlights: [
      'RSVP online in about a minute',
      'Schedule, maps and travel tips',
      'A countdown to the big day',
    ],
    why: 'Wedding website builders are fine, but this one is ours and fits right in with everything else here.',
    how: [
      'One Cloudflare Worker serves the whole site: the schedule, travel guides, places to stay and the registry.',
      'Each household gets its own invite link. Guests answer for everyone in their household on a custom RSVP form and get a personal confirmation email.',
      'An admin desk behind a Google sign-in shows every RSVP, with a CSV export and visit stats.',
      'A photo gallery where guests can upload and browse photos and videos, opening in the wedding month.',
    ],
    status: 'live',
    statusNote: 'Live for our guests.',
    updated: '2026-11-30',
    next: [
      'Open the photo gallery for the wedding month',
    ],
    tags: ['Cloudflare Workers', 'Cloudflare D1', 'Resend'],
    toolkit: ['Astro', 'Cloudflare Workers', 'Cloudflare D1', 'Resend', 'Google Sheets', 'Cloudflare Access'],
    url: null,
    code: null,
    follow: false, // private repo, and guests get their own invite link
    image: null,
    art: 'wedding',
  },
  {
    slug: 'krillion-code-breaker',
    name: 'Krillion Code Breaker',
    kicker: 'Billy vs. Bot',
    icon: '🤿',
    accent: '#23b5c4',
    tagline: 'Press Run and watch a Claude-powered bot play krillion.io’s daily dive against me.',
    blurb: 'A bot that plays krillion.io’s daily trivia dive once a day on its own account, picking each answer with Claude under the same 25-second clock. Press Run on the page and watch it play live, then see whether it beat my score.',
    highlights: [
      'One button starts the bot; a live play-by-play and screenshots show it diving',
      'Prompts, answers and screenshots stay hidden until I’ve played that day (or you reveal them)',
      'A running record: wins, streaks, averages and best dives, me vs. the bot',
    ],
    // Extra sections on the project page (optional): { title, text, items }
    notes: [
      {
        title: 'How the bot plays fair',
        items: [
          'It reads each prompt from the page text, the same words a person sees. It never looks at Krillion’s network traffic, code or storage for answers.',
          'One dive a day on its own account. The Run button locks once the day’s dive has started (Krillion resets at midnight Eastern).',
          'Claude gets the prompt during the countdown, and the bot types one answer inside the 25 seconds at a human pace.',
          'Ads and analytics are blocked so it never adds fake views to Krillion’s numbers. If Krillion shows a challenge or a rate limit, the bot stops for the day instead of working around it.',
        ],
      },
      {
        title: 'The rules',
        text: 'Seven open-ended prompts a day, the same for everyone, 25 seconds each. Rarer accepted answers score more: Plankton 10, Too Clever 15, Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100. Each point is 10 meters of depth, so a perfect dive is 700.',
      },
    ],
    why: 'I play Krillion most mornings and kept landing in the 400s. I wanted to know whether a language model would do better at finding the rare answer, and building a fair opponent was more fun than a trainer.',
    how: [
      'The page asks a Cloudflare Worker to start the day’s dive. The Worker claims the day in a D1 database so it can only run once, then starts a GitHub Actions job.',
      'The job opens krillion.io in Chrome with Playwright, signed in as the bot, reads each prompt off the screen and asks Claude for one rare-but-valid answer.',
      'While it plays it sends a play-by-play and a screenshot about once a second to the Worker, and the page polls for them.',
      'Afterwards it reads the friends leaderboard, so my score and the bot’s land side by side in the history.',
    ],
    status: 'live',
    statusNote: 'Plays krillion.io’s daily dive against me, once a day.',
    updated: '2026-11-07',
    next: [
      'Track which kinds of prompts the bot wins and loses',
    ],
    tags: ['Playwright', 'Claude API', 'Cloudflare Workers'],
    toolkit: ['Playwright', 'Claude API', 'Cloudflare Workers', 'Cloudflare D1', 'GitHub Actions'],
    url: '/code-breaker/',
    code: null,
    image: '/img/code-breaker.webp',
    art: 'dive',
  },
  {
    slug: 'loop-lab',
    name: 'Loop Lab',
    kicker: 'Music Toy',
    icon: '🎛️',
    accent: '#ff4fa3',
    tagline: 'A 16-step loop maker with sounds built from scratch in the browser.',
    blurb: 'A one-bar step sequencer: six sounds, a 16-step grid, tempo, and play. Every sound is synthesized with Web Audio, so there are no samples, no sign-in and nothing uploaded.',
    highlights: [
      'Kick, snare, hi-hat, clap, bass and lead, all synthesized',
      'Tempo from 60 to 180 BPM, with mute and pitch per sound',
      'Save three patterns in your browser, or export a WAV',
    ],
    why: 'I wanted to understand how drum machines make sound without samples, and a step grid is the most fun way to hear it.',
    how: [
      'Each sound is a few Web Audio nodes: oscillators and noise, shaped by filters and envelopes.',
      'A look-ahead scheduler queues each step a fraction of a second early, so timing stays tight.',
      'Patterns save to three slots in your browser; the WAV export renders four loops offline.',
    ],
    status: 'workshop',
    statusNote: 'A drum machine in the works — not playable yet.',
    notice: 'Not built yet, so there’s nothing to try. This is what I’m planning.',
    updated: '2026-11-12',
    next: [
      'Still deciding what comes next',
    ],
    tags: ['JavaScript', 'Web Audio'],
    toolkit: ['Web Audio API', 'localStorage'],
    url: null, // not built yet: no "Open App" or "Try it right here" (the /loop-lab/ folder stays unlinked)
    code: null,
    image: null,
    art: 'steps',
  },
  {
    slug: 'signal-doctor',
    name: 'Signal Doctor',
    kicker: 'Chat App',
    icon: '🩺',
    accent: '#8fcc3d',
    tagline: 'A bilingual chat that walks friends and family through Wi-Fi, internet and phone fixes, one step at a time.',
    blurb: 'A phone-friendly chat in English and Spanish that helps friends and family fix slow Wi-Fi, a dead internet connection or bad cell service. It asks a couple of plain questions, then gives one step at a time.',
    highlights: [
      'Tap a button or type the problem in your own words, in English or Spanish',
      'One step at a time, with “Show me how” and “Why?” on every step',
      'When it can’t fix it, a summary to copy and text to me',
    ],
    why: 'I’m the family’s tech support. Most calls are the same handful of Wi-Fi, internet and phone fixes, so I wanted something that walks people through them the way I would, in English or Spanish, before they call me.',
    how: [
      'Every fix is a step-by-step playbook I wrote, so the steps never come from AI.',
      'A small language model on the server matches what you type to the right playbook. Claude only steps in when it isn’t sure.',
      'Side questions get short answers from public FCC and OpenWrt guides, with links to the source.',
      'Nothing is stored: each chat lives in memory and is gone when you close it.',
    ],
    status: 'live',
    statusNote: 'Live now, but you need my approval and a password to get in. It will move to Google Cloud later.',
    updated: '2026-12-01',
    next: [
      'Test it against real conversations in both languages',
      'Try it with family on their phones',
      'Put it online',
    ],
    tags: ['Python', 'LangGraph', 'Claude API', 'Gradio'],
    toolkit: ['LangGraph', 'LlamaIndex + Chroma', 'e5 + BM25 hybrid search', 'scikit-learn router', 'Claude API', 'Gradio + Cloudflare Tunnel'],
    url: 'https://signal.offthewall.dev',
    code: 'https://github.com/billywall732/signal-doctor',
    follow: false,
    image: '/img/signal-doctor.webp',
  },
];

// About each project's toolkit (the Toolkit box on Workshop): six tools at most. Only tools found
// in that app's own code (its repo, or its folder here) belong in it, plus a data source the app is
// built on (Open-Meteo + NOAA, OurAirports, the ESPN API). Features that are built but switched off
// don't count yet. Wallet's Ask Claude is live, through the AI Worker (worker-ai/). A project with
// no code yet (Quizzical, Shred Lab) has no toolkit. Where each one was checked (Nov 2026):
//   snow-surf-report: scripts/fetch-report.mjs (Open-Meteo incl. marine; NOAA NDBC buoys and
//     CO-OPS tides), js/account.js (Supabase), js/alerts.js + scripts/email (Web Push,
//     Nodemailer), .github/workflows/update-report.yml (Actions, Pages), scripts/*.mjs (Node)
//   the league repo: fetch.mjs (ESPN, Google Sheets), notify.mjs (Nodemailer), worker-refresh
//     (a Cloudflare Worker calling the GitHub API), .github/workflows/deploy.yml (Actions, Pages)
//   my-budget-ledger: index.html (Supabase with Google sign-in, IndexedDB, SheetJS, SVG charts, Web Share)
//   slack-tide (private repo, Dec 2026): package.json (React, Vite), wrangler.jsonc (a KV namespace, a Cron
//     Trigger), worker/sources (NWS forecast and alerts, CO-OPS tides, NDBC buoys)
//   portfolio-ledger: index.html (Google sign-in, Drive v3 for now, IndexedDB, SheetJS), worker/src (Finnhub, CoinGecko)
//   contrail/: d3 + topojson + world-atlas/us-atlas, Nominatim (app.js), OurAirports
//     (tools/build-airports.mjs), Supabase for members (shared/store.js)
//   wallet/: Supabase for members (shared/store.js), Ask Claude (app.js → shared/ai.js → worker-ai/),
//     navigator.clipboard, saveFile (Blob downloads), localStorage
//   the wedding repo (private): Astro, one Cloudflare Worker with D1, Resend email, Google Sheets
//     backup, Cloudflare Access for the admin desk
//   code-breaker/: an SVG score chart, localStorage. loop-lab/: Web Audio, localStorage
//   signal-doctor (Dec 2026): signal_doctor/graph (LangGraph), signal_doctor/rag (LlamaIndex + Chroma,
//     multilingual-e5-small embeddings, rank-bm25 hybrid search in retriever.py, a scikit-learn router in
//     router.py), signal_doctor/llm.py (Claude Haiku, fallback only), app.py (Gradio). Served from a
//     self-hosted PC through a Cloudflare Tunnel (start-public.bat); moving to Google Cloud later

// "Under the Hood" on Workshop (#under-the-hood): what each app talks to. Apps are listed by slug;
// their name, icon, accent and kicker come from projects above. Each service sits in the middle
// column (what runs the apps) or the right one (data and services) and has a type, which picks its
// color. A wire is [from, to, the apps whose path it's on, planned?]; planned wires are dashed.
// Steps may use <b> (fixed strings, shown as HTML). Keep it public-safe: no Worker script names,
// Worker addresses, repo names, project IDs or anything about secrets, and never the wedding
// site's domain.
export const hood = {
  types: {
    worker: 'Cloudflare Worker',
    job: 'Scheduled job',
    data: 'Data',
    api: 'Outside service',
    ai: 'AI',
    browser: 'Runs in the browser',
    server: 'Self-hosted server',
  },
  apps: [
    { slug: 'snow-and-surf-report',
      blurb: 'No server at all for the forecast. One scheduled job does the heavy lifting and leaves a file for the page to draw.',
      steps: [
        'Every hour a <b>GitHub Action</b> pulls free forecasts from <b>Open-Meteo</b> and <b>NOAA</b>, scores 76 mountains and 52 beaches 1 to 5, and writes one report file.',
        'The page reads that file and draws the cards, charts and maps.',
        'Sign in with Google and your profile saves to <b>Supabase</b>.',
        'The same job sends morning alerts by <b>email and Web Push</b> when your conditions line up.',
      ] },
    { slug: 'fantasy-football',
      blurb: 'A static page that rebuilds itself on a schedule, plus a small API for the thing a static page can’t do.',
      steps: [
        'A <b>GitHub Action</b> pulls scores and rosters from <b>ESPN</b> and the league’s ice tally from <b>Google Sheets</b> twice a day, and every hour on Sundays, then rebuilds the page.',
        'The Refresh button asks the <b>Refresh API</b> to start that rebuild now. It holds the GitHub key, so the page never does.',
        'Visits are counted by <b>GoatCounter</b>. The <b>Stats API</b> fetches those counts every 10 minutes and keeps them in <b>Cloudflare KV</b>.',
        'Score emails go out from the same job.',
      ] },
    { slug: 'krillion-code-breaker',
      blurb: 'The busiest path on the site: an API, a database, a scheduled job, a real browser and Claude.',
      steps: [
        'Press Run and the <b>Code Breaker API</b> claims the day in <b>D1</b>, so the bot can only dive once.',
        'It starts a <b>GitHub Actions</b> job, which opens krillion.io in <b>headless Chrome</b> with Playwright.',
        'For each prompt it asks <b>Claude</b> for one rare-but-valid answer and types it within 25 seconds.',
        'Play-by-play and screenshots flow back to the API, and the page polls for them.',
      ] },
    { slug: 'contrail',
      blurb: 'Mostly runs in the page. The server pieces are sign-in, saved trips, and Claude reading booking emails.',
      steps: [
        '<b>D3</b> draws the map from <b>OurAirports</b> data; <b>Nominatim</b> finds places by name.',
        'Approved members sign in with Google and their trips save to <b>Supabase</b>.',
        'Gmail import reads booking emails from <b>Gmail</b> right in your browser. One without booking details built in goes to the <b>Assistant API</b>, which checks you’re a member, caps daily use and asks <b>Claude</b> to pull out the flights and stays.',
      ] },
    { slug: 'wallet',
      blurb: 'A rules engine in the page, with saved wallets and an Ask Claude feature behind the same Assistant API as Contrail.',
      steps: [
        'Every rule (renewals, 5/24, retention timing) runs in your browser.',
        'Members’ wallets save to <b>Supabase</b>; the travel profile comes from Contrail.',
        'Ask about your cards and the <b>Assistant API</b> sends the question to <b>Claude</b>, keeping the key off the page.',
      ] },
    { slug: 'slack-tide',
      blurb: 'One Cloudflare Worker serves the phone app and does all the fetching, so the page never talks to NOAA directly.',
      steps: [
        'Open the app and the <b>Slack Tide API</b> fetches the hourly forecast, marine alerts, tides and buoy readings from <b>NOAA</b>, and keeps them for half an hour.',
        'Each activity’s score is worked out in your browser from that one forecast.',
        'Favorite spots are shared and saved in <b>Cloudflare KV</b>. Saving one needs an edit code.',
        'Every night a <b>Cloudflare Cron</b> job saves tomorrow’s forecast, so the next morning can show what changed.',
      ] },
    { slug: 'budget-ledger',
      blurb: 'The simplest wiring here: one HTML file and one database.',
      steps: [
        'One HTML file, no build step. Excel imports and charts run in your <b>browser</b>.',
        'Sign in with Google and your ledger saves to <b>Supabase</b>, where security rules let only you read it.',
      ] },
    { slug: 'wall-wedding',
      blurb: 'The one site here that runs fully on Cloudflare: a single Wedding API serves the guest pages and every wedding tool behind them.',
      steps: [
        '<b>Guest site:</b> the pages, travel guides and registry are files bundled into the <b>Wedding API</b>.',
        '<b>Personal invites:</b> each household gets its own link, which opens a greeting by name.',
        '<b>RSVP:</b> guests find their household and answer for everyone in it. Answers save to <b>Cloudflare D1</b>, a copy goes to <b>Google Sheets</b>, and <b>Resend</b> sends a personal confirmation email.',
        '<b>Admin desk:</b> behind <b>Cloudflare Access</b> with Google sign-in. RSVP list and CSV export, visit stats from <b>GoatCounter</b>, site mode and link checks.',
        '<b>Weekly check:</b> every Monday <b>Cloudflare Cron</b> wakes the API to test the outside links and back up to <b>Google Sheets</b>.',
        '<b>Photo gallery:</b> opens in the wedding month. Guests will upload and browse photos and videos, stored on <b>Cloudflare R2</b>.',
      ] },
    { slug: 'signal-doctor',
      blurb: 'The one app here with its own server: a Python chat on a self-hosted PC, reached through a Cloudflare Tunnel.',
      steps: [
        '<b>Cloudflare Tunnel</b> connects signal.offthewall.dev to the <b>Signal Doctor server</b>, and a password keeps it to friends and family.',
        'Tap a button or type the problem in English or Spanish. A <b>scikit-learn</b> router, using <b>multilingual-e5-small</b> embeddings, matches it to one of my playbooks.',
        '<b>LangGraph</b> walks that playbook one step at a time in a <b>Gradio</b> chat. Every step comes from a playbook I wrote, never from AI.',
        'Only when a question falls outside the playbooks does <b>Claude Haiku</b> answer, from public FCC and OpenWrt guides found with BM25 + vector hybrid search in <b>LlamaIndex</b> and <b>Chroma</b>. A daily cap limits Claude calls.',
        'Provider pages are linked, never copied. No conversation is stored: each chat lives in memory and is gone when you close it.',
      ] },
    // On the workbench: a dashed outline and a wrench, listed last
    { slug: 'wall-street-ledger', bench: true,
      blurb: 'On the workbench. The dashed lines are the plan, not what’s live.',
      steps: [
        'Statement imports run in your <b>browser</b>.',
        'A <b>Prices API</b> will fetch live prices from <b>Finnhub</b> and <b>CoinGecko</b> and keep those keys off the page.',
        'Holdings save to your own <b>Google Drive</b>.',
      ] },
    { slug: 'loop-lab', bench: true,
      blurb: 'On the workbench. Nothing leaves your browser.',
      steps: ['Every sound is built with the <b>Web Audio API</b>, and patterns save in your browser.'] },
  ],
  mid: [
    { id: 'refresh', type: 'worker', name: 'Refresh API', sub: 'Cloudflare Worker · starts a rebuild on demand' },
    { id: 'actions', type: 'job', name: 'GitHub Actions', sub: 'Scheduled and on-demand jobs' },
    { id: 'chrome', type: 'job', name: 'Headless Chrome', sub: 'Playwright, inside GitHub Actions' },
    { id: 'codebreaker', type: 'worker', name: 'Code Breaker API', sub: 'Cloudflare Worker · Run button, once a day' },
    { id: 'cron', type: 'job', name: 'Cloudflare Cron', sub: 'Timed runs for the Stats, Code Breaker, Wedding and Slack Tide APIs' },
    { id: 'stats', type: 'worker', name: 'Stats API', sub: 'Cloudflare Worker · visit counts every 10 min' },
    { id: 'assistant', type: 'worker', name: 'Assistant API', sub: 'Cloudflare Worker · Claude calls, member check, daily cap' },
    { id: 'prices', type: 'worker', name: 'Prices API', sub: 'Cloudflare Worker · keeps price keys private', planned: true },
    { id: 'access', type: 'api', name: 'Cloudflare Access', sub: 'Google sign-in gate for the admin desk' },
    { id: 'wedding-api', type: 'worker', name: 'Wedding API', sub: 'Cloudflare Worker · guest site, RSVPs, admin desk' },
    { id: 'slack-tide-api', type: 'worker', name: 'Slack Tide API', sub: 'Cloudflare Worker · serves the app, caches NOAA, saves spots' },
    { id: 'browser', type: 'browser', name: 'Your browser', sub: 'Web Audio, SheetJS, IndexedDB' },
    { id: 'tunnel', type: 'api', name: 'Cloudflare Tunnel', sub: 'Password gate in front of a self-hosted server' },
    { id: 'sd-server', type: 'server', name: 'Signal Doctor server', sub: 'Python, LangGraph and Gradio on a self-hosted PC' },
  ],
  right: [
    { id: 'weather', type: 'api', name: 'Open-Meteo + NOAA', sub: 'Snow, swell, tides, buoys, boating forecasts' },
    { id: 'notify', type: 'api', name: 'Email + Web Push', sub: 'Morning alerts and score emails' },
    { id: 'espn', type: 'api', name: 'ESPN Fantasy', sub: 'Scores and rosters' },
    { id: 'goatcounter', type: 'api', name: 'GoatCounter', sub: 'Cookie-free visit counts' },
    { id: 'krillion', type: 'api', name: 'krillion.io', sub: 'Played in a real browser' },
    { id: 'claude', type: 'ai', name: 'Claude API', sub: 'Reads emails, answers, plays' },
    { id: 'cf-data', type: 'data', name: 'Cloudflare D1 + KV', sub: 'Small tables and caches' },
    { id: 'supabase', type: 'data', name: 'Supabase', sub: 'Postgres and Google sign-in' },
    { id: 'drive', type: 'data', name: 'Google Drive', sub: 'Saved holdings, in your own Drive' },
    { id: 'airports', type: 'api', name: 'OurAirports + Nominatim', sub: 'Airports and places' },
    { id: 'gmail', type: 'api', name: 'Gmail', sub: 'Booking emails, read in your browser' },
    { id: 'markets', type: 'api', name: 'Finnhub + CoinGecko', sub: 'Live prices', planned: true },
    { id: 'sheets', type: 'api', name: 'Google Sheets', sub: 'League ice tally, RSVP copy and backup' },
    { id: 'resend', type: 'api', name: 'Resend', sub: 'RSVP confirmation emails' },
    { id: 'r2', type: 'data', name: 'Cloudflare R2', sub: 'Photo gallery · opens in the wedding month' },
    { id: 'chroma', type: 'data', name: 'Chroma + e5', sub: 'FCC and OpenWrt passages, on the same server' },
  ],
  wires: [
    ['snow-and-surf-report', 'actions', ['snow-and-surf-report']],
    ['actions', 'weather', ['snow-and-surf-report']],
    ['actions', 'notify', ['snow-and-surf-report', 'fantasy-football']],
    ['snow-and-surf-report', 'supabase', ['snow-and-surf-report']],
    ['fantasy-football', 'actions', ['fantasy-football']],
    ['fantasy-football', 'refresh', ['fantasy-football']],
    ['refresh', 'actions', ['fantasy-football']],
    ['actions', 'espn', ['fantasy-football']],
    ['actions', 'sheets', ['fantasy-football']],
    ['fantasy-football', 'goatcounter', ['fantasy-football']],
    ['cron', 'stats', ['fantasy-football']],
    ['stats', 'goatcounter', ['fantasy-football']],
    ['stats', 'cf-data', ['fantasy-football']],
    ['krillion-code-breaker', 'codebreaker', ['krillion-code-breaker']],
    ['codebreaker', 'cf-data', ['krillion-code-breaker']],
    ['codebreaker', 'actions', ['krillion-code-breaker']],
    ['actions', 'claude', ['krillion-code-breaker']],
    ['actions', 'chrome', ['krillion-code-breaker']],
    ['chrome', 'krillion', ['krillion-code-breaker']],
    ['cron', 'codebreaker', ['krillion-code-breaker']],
    ['contrail', 'supabase', ['contrail']],
    ['contrail', 'airports', ['contrail']],
    ['contrail', 'gmail', ['contrail']],
    ['contrail', 'assistant', ['contrail']],
    ['assistant', 'claude', ['contrail', 'wallet']],
    ['assistant', 'cf-data', ['contrail', 'wallet']],
    ['assistant', 'supabase', ['contrail', 'wallet']],
    ['wallet', 'supabase', ['wallet']],
    ['wallet', 'assistant', ['wallet']],
    ['slack-tide', 'slack-tide-api', ['slack-tide']],
    ['slack-tide-api', 'weather', ['slack-tide']],
    ['slack-tide-api', 'cf-data', ['slack-tide']],
    ['cron', 'slack-tide-api', ['slack-tide']],
    ['budget-ledger', 'supabase', ['budget-ledger']],
    ['budget-ledger', 'browser', ['budget-ledger']],
    ['wall-street-ledger', 'browser', ['wall-street-ledger']],
    ['wall-street-ledger', 'prices', ['wall-street-ledger'], true],
    ['prices', 'markets', ['wall-street-ledger'], true],
    ['wall-street-ledger', 'drive', ['wall-street-ledger']],
    ['loop-lab', 'browser', ['loop-lab']],
    ['wall-wedding', 'wedding-api', ['wall-wedding']],
    ['wedding-api', 'cf-data', ['wall-wedding']],
    ['wall-wedding', 'access', ['wall-wedding']],
    ['cron', 'wedding-api', ['wall-wedding']],
    ['wedding-api', 'goatcounter', ['wall-wedding']],
    ['wedding-api', 'sheets', ['wall-wedding']],
    ['wedding-api', 'resend', ['wall-wedding']],
    ['wedding-api', 'r2', ['wall-wedding'], true], // the gallery opens in the wedding month
    ['signal-doctor', 'tunnel', ['signal-doctor']],
    ['tunnel', 'sd-server', ['signal-doctor']],
    ['sd-server', 'chroma', ['signal-doctor']],
    ['sd-server', 'claude', ['signal-doctor']],
  ],
};
// Where each wire was checked (Nov 2026):
//   contrail/: shared/store.js (Supabase), tools/build-airports.mjs (OurAirports), app.js (Nominatim),
//     gmail.js (reads Gmail in the browser; posts emails without booking data to the Assistant API)
//   wallet/: shared/store.js (Supabase), app.js askWallet via shared/ai.js (Assistant API)
//   worker-ai/: wrangler.toml + src (Claude, a KV daily counter, the member check against Supabase)
//   worker-stats/: wrangler.toml + src (a 10-minute cron, GoatCounter for this site and the league,
//     summaries kept in KV). The league page itself only counts visits with GoatCounter; it never
//     calls the Stats API, which serves the hidden /stats/ page.
//   the league repo: fetch.mjs (ESPN, the ice tally from Google Sheets), notify.mjs (email), the
//     refresh Worker (GitHub API), page templates (GoatCounter)
//   the Krillion folders: worker wrangler.toml (crons, D1), runner (Playwright, Claude in answer.mjs)
//   snow-surf-report, my-budget-ledger, portfolio-ledger, loop-lab/: as in the Toolkit note above.
//     portfolio-ledger saves to Google Drive today and has no Supabase code yet, so no Supabase wire;
//     its Prices API is planned, so dashed
//   slack-tide: as in the Toolkit note above. The weather wire is NWS, CO-OPS and NDBC (all NOAA); the
//     Cron Trigger saves tomorrow's forecast to KV each night
//   signal-doctor: as in the Toolkit note above. Claude is called from signal_doctor/llm.py only when a
//     question is off-script, capped per session and per day (SD_DAILY_LLM_CALLS)
//   Wall Wedding: its own private repo. Its gallery storage (R2) is switched on in the wedding month,
//     so that wire is dashed

// "Off the clock". rating is how good I am, out of 5. photos are the ones in
// clockPhotos below that tapping the block shows (tap again for the next one).
export const hobbies = [
  { icon: '🏂', name: 'Snowboarding', rating: 4, photos: ['snowboarding', 'ski-mountain'] },
  { icon: '🚵', name: 'Mountain biking', rating: 4, photos: ['mountain-biking', 'mtb-crash'] },
  { icon: '🏄', name: 'Surfing', rating: 2, photos: ['surfing'] },
  { icon: '⛳', name: 'Golf', rating: 1, photos: ['golfing'] },
  { icon: '🥾', name: 'Hiking', rating: 4, photos: ['hiking'] },
  { icon: '🦞', name: 'Lobstering', rating: 3, photos: ['lobstering'] },
  { icon: '🛶', name: 'Kayaking', rating: 4, photos: ['kayaking', 'sea-cave-kayaking', 'river-kayaking'] },
  { icon: '🏹', name: 'Archery', rating: 4, photos: ['archery-group'] },
];

// The photo carousel on "Off the clock", in the order it plays. Each is
// img/clock/<id>.webp. To add one: put the original in photos/ (not committed)
// and run, from the repo folder:
//   ffmpeg -i photos/Name.jpeg -map_metadata -1 -vf "scale='if(gt(iw,ih),min(1400,iw),-2)':'if(gt(iw,ih),-2,min(1400,ih))'" -c:v libwebp -quality 72 img/clock/name.webp
// -map_metadata -1 strips the location and camera data from the photo.
// focus: [where the people are, where the top person's head is], as fractions of the photo's
// height (0 top, 1 bottom). The carousel frames each photo on the people, keeping that head in view.
export const clockPhotos = [
  { id: 'snowboarding', focus: [0.64, 0.32], caption: 'Snowboarding', alt: 'Snowboarding down a groomed run with snowy peaks behind' },
  { id: 'mountain-biking', focus: [0.62, 0.45], caption: 'Mountain biking', alt: 'A selfie with a mountain bike on one shoulder, green canyons behind' },
  { id: 'surfing', focus: [0.63, 0.42], caption: 'Surfing', alt: 'Carrying a surfboard down the beach in a wetsuit' },
  { id: 'golfing', focus: [0.58, 0.33], caption: 'Golf (mostly the cart)', alt: 'A selfie in a golf cart on the course' },
  { id: 'lobstering', focus: [0.5, 0.25], caption: 'Lobstering', alt: 'Diving headfirst toward the sea floor in clear blue water' },
  { id: 'kayaking', focus: [0.55, 0.33], caption: 'Kayaking', alt: 'Two people paddling a red kayak with an American flag paddle' },
  { id: 'hiking-peak', focus: [0.67, 0.59], caption: 'Hiking', alt: 'Two hikers sitting on a rocky summit above the clouds' },
  { id: 'horses', focus: [0.52, 0.07], caption: 'Horseback riding', alt: 'Riding a horse along a bluff above the ocean' },
  { id: 'ski-mountain', focus: [0.55, 0.3], caption: 'Snowboarding', alt: 'A chairlift climbing toward snowy mountain peaks' },
  { id: 'sea-cave-kayaking', focus: [0.8, 0.6], caption: 'Sea cave kayaking', alt: 'Two kayakers cheering under the orange rock of a sea cave' },
  { id: 'skydiving', focus: [0.5, 0.4], caption: 'Skydiving', alt: 'A parachute coming in to land over a green field' },
  { id: 'atv', focus: [0.62, 0.34], caption: 'Dune riding', alt: 'Riding a yellow ATV on sand dunes' },
  { id: 'mtb-crash', focus: [0.55, 0.28], caption: 'Mountain biking, the other half', alt: 'Sitting on a rocky trail next to a fallen mountain bike' },
  { id: 'stand-up-paddle', focus: [0.53, 0.47], caption: 'Stand-up paddling', alt: 'Paddleboarding down a turquoise river through mangroves' },
  { id: 'archery-group', focus: [0.6, 0.25], caption: 'Archery with the crew', alt: 'A group selfie at an archery range, bows in hand' },
  { id: 'hiking-dog', focus: [0.6, 0.42], caption: 'Hiking with a trail buddy', alt: 'A hiker crouching to pet a dog on a dry hillside trail' },
  { id: 'river-kayaking', focus: [0.82, 0.65], caption: 'River kayaking', alt: 'Kayaking down a river past trees with a flag paddle' },
  { id: 'horsebackriding', focus: [0.62, 0.36], caption: 'Horseback riding', alt: 'A selfie on horseback at sunset with another rider behind' },
  { id: 'hiking', focus: [0.65, 0.51], caption: 'Hiking', alt: 'Hikers on a trail above a sea of clouds' },
  { id: 'scuba-diving', focus: [0.72, 0.62], caption: 'Scuba diving', alt: 'A diver far below in deep green-blue water' },
  { id: 'mountains', focus: [0.65, 0.45], caption: 'Road trip', alt: 'A highway leading toward snowy mountains' },
  { id: 'billy', focus: [0.62, 0.32], caption: 'Off the clock, officially', alt: 'Standing on a balcony above palm trees with a drink' },
];

// The footer strip
export const contact = {
  github: 'https://github.com/billywall732',
  issues: 'https://github.com/billywall732/billywall732.github.io/issues/new',
};

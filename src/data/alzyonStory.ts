// Copy for the long-form Alzyon case study (src/components/alzyon/AlzyonStory.tsx).
// Every figure on the screens is made-up sample data.
// The product name in all text is Alzyon. The screens keep Anu's original logo (her call, 2026-12-16).

import type { Check, MoreScreen } from '@/components/story/StoryParts'
import type { StoryImage } from './collegeErpStory'
import type { Act } from '@/components/alzyon/Interaction'

const F = '/case-studies/alzyon/final'
// Focus areas and clicks are in each screen's own 1440-wide pixels.
const img = (file: string, height: number, alt: string, width = 1440): StoryImage => ({ src: `${F}/${file}`, width, height, alt })


const SHOT = {
  terminal: img('a01-terminal.webp', 900, 'Trading terminal: chart, market regime gauge, watchlist and live trades'),
  working: img('a02-research-working.webp', 901, 'Quant Lab research: the agent shows each step while it works'),
  research: img('a03-research-result.webp', 901, 'Quant Lab research result: a chart, two key numbers, a plain summary and the data table'),
  build: img('a04-build.webp', 900, 'Quant Lab build: a typed idea turned into a strategy definition card'),
  backtest: img('a05-backtest.webp', 901, 'Backtest results: key numbers, equity curve and results for each market regime'),
  library: img('a06-library.webp', 901, 'Strategy library: saved strategies as cards, filtered by market regime'),
  compareLoading: img('a07b-compare-loading.webp', 901, 'Compare loading while the results are prepared'),
  compare: img('a07-compare.webp', 900, 'Compare: strategies side by side in a table, an equity chart and a parameter diff'),
  overnight: img('a08-overnight-setup.webp', 901, 'Overnight Discoveries setup: pick coins and a timeframe, then start'),
  buildEmpty: img('p1-build-empty.webp', 900, 'Quant Lab build, empty'),
  overnightRunning: img('p2-overnight-running.webp', 900, 'Overnight Discoveries while it runs'),
  overnightResults: img('p3-overnight-results.webp', 900, 'Overnight Discoveries: 642 candidates, of which 3 passed every check'),
  alerts: img('a11-alerts.webp', 900, 'Alerts: a list of alerts with their conditions and status'),
  footprint: img('a12-footprint.webp', 1076, 'Footprint chart: each candle split into price levels with buys and sells', 2240),
}

// Quant Lab research, played on the real screens: click the input, type, send, watch the steps, read the answer.
const RESEARCH_PLAY: Act[] = [
  { k: 'show', image: img('a02a-research-empty.webp', 901, 'Quant Lab research, empty'), note: 'A trader opens Quant Lab to ask a question.', hold: 900 },
  { k: 'click', cam: [470, 640, 1440, 900], at: [760, 836], focus: [492, 809, 1385, 857], note: 'They click the text box.' },
  { k: 'type', box: [496, 815, 1338, 851], text: 'Distribution of funding rate before 5%+ drops on BTC 4h, last year.', enable: [1345, 817, 1377, 849], note: 'They ask in plain language.' },
  { k: 'click', at: [1362, 836], note: 'They send the question.', hold: 400 },
  { k: 'show', cam: null, image: SHOT.working, note: 'The AI starts to work.', hold: 700 },
  {
    k: 'steps',
    cam: [470, 600, 1440, 900],
    note: 'The progress bar shows each step.',
    items: [
      { box: [660, 697, 756, 721], text: 'Fetching Data' },
      { box: [833, 697, 889, 721], text: 'Shaping' },
      { box: [924, 697, 1041, 721], text: 'Running Sandbox' },
      { box: [1075, 697, 1144, 721], text: 'Rendering' },
    ],
  },
  { k: 'show', cam: null, image: SHOT.research, wipe: [485, 195, 1425, 862], note: 'The answer leads with a chart and two key numbers.', hold: 1600 },
  { k: 'hover', cam: [480, 360, 1420, 640], at: [960, 572], box: [543, 546, 1373, 594], note: 'A short summary explains the numbers.', hold: 2600 },
  { k: 'hover', cam: [470, 170, 1430, 470], at: [700, 226], box: [492, 208, 833, 242], note: 'Traders can ask a follow-up question in one click.', hold: 2200 },
]

// Trading terminal: a read of the market, panel by panel.
const TERMINAL_PLAY: Act[] = [
  { k: 'show', image: SHOT.terminal, note: 'A trader opens the terminal to read the market.', hold: 1500 },
  { k: 'hover', cam: [560, 90, 1440, 640], at: [1240, 430], box: [1049, 332, 1407, 497], note: 'The regime gauge gives the odds first: 55% sideways.', hold: 2600 },
  { k: 'hover', cam: [100, 90, 1040, 680], at: [860, 296], box: [804, 283, 921, 309], note: 'The chart carries the same reading, beside the candles it describes.', hold: 2400 },
  { k: 'hover', cam: [560, 350, 1440, 900], at: [1230, 592], box: [1049, 511, 1407, 678], note: 'The watchlist shows what else is moving.', hold: 2200 },
  { k: 'hover', at: [1230, 800], box: [1049, 692, 1407, 877], note: 'Live trades confirm it, with price, size and time.', hold: 2400 },
  { k: 'move', cam: null, at: [860, 610], note: 'The whole read happens on one screen.', hold: 1200 },
]

// Quant Lab build: a typed rule compiles into a card, and the card runs as a backtest.
const BUILD_PLAY: Act[] = [
  { k: 'show', image: SHOT.buildEmpty, note: 'A trader has an idea to test.', hold: 700 },
  { k: 'click', cam: [470, 640, 1440, 900], at: [760, 833], focus: [492, 809, 1385, 857], note: 'They click the text box.' },
  { k: 'type', box: [496, 813, 1338, 852], text: 'Buy when Regime flips to breakout and price is above value-area-high with fragility under 0.5, take profit 2%, stop 1%', enable: [1345, 817, 1377, 849], note: 'They write the rule in their own words.' },
  { k: 'click', at: [1361, 833], note: 'They send it.', hold: 300 },
  { k: 'show', cam: null, image: SHOT.build, wipe: [485, 205, 1392, 715], note: 'The rule compiles into a strategy card.', hold: 1000 },
  { k: 'hover', cam: [480, 200, 1420, 720], at: [900, 452], box: [543, 418, 1372, 455], note: 'Each line shows how the AI read the rule, so a mistake is easy to catch.', hold: 2800 },
  { k: 'click', at: [1333, 676], note: 'The card is right, so they run it.', hold: 300 },
  { k: 'show', cam: null, image: SHOT.backtest, wipe: [485, 185, 1392, 765], note: 'The backtest leads with the key numbers.', hold: 1800 },
  { k: 'hover', cam: [480, 460, 1420, 900], at: [840, 700], box: [728, 669, 931, 764], note: 'Split by regime, the return comes mostly from breakouts.', hold: 3000 },
]

// Library to Compare.
const COMPARE_PLAY: Act[] = [
  { k: 'show', image: SHOT.library, note: 'Saved strategies sit in the library.', hold: 1200 },
  { k: 'click', at: [1330, 146], note: 'The trader opens Compare.', hold: 300 },
  { k: 'show', image: SHOT.compareLoading, note: 'The page keeps its layout while results load.', hold: 900 },
  { k: 'show', image: SHOT.compare, wipe: [495, 190, 1395, 900], note: 'Four strategies share one table, one chart and one list of settings.', hold: 1400 },
  { k: 'hover', cam: [480, 180, 1420, 700], at: [1080, 332], box: [507, 306, 1384, 343], note: 'The best value in each column is filled. ReversalFade-4h has the smallest drawdown.', hold: 2800 },
  { k: 'hover', cam: [480, 440, 1420, 900], at: [900, 888], box: [507, 873, 1384, 899], note: 'The settings below show what separates one result from another.', hold: 2600 },
]

// Overnight Discoveries: set up in the evening, review in the morning.
const OVERNIGHT_PLAY: Act[] = [
  { k: 'show', image: SHOT.overnight, note: 'In the evening, a trader sets up a search.', hold: 1000 },
  { k: 'click', cam: [470, 90, 1410, 500], at: [700, 236], focus: [493, 215, 934, 255], note: 'They choose at least five coins.', hold: 300 },
  { k: 'type', box: [496, 219, 890, 251], text: 'BTC, ETH, SOL, XRP, BNB', note: 'They choose at least five coins.' },
  { k: 'click', at: [1318, 296], note: 'They start the search and leave it running.', hold: 300 },
  { k: 'show', image: SHOT.overnightRunning, note: 'Candidates are generated and tested through the night.', hold: 2600 },
  { k: 'show', cam: null, image: SHOT.overnightResults, wipe: [485, 170, 1392, 520], note: 'By morning, 642 candidates are down to 3.', hold: 1600 },
  { k: 'hover', cam: [470, 90, 1410, 540], at: [700, 330], box: [493, 254, 928, 512], note: 'The funnel shows how many candidates each check removed.', hold: 3000 },
]

export const ALZ = {
  name: 'Alzyon',
  byline: 'Trading terminal by Alzyon Tech Solutions Pvt. Ltd.',
  chip: 'Product design · Trading terminal by Alzyon Tech Solutions Pvt. Ltd. · 2026',
  title: 'Designing the UX of an AI trading terminal, from market read to tested strategy',
  lede: 'Alzyon is a trading terminal for experienced crypto traders. I designed the experience around Quant Lab, an AI workspace where a trader can research an idea, build it into a strategy and test it.',


  facts: [
    ['Role', 'Sole product designer. I owned UX, UI and the design system, and turned complex trading logic into flows a trader can check and trust.'],
    ['Scope', 'Trading terminal, market regime, Quant Lab, strategy library, Overnight Discoveries, alerts and journal'],
    ['Timeline', '2 months'],
    ['Platform', 'Desktop and mobile, with tablet layouts'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Alzyon combines a live trading terminal with AI research tools. The work was to structure dense information, design the AI flows and make every result easy to verify.',
  priorities: 'Established trading terminals informed the density and layout. AI assistants such as Claude informed the conversational patterns.',

  // ---------- Problem ----------
  oldTitle: 'Testing an idea took longer than having one',
  oldIntro: 'Experienced traders already have charts and alerts. Validating an idea is the slow part: writing a script, running it and comparing results by hand.',

  usersTitle: 'Users and their needs',
  users: 'Both groups are experienced crypto traders. They work mainly on desktop and check the market on mobile.',
  roles: [
    { name: 'Active traders', sees: 'The terminal', need: 'Read the market quickly and act with confidence.' },
    { name: 'Strategy builders', sees: 'Quant Lab', need: 'Validate an idea without writing code.' },
  ],
  statement: 'Help traders find strategies that fit the market they are in today.',

  problemsTitle: 'What slowed traders down',
  problems: [
    { title: 'Context was split across tools', text: 'Charts, order flow, funding and alerts sat in separate products.' },
    { title: 'Validation required code', text: 'Every idea needed a script before a trader could learn anything from it.' },
    { title: 'Results ignored market regime', text: 'A strategy that works in a calm market can fail in a volatile one. A single total hides the difference.' },
    { title: 'Discovery did not scale', text: 'Exploring variations meant testing them one at a time.' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Show probability, not a verdict',
      problem: 'Most strategies only work in certain conditions, and traders were judging those conditions by eye.',
      did: 'I placed a regime gauge beside the chart. It leads with the most likely regime and shows the probability of the other three.',
      why: 'A single label would overstate certainty. Probabilities let traders weigh the reading against their own judgment.',
      trade: 'The gauge takes prime space in the terminal, so live trades move below the watchlist.',
      image: img('d1-regime.webp', 409, 'Terminal header with the regime gauge: 55% sideways, 20% reversal, 15% volatile and 10% breakout', 852),
    },
    {
      title: "Make the AI's interpretation editable",
      problem: 'Natural language is fast to write but easy for AI to misread.',
      did: 'A typed idea compiles into a structured strategy card with the recognised terms highlighted. Traders can edit the card before they run it.',
      why: "The card makes the AI's interpretation visible, so a mistake is caught before the backtest rather than in the results.",
      trade: 'It adds a step before every test. Traders who already know their parameters can use the Form tab.',
      image: img('d2-card.webp', 510, 'A typed rule with its terms highlighted, compiled into a strategy definition card with Copy, Edit and Run', 902),
    },
    {
      title: "Expose the agent's work",
      problem: 'Traders will not act on an answer they cannot trace.',
      did: 'A four-step progress bar shows the agent fetching data, shaping it, running code and rendering the result.',
      why: 'Visible steps explain the wait and show where the answer came from. A note reminds traders to verify before they trade.',
      trade: 'Exposing the process also exposes slow steps, so each one needs clear feedback.',
      image: img('d3-steps.webp', 213, 'Agent steps bar (fetching data, shaping, running sandbox, rendering) above the input, with a note to verify before trading', 902),
    },
    {
      title: 'Carry regime through the whole product',
      problem: 'One headline return hides where a strategy loses money.',
      did: 'I split backtest results by the same four regimes used in the terminal and carried them into the library as filters.',
      why: 'One shared vocabulary connects the live market to past performance. Traders can go from the current regime to the strategies that suit it.',
      trade: 'Each regime contains fewer trades, so individual results carry less statistical weight.',
      image: img('d4-split.webp', 132, 'Backtest results split into sideways, breakout, reversal and volatile', 902),
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Trading terminal',
      problem: 'Context was split across tools.',
      text: 'Chart, regime, watchlist and live trades share one screen. The chart holds the most space, and everything else supports the read.',
      image: SHOT.terminal,
      play: TERMINAL_PLAY,
    },
    {
      title: 'Quant Lab research',
      problem: 'Validation required code.',
      text: 'Traders ask a question in plain language and Quant Lab writes and runs the analysis. The answer reads in layers: chart, key numbers, summary, then the underlying data.',
      image: SHOT.research,
      play: RESEARCH_PLAY,
    },
    {
      title: 'Strategy build and backtest',
      problem: 'Results ignored market regime.',
      text: 'A typed rule becomes a card the trader can check, then a backtest. Key metrics lead, followed by the equity curve and the breakdown by regime. Traders get the verdict first and the evidence straight after.',
      image: SHOT.backtest,
      play: BUILD_PLAY,
    },
    {
      title: 'Compare strategies',
      text: 'A metrics table, an equity chart and a parameter diff sit on one page. Each strategy keeps its colour from table to chart, and the diff shows which setting separates one result from another.',
      image: SHOT.compare,
      play: COMPARE_PLAY,
    },
    {
      title: 'Overnight Discoveries',
      problem: 'Discovery did not scale.',
      text: 'Traders choose at least five coins and a timeframe, then leave the search running. In the morning they review a shortlist of strategies that passed every check, not a log of everything tested.',
      image: SHOT.overnight,
      play: OVERNIGHT_PLAY,
    },
  ],

  // Supporting screens, one line each.
  moreTitle: 'Supporting screens',
  more: [
    { title: 'Strategy builder', text: 'Highlighted terms link what the trader wrote to what the system understood.', image: SHOT.build },
    { title: 'Strategy library', text: 'Saved strategies filter by regime, and move to paper trading from the card.', image: SHOT.library },
    { title: 'Alerts', text: 'Price, indicator and regime conditions combine in one alert, which reduces noise.', image: SHOT.alerts },
    { title: 'Footprint chart', text: 'Each candle opens into price levels. Amber marks the most traded one.', image: SHOT.footprint },
  ] satisfies MoreScreen[],

  // ---------- What to validate ----------
  validateTitle: 'What I would validate next',
  validateIntro: 'Three assumptions carry this design. Each has a signal to watch and a change to make if it does not hold.',
  validate: [
    {
      assumption: 'Traders read four probabilities correctly',
      signal: 'Whether a trader can say which regime to plan for, and how sure the reading is.',
      next: 'Lead with two regimes, the likely one and the main risk, and keep the rest one click away.',
    },
    {
      assumption: 'The strategy card catches misread ideas',
      signal: 'How often traders edit the card before the first run, and which fields they correct.',
      next: 'Ask a clarifying question before the card is built.',
    },
    {
      assumption: 'A shortlist is enough to act on in the morning',
      signal: 'The share of shortlisted strategies that move to paper trading.',
      next: 'Show which checks each strategy passed, beside its result.',
    },
  ] satisfies Check[],
}

// Copy for the long-form Alzyon case study (src/components/alzyon/AlzyonStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is made-up sample data.
// The product name in all text is Alzyon. The screens keep Anu's original logo (her call, 2026-12-16).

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
  overnightRunning: img('a09-overnight-running.webp', 405, 'Overnight Discoveries while it runs', 930),
  overnightResults: img('a10-overnight-results.webp', 432, 'Overnight Discoveries: the morning shortlist', 930),
  alerts: img('a11-alerts.webp', 900, 'Alerts: a list of alerts with their conditions and status'),
  footprint: img('a12-footprint.webp', 1076, 'Footprint chart: each candle split into price levels with buys and sells', 2240),
}

// Quant Lab research, played on the real screens: click the input, type, send, watch the steps, read the answer.
const RESEARCH_PLAY: Act[] = [
  { k: 'show', image: img('a02a-research-empty.webp', 901, 'Quant Lab research, empty'), note: 'A trader opens Quant Lab with a question about the market.', hold: 900 },
  { k: 'click', cam: [470, 640, 1440, 900], at: [760, 836], focus: [492, 809, 1385, 857], note: 'They click the input.' },
  { k: 'type', box: [496, 815, 1338, 851], text: 'Distribution of funding rate before 5%+ drops on BTC 4h, last year.', enable: [1345, 817, 1377, 849], note: 'They ask in plain words. The send button turns on.' },
  { k: 'click', at: [1362, 836], note: 'They send it.', hold: 400 },
  { k: 'show', cam: null, image: SHOT.working, note: 'The question moves into the thread and the agent starts.', hold: 700 },
  {
    k: 'steps',
    cam: [470, 600, 1440, 900],
    note: 'Each step lights up as it runs: fetch the data, shape it, run the code, draw the chart.',
    items: [
      { box: [660, 697, 756, 721], text: 'Fetching Data' },
      { box: [833, 697, 889, 721], text: 'Shaping' },
      { box: [924, 697, 1041, 721], text: 'Running Sandbox' },
      { box: [1075, 697, 1144, 721], text: 'Rendering' },
    ],
  },
  { k: 'show', cam: null, image: SHOT.research, wipe: [485, 195, 1425, 862], note: 'The answer fills in: a chart, two key numbers and the raw table.', hold: 1600 },
  { k: 'hover', cam: [480, 360, 1420, 640], at: [960, 572], box: [543, 546, 1373, 594], note: 'One line says what the numbers mean, and how far to trust them.', hold: 2600 },
  { k: 'hover', cam: [470, 170, 1430, 470], at: [700, 226], box: [492, 208, 833, 242], note: 'Follow-up questions sit one click away.', hold: 2200 },
]

export const ALZ = {
  name: 'Alzyon',
  byline: 'Trading terminal by Alzyon Tech Solutions Pvt. Ltd.',
  chip: 'Product design · Trading terminal by Alzyon Tech Solutions Pvt. Ltd. · [[dates]]',
  title: 'A trading terminal with an AI lab for testing strategy ideas',
  lede: 'I designed a trading terminal for experienced crypto traders. Next to the chart, an AI lab helps them test, save and compare strategy ideas.',


  facts: [
    ['Role', 'Sole product designer. I designed every screen and the design system.'],
    ['Scope', 'Trading terminal, market regime, Quant Lab, strategy library, Overnight Discoveries, alerts and journal'],
    ['Timeline', '[[2 months?]]'],
    ['Platform', 'Desktop and mobile, with tablet layouts'],
    ['Status', 'Design phase complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Alzyon is a trading terminal for crypto traders. It reads the market and helps traders test strategy ideas.',
  priorities: 'The client’s top priority was AI strategy insights.',

  // ---------- Problem ----------
  oldTitle: 'Traders had the data. Testing an idea still took code and time.',
  oldIntro: 'Experienced traders already use charts, order flow and alerts. To check if a strategy idea works, they write code, run backtests and compare results by hand.',

  usersTitle: 'Who uses it',
  users: 'Experienced crypto traders. They mostly work on a desktop, and check the market on their phone.',
  roles: [
    { name: 'Active traders', sees: 'The terminal', need: 'Read the market fast and act on it.' },
    { name: 'Strategy builders', sees: 'Quant Lab', need: 'Test an idea without writing code.' },
  ],
  statement: 'Help traders find strategies that fit the market today.',
  statementSource: 'The client’s main goal',

  problemsTitle: 'Four gaps the design closes',
  problems: [
    { title: 'Too many tools', text: 'Charts, order flow, funding and alerts sat in different places.' },
    { title: 'Testing needed code', text: 'Turning an idea into a backtest meant writing a script.' },
    { title: 'Results ignored the market', text: 'A strategy can work in a calm market and fail in a volatile one.' },
    { title: 'New ideas took time', text: 'Finding a new strategy meant testing many ideas one by one.' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Key decisions',
  decisions: [
    {
      title: 'Show the market regime next to the chart',
      problem: 'A strategy that works in a breakout can lose money in a sideways market. Traders judged the market type by eye.',
      did: 'I put a regime gauge beside the chart. It shows the most likely regime and the odds of the other three.',
      why: 'Markets are rarely only one thing. Showing all four odds tells the trader how sure the read is.',
      trade: 'The gauge takes space from the order book, so trades move below the watchlist.',
      image: img('d1-regime.webp', 409, 'Terminal header with the regime gauge: 55% sideways, with odds for breakout, volatile and reversal', 852),
    },
    {
      title: 'Turn a typed idea into a card the trader checks before running',
      problem: 'Testing an idea meant writing a script or filling in a long form.',
      did: 'The trader types the rule in plain words. The lab turns it into a strategy card with entry, exits, sizing and regime. The card has Edit and Run.',
      why: 'A typed rule can be read wrong. The card shows exactly what will run, so mistakes are caught before a backtest.',
      trade: 'There is one extra step before a run. A Form tab stays for traders who prefer fields.',
      image: img('d2-card.webp', 510, 'A typed rule with its terms highlighted, compiled into a strategy definition card with Copy, Edit and Run', 902),
    },
    {
      title: 'Show the agent’s steps while it works',
      problem: 'An AI answer with no visible process is hard to trust when money is at stake.',
      did: 'While the lab works, a bar shows each step: fetching data, shaping it, running the code and drawing the result.',
      why: 'The trader sees what the agent is doing and where it is. A note under the input says to verify before trading.',
      trade: 'The wait is visible, so the steps need to move often to feel quick.',
      image: img('d3-steps.webp', 213, 'Agent steps bar (fetching data, shaping, running sandbox, rendering) above the input, with a note to verify before trading', 902),
    },
    {
      title: 'Judge every strategy by regime, not only overall',
      problem: 'One overall return hides where a strategy loses.',
      did: 'Backtest results are split into the same four regimes as the gauge. The library filters by them too.',
      why: 'The trader can pick a strategy that fits the market the gauge shows today.',
      trade: 'Each regime has fewer trades than the whole test, so each number is less certain.',
      image: img('d4-split.webp', 132, 'Backtest results split into sideways, breakout, reversal and volatile', 902),
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Trading terminal',
      problem: 'Too many tools.',
      text: 'The chart, market regime, watchlist and live trades share one screen.',
      image: SHOT.terminal,
    },
    {
      title: 'Footprint chart',
      text: 'Each candle splits into price levels, with what was bought and sold at each one.',
      image: SHOT.footprint,
    },
    {
      title: 'Quant Lab research',
      problem: 'Testing needed code.',
      text: 'Ask in words. The lab writes and runs the code, then answers with a chart, key numbers and a short summary.',
      image: SHOT.research,
      play: RESEARCH_PLAY,
    },
    {
      title: 'Build a strategy by typing',
      text: 'The terms the lab understood are highlighted. The card lists entry, exits, sizing and regime, with Copy, Edit and Run.',
      image: SHOT.build,
    },
    {
      title: 'Backtest results by regime',
      problem: 'Results ignored the market.',
      text: 'Key numbers first, then the equity curve and drawdown, then results for each market regime.',
      image: SHOT.backtest,
    },
    {
      title: 'Strategy library',
      text: 'Saved strategies as cards, filtered by the same four regimes. Paper Trade and Fork sit on each card.',
      image: SHOT.library,
    },
    {
      title: 'Compare strategies',
      text: 'One table, one equity chart and one parameter diff. Each strategy keeps its colour across all three.',
      image: SHOT.compare,
    },
    {
      title: 'Overnight Discoveries',
      problem: 'New ideas took time.',
      text: 'Pick at least five coins and a timeframe. Overnight, the lab tests many candidates and keeps only those that pass every check.',
      image: SHOT.overnight,
      extra: [SHOT.overnightRunning, SHOT.overnightResults],
    },
    {
      title: 'Alerts',
      text: 'Alerts watch price, footprint, indicators, point of control or the regime, and can combine conditions.',
      image: SHOT.alerts,
    },
  ],

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',

  // ---------- Sources ----------
  sourcesTitle: 'Sources',
  sources: [
    'My designs for the product, with made-up sample data.',
    '[[the brief, and any client notes]]',
    'No user research or usage data.',
  ],
}

// Copy for the long-form Alzyon case study (src/components/alzyon/AlzyonStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is made-up sample data.
// The product name is Alzyon. Never show the old working name anywhere on this page.

import type { StoryImage } from './collegeErpStory'

const F = '/case-studies/alzyon/final'
const img = (file: string, height: number, alt: string, width = 1440): StoryImage => ({ src: `${F}/${file}`, width, height, alt })

// Click targets are in the screen's own 1440-wide pixels, with the screen at its top.
type Rect = [number, number, number, number]
type Click = { at: [number, number]; hl: Rect }
type Step = { image: StoryImage; click?: Click; note?: string; point?: Rect }
const flow = (label: string, ...steps: Step[]) => ({ kind: 'flow' as const, label, steps })

const SHOT = {
  terminal: img('a01-terminal.webp', 900, 'Trading terminal: chart, market regime gauge, watchlist and live trades'),
  working: img('a02-research-working.webp', 901, 'Quant Lab research: the agent shows each step while it works'),
  research: img('a03-research-result.webp', 901, 'Quant Lab research result: a chart, two key numbers, a plain summary and the data table'),
  build: img('a04-build.webp', 900, 'Quant Lab build: a typed idea turned into a strategy definition card'),
  backtest: img('a05-backtest.webp', 901, 'Backtest results: key numbers, equity curve and results for each market regime'),
  library: img('a06-library.webp', 901, 'Strategy library: saved strategies as cards, filtered by market regime'),
  compare: img('a07-compare.webp', 900, 'Compare: strategies side by side in a table, an equity chart and a parameter diff'),
  overnight: img('a08-overnight-setup.webp', 901, 'Overnight Discoveries setup: pick coins and a timeframe, then start'),
  overnightRunning: img('a09-overnight-running.webp', 405, 'Overnight Discoveries while it runs', 930),
  overnightResults: img('a10-overnight-results.webp', 432, 'Overnight Discoveries: the morning shortlist', 930),
  alerts: img('a11-alerts.webp', 900, 'Alerts: a list of alerts with their conditions and status'),
  footprint: img('a12-footprint.webp', 1076, 'Footprint chart: each candle split into price levels with buys and sells', 2240),
}

export const ALZ = {
  name: 'Alzyon',
  byline: 'Trading terminal by Alzyon Tech Solutions Pvt. Ltd.',
  chip: 'Product design · Trading terminal by Alzyon Tech Solutions Pvt. Ltd. · [[dates]]',
  title: 'A trading terminal with an AI lab for testing strategy ideas',
  lede: 'I designed a trading terminal for experienced crypto traders. Next to the chart, an AI lab helps them test, save and compare strategy ideas.',

  heroFlow: flow(
    'From a typed idea to a strategy comparison.',
    { image: SHOT.build, note: 'Type an idea. It becomes a strategy card.', point: [535, 364, 845, 340], click: { at: [1333, 676], hl: [1303, 662, 60, 27] } },
    { image: SHOT.backtest, note: 'Backtest it in the same place', point: [492, 190, 893, 136], click: { at: [197, 342], hl: [134, 323, 285, 37] } },
    { image: SHOT.library, note: 'Every strategy is saved in the library', click: { at: [1330, 146], hl: [1277, 128, 107, 35] } },
    { image: SHOT.compare, note: 'Compare strategies side by side', point: [500, 194, 890, 236] },
  ),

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
      title: 'The market regime sits next to the chart',
      text: 'A gauge shows whether the market is sideways, breaking out, reversing or volatile. The same four regimes filter the library and split backtest results.',
      trade: 'The gauge takes space from the order book. Trades move below the watchlist.',
    },
    {
      title: 'Type an idea, get a strategy card',
      text: 'A trader types a rule in plain words. The lab turns it into a card with entry, exits, sizing and regime. A form is there for people who prefer fields.',
      trade: 'Typed ideas can be read wrong, so the card is always shown for review before a run.',
    },
    {
      title: 'Show the agent’s work',
      text: 'While the lab works, it shows each step: fetching data, shaping it, running the code and drawing the result. Every answer has a plain summary.',
      trade: 'Each answer takes a little longer to read. A note below the input says to verify before trading.',
    },
    {
      title: 'Strategies end in a comparison',
      text: 'Every strategy is saved as a card in the library. Traders pick a few and compare their numbers, equity curves and settings side by side.',
      trade: '[[why compare is limited to four strategies]]',
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Trading terminal',
      problem: 'Too many tools.',
      text: 'The chart, market regime, watchlist and live trades share one screen. One toggle switches the chart between candles and footprint.',
      image: SHOT.terminal,
      motion: flow(
        'A tour of the terminal.',
        { image: SHOT.terminal, note: 'Candles or footprint, one toggle', point: [789, 184, 172, 34] },
        { image: SHOT.terminal, note: 'Market regime: the state of the market now', point: [1048, 332, 358, 167] },
        { image: SHOT.terminal, note: 'Watchlist: your coins', point: [1048, 510, 358, 165] },
        { image: SHOT.terminal, note: 'Live trades: green is a buy, red is a sell', point: [1048, 690, 358, 210] },
      ),
    },
    {
      title: 'Footprint chart',
      text: 'Each candle splits into price levels. Every level shows how much was bought and sold there.',
      image: SHOT.footprint,
    },
    {
      title: 'Quant Lab research',
      problem: 'Testing needed code.',
      text: 'Traders ask a question in words. The lab writes and runs the code, then answers with a chart, two key numbers, a short summary and the data.',
      image: SHOT.research,
      motion: flow(
        'A research question, from working to answer.',
        { image: SHOT.working, note: 'The agent shows each step', point: [492, 679, 881, 55] },
        { image: SHOT.research, note: 'Chart, key numbers and a plain summary', point: [530, 372, 853, 230] },
      ),
    },
    {
      title: 'Build a strategy by typing',
      text: 'The terms the lab understood are highlighted in the prompt. The strategy card lists entry, take profit, stop loss, sizing and regime. Copy, Edit and Run sit under it.',
      image: SHOT.build,
    },
    {
      title: 'Backtest results by regime',
      problem: 'Results ignored the market.',
      text: 'Key numbers sit on top, then the equity curve and drawdown. Below them, results are split by the four market regimes.',
      image: SHOT.backtest,
    },
    {
      title: 'Strategy library',
      text: 'Saved strategies are cards with their regime, direction and latest backtest. Filters match the four regimes. Paper Trade and Fork sit on each card.',
      image: SHOT.library,
    },
    {
      title: 'Compare strategies',
      text: 'Picked strategies line up in one table, one equity chart and one parameter diff. Each strategy keeps one colour across all three.',
      image: SHOT.compare,
    },
    {
      title: 'Overnight Discoveries',
      problem: 'New ideas took time.',
      text: 'Traders pick at least five coins and a timeframe. Overnight, the lab tests many candidate strategies and keeps only those that pass every check. A shortlist is ready in the morning.',
      image: SHOT.overnight,
      extra: [SHOT.overnightRunning, SHOT.overnightResults],
    },
    {
      title: 'Alerts',
      text: 'Alerts can watch price, footprint, indicators, point of control or the market regime. Each alert can combine conditions.',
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

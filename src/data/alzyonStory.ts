// Copy for the long-form Alzyon case study (src/components/alzyon/AlzyonStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is made-up sample data.
// The product name is Alzyon. Never show the old working name anywhere on this page.

import type { StoryImage } from './collegeErpStory'
import type { WalkStep } from '@/components/alzyon/Walkthrough'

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

export const ALZ = {
  name: 'Alzyon',
  byline: 'Trading terminal by Alzyon Tech Solutions Pvt. Ltd.',
  chip: 'Product design · Trading terminal by Alzyon Tech Solutions Pvt. Ltd. · [[dates]]',
  title: 'A trading terminal with an AI lab for testing strategy ideas',
  lede: 'I designed a trading terminal for experienced crypto traders. Next to the chart, an AI lab helps them test, save and compare strategy ideas.',

  coreWalk: {
    label: 'From a typed idea to a strategy comparison.',
    steps: [
      { image: SHOT.build, moves: [
        { at: [622, 231], note: 'The idea is typed in plain words' },
        { at: [780, 436], note: 'It is read back as a strategy card' },
        { at: [1331, 676], note: 'Run the backtest', click: true },
      ] },
      { image: SHOT.backtest, moves: [
        { at: [797, 232], note: 'Total return, drawdown and Sharpe come first' },
        { at: [831, 712], note: 'Results per market regime' },
        { at: [197, 342], note: 'Open the library', click: true },
      ] },
      { image: SHOT.library, moves: [
        { at: [935, 440], note: 'Each card keeps its latest backtest' },
        { at: [1330, 146], note: 'Compare strategies', click: true },
      ] },
      { image: SHOT.compareLoading, moves: [{ at: [1000, 420], note: 'Lining up the results' }] },
      { image: SHOT.compare, moves: [
        { at: [997, 327], note: 'Numbers side by side' },
        { at: [780, 578], note: 'Equity curves on one chart' },
      ] },
    ] as WalkStep[],
  },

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
      text: 'The chart, market regime, watchlist and live trades share one screen.',
      image: SHOT.terminal,
      walk: [
        { image: SHOT.terminal, moves: [
          { at: [325, 200], note: 'Switch the timeframe', click: true },
          { at: [727, 200], note: 'Add indicators' },
          { at: [915, 200], note: 'Candles or footprint, one toggle', click: true },
          { at: [1230, 410], note: 'Market regime: the state of the market now' },
          { at: [1381, 537], note: 'Add a coin to the watchlist', click: true },
        ] },
      ] as WalkStep[],
    },
    {
      title: 'Footprint chart',
      text: 'Each candle splits into price levels, with what was bought and sold at each one.',
      image: SHOT.footprint,
      walk: [
        { image: SHOT.footprint, moves: [
          { at: [660, 296], note: 'Hover a price level', click: true },
          { at: [420, 60], note: 'The readout shows its buys, sells and delta' },
        ] },
      ] as WalkStep[],
    },
    {
      title: 'Quant Lab research',
      problem: 'Testing needed code.',
      text: 'Ask in words. The lab writes and runs the code, then answers with a chart, key numbers and a short summary.',
      image: SHOT.research,
      walk: [
        { image: SHOT.working, moves: [{ at: [707, 708], note: 'The agent shows each step while it works' }] },
        { image: SHOT.research, moves: [
          { at: [1257, 451], note: 'The two numbers that matter' },
          { at: [775, 572], note: 'A plain summary, with its limits' },
          { at: [775, 700], note: 'The data behind it' },
        ] },
      ] as WalkStep[],
    },
    {
      title: 'Build a strategy by typing',
      text: 'The terms the lab understood are highlighted. The card lists entry, exits, sizing and regime, with Copy, Edit and Run.',
      image: SHOT.build,
      walk: [
        { image: SHOT.build, moves: [
          { at: [622, 231], note: 'Understood terms are marked in the prompt' },
          { at: [780, 436], note: 'Entry, exits, sizing and regime on one card' },
          { at: [1339, 153], note: 'Prefer fields? Switch to the form', click: true },
          { at: [1261, 676], note: 'Edit the card', click: true },
        ] },
      ] as WalkStep[],
    },
    {
      title: 'Backtest results by regime',
      problem: 'Results ignored the market.',
      text: 'Key numbers first, then the equity curve and drawdown, then results for each market regime.',
      image: SHOT.backtest,
      walk: [
        { image: SHOT.backtest, moves: [
          { at: [797, 232], note: 'Key numbers first' },
          { at: [886, 467], note: 'Equity curve and drawdown' },
          { at: [831, 712], note: 'How it does in each regime' },
        ] },
      ] as WalkStep[],
    },
    {
      title: 'Strategy library',
      text: 'Saved strategies as cards, filtered by the same four regimes. Paper Trade and Fork sit on each card.',
      image: SHOT.library,
      walk: [
        { image: SHOT.library, moves: [
          { at: [625, 212], note: 'Filter by market regime', click: true },
          { at: [935, 440], note: 'Each card shows its latest backtest' },
          { at: [668, 484], note: 'Paper trade a strategy', click: true },
          { at: [1330, 146], note: 'Compare a few', click: true },
        ] },
        { image: SHOT.compareLoading, moves: [{ at: [1000, 420], note: 'Lining up the results' }] },
        { image: SHOT.compare, moves: [{ at: [997, 327], note: 'Side by side' }] },
      ] as WalkStep[],
    },
    {
      title: 'Compare strategies',
      text: 'One table, one equity chart and one parameter diff. Each strategy keeps its colour across all three.',
      image: SHOT.compare,
      walk: [
        { image: SHOT.compare, moves: [
          { at: [997, 327], note: 'The numbers, side by side' },
          { at: [780, 578], note: 'Equity curves on one chart' },
          { at: [886, 858], note: 'Which settings differ' },
        ] },
      ] as WalkStep[],
    },
    {
      title: 'Overnight Discoveries',
      problem: 'New ideas took time.',
      text: 'Pick at least five coins and a timeframe. Overnight, the lab tests many candidates and keeps only those that pass every check.',
      image: SHOT.overnight,
      walk: [
        { image: SHOT.overnight, moves: [
          { at: [908, 236], note: 'Pick at least five coins', click: true },
          { at: [1274, 236], note: 'Choose intraday or swing', click: true },
          { at: [1318, 296], note: 'Start the overnight run', click: true },
          { at: [940, 600], note: 'A shortlist is ready by morning' },
        ] },
      ] as WalkStep[],
      extra: [SHOT.overnightRunning, SHOT.overnightResults],
    },
    {
      title: 'Alerts',
      text: 'Alerts watch price, footprint, indicators, point of control or the regime, and can combine conditions.',
      image: SHOT.alerts,
      walk: [
        { image: SHOT.alerts, moves: [
          { at: [595, 389], note: 'Open an alert to see its conditions', click: true },
          { at: [1047, 563], note: 'See which conditions are met' },
          { at: [1316, 402], note: 'Pause or resume it', click: true },
          { at: [399, 160], note: 'Completed alerts sit in their own tab', click: true },
        ] },
      ] as WalkStep[],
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

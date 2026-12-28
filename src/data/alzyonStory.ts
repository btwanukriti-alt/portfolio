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
  { k: 'show', image: img('a02a-research-empty.webp', 901, 'Quant Lab research, empty'), note: 'A trader opens Quant Lab to ask a question.', hold: 900 },
  { k: 'click', cam: [470, 640, 1440, 900], at: [760, 836], focus: [492, 809, 1385, 857], note: 'They click the text box.' },
  { k: 'type', box: [496, 815, 1338, 851], text: 'Distribution of funding rate before 5%+ drops on BTC 4h, last year.', enable: [1345, 817, 1377, 849], note: 'They type the question in plain words.' },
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
  { k: 'show', cam: null, image: SHOT.research, wipe: [485, 195, 1425, 862], note: 'The answer shows a chart, two key numbers and a table.', hold: 1600 },
  { k: 'hover', cam: [480, 360, 1420, 640], at: [960, 572], box: [543, 546, 1373, 594], note: 'A short summary explains the numbers.', hold: 2600 },
  { k: 'hover', cam: [470, 170, 1430, 470], at: [700, 226], box: [492, 208, 833, 242], note: 'Traders can ask a follow-up question in one click.', hold: 2200 },
]

export const ALZ = {
  name: 'Alzyon',
  byline: 'Trading terminal by Alzyon Tech Solutions Pvt. Ltd.',
  chip: 'Product design · Trading terminal by Alzyon Tech Solutions Pvt. Ltd. · [[dates]]',
  title: 'An AI trading terminal to read the market and test strategies',
  lede: 'Alzyon is a trading terminal for experienced crypto traders. I designed an AI tool inside it, called Quant Lab. Traders use it to test, save and compare strategies.',


  facts: [
    ['Role', 'I was the sole product designer. I designed every screen and the design system.'],
    ['Scope', 'Trading terminal, market regime, Quant Lab, strategy library, Overnight Discoveries, alerts and journal'],
    ['Timeline', '[[2 months?]]'],
    ['Platform', 'Desktop and mobile, with tablet layouts'],
    ['Status', 'Design phase complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Alzyon helps crypto traders read the market. It also helps them test trading strategies.',
  priorities: 'The top priority for the client was AI insights for trading strategies.',

  // ---------- Problem ----------
  oldTitle: 'Testing a trading idea took too much time',
  oldIntro: 'Experienced traders already use charts and alerts. To test an idea, they write code and compare the results by hand.',

  usersTitle: 'Users and their needs',
  users: 'The users are experienced crypto traders. They work mostly on a desktop. They check the market on their phone.',
  roles: [
    { name: 'Active traders', sees: 'The terminal', need: 'Read the market quickly and act on it.' },
    { name: 'Strategy builders', sees: 'Quant Lab', need: 'Test an idea without writing code.' },
  ],
  statement: 'Help traders find strategies that fit the market today.',
  statementSource: 'The main goal of the client',

  problemsTitle: 'Four problems to solve',
  problems: [
    { title: 'Too many tools', text: 'Charts, order flow, funding and alerts were in different places.' },
    { title: 'Testing needed code', text: 'Traders had to write a script to test an idea.' },
    { title: 'Results did not show the market type', text: 'A strategy can work in a calm market and fail in a volatile one.' },
    { title: 'New ideas took time', text: 'Traders had to test many ideas one by one.' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Show the market type next to the chart',
      problem: 'Some strategies work in only one type of market. Traders had to judge the market type by eye.',
      did: 'I added a gauge next to the chart. It shows the most likely market type. It also shows the chance of the other three types.',
      why: 'The market type is never fully certain. The percentages show traders how certain the result is.',
      trade: 'The gauge takes up space on the screen. So live trades move below the watchlist.',
      image: img('d1-regime.webp', 409, 'Terminal header with the regime gauge: 55% sideways, with odds for breakout, volatile and reversal', 852),
    },
    {
      title: 'Let traders check a strategy before they run it',
      problem: 'Traders had to write a script or fill in a long form to test an idea.',
      did: 'Traders type an idea in plain words. Quant Lab turns it into a strategy card. Traders can edit the card or run it.',
      why: 'AI can misunderstand an idea. The card shows exactly what will run. Traders can fix mistakes before the test.',
      trade: 'This adds one step before the test. Traders who prefer a form can use the Form tab.',
      image: img('d2-card.webp', 510, 'A typed rule with its terms highlighted, compiled into a strategy definition card with Copy, Edit and Run', 902),
    },
    {
      title: 'Show each step while the AI works',
      problem: 'It is hard to trust an AI answer without seeing how it was made.',
      did: 'I added a progress bar with four steps. The AI gets the data, prepares it, runs the code and draws the chart.',
      why: 'Traders can see what the AI is doing. A note also reminds them to check the answer before they trade.',
      trade: 'Traders can see how long they wait. So the steps need to move quickly.',
      image: img('d3-steps.webp', 213, 'Agent steps bar (fetching data, shaping, running sandbox, rendering) above the input, with a note to verify before trading', 902),
    },
    {
      title: 'Show results for each market type',
      problem: 'One total result does not show where a strategy loses money.',
      did: 'I split the test results into the same four market types. Traders can also filter saved strategies by market type.',
      why: 'Traders can choose a strategy that fits the market today.',
      trade: 'Each market type has fewer trades. So each result is less certain.',
      image: img('d4-split.webp', 132, 'Backtest results split into sideways, breakout, reversal and volatile', 902),
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Trading terminal',
      problem: 'Too many tools.',
      text: 'The chart, market type, watchlist and live trades are on one screen.',
      image: SHOT.terminal,
    },
    {
      title: 'Footprint chart',
      text: 'This chart shows more detail inside each candle. Traders can see how much was bought and sold at each price.',
      image: SHOT.footprint,
    },
    {
      title: 'Quant Lab research',
      problem: 'Testing needed code.',
      text: 'Traders ask a question in plain words. Quant Lab writes and runs the code. The answer has a chart, key numbers and a short summary.',
      image: SHOT.research,
      play: RESEARCH_PLAY,
    },
    {
      title: 'Strategy builder',
      text: 'Traders type a strategy in plain words. Quant Lab highlights the terms it understood. Then it shows the full strategy on a card.',
      image: SHOT.build,
    },
    {
      title: 'Backtest results',
      problem: 'Results did not show the market type.',
      text: 'A backtest checks a strategy on past market data. Key numbers come first. Charts and results for each market type come next.',
      image: SHOT.backtest,
    },
    {
      title: 'Strategy library',
      text: 'Each saved strategy is a card. Traders can filter the cards by market type. They can also copy a strategy or test it without real money.',
      image: SHOT.library,
    },
    {
      title: 'Compare strategies',
      text: 'Traders can compare strategies side by side. They see one table, one chart and a list of differences. Each strategy keeps the same colour in all three.',
      image: SHOT.compare,
    },
    {
      title: 'Overnight Discoveries',
      problem: 'New ideas took time.',
      text: 'Traders choose at least five coins and a timeframe. Quant Lab tests many strategies overnight. In the morning, traders see only the strategies that passed every check.',
      image: SHOT.overnight,
      extra: [SHOT.overnightRunning, SHOT.overnightResults],
    },
    {
      title: 'Alerts',
      text: 'Traders can set alerts for price, indicators or market type. One alert can have more than one condition.',
      image: SHOT.alerts,
    },
  ],

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',

  // ---------- Sources ----------
  sourcesTitle: 'Sources',
  sources: [
    'My designs for the product. All data is sample data.',
    '[[the brief, and any client notes]]',
    'No user research or usage data.',
  ],
}

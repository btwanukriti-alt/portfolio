// Copy for the long-form Alzyon case study (src/components/alzyon/AlzyonStory.tsx).
// Every figure on the screens is made-up sample data.
// The product name in all text is Alzyon. The screens keep Anu's original logo (her call, 2026-12-16).

import type { MoreScreen } from '@/components/story/StoryParts'
import type { StoryImage } from './collegeErpStory'
import type { Act } from '@/components/alzyon/Interaction'

const F = '/case-studies/alzyon/final'
// Focus areas and clicks are in each screen's own 1440-wide pixels.
const img = (file: string, height: number, alt: string, width = 1440): StoryImage => ({ src: `${F}/${file}`, width, height, alt })


export type Feature = {
  name: string
  title: string
  text: string
  image: StoryImage
  play: Act[]
  details: { title: string; text: string; image: StoryImage }[]
}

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

// Product facts and wording come from the product's own website (read 2027-01-02) and from Anu.
export const ALZ = {
  name: 'Alzyon',
  chip: 'Alzyon Tech Solutions, freelance, 2026',
  title: 'An AI platform where crypto traders test an idea before they trade it',
  lede: 'Alzyon is an intelligence layer for crypto traders. It brings professional charting, AI research and round-the-clock market monitoring into one place. I designed the entire product, its website and its motion.',

  // ---------- Overview ----------
  aboutTitle: 'About the product',
  about: [
    'Alzyon has two sides. The terminal shows what the market is doing now. Quant Lab shows whether a trading idea would have worked.',
    'In Quant Lab, a trader types an idea in plain English. They get back a full strategy, tested on past data, with its win rate and returns. It is saved to a library, where they can compare it with others later.',
  ],
  madeTitle: 'What I designed',
  made: [
    ['Product', "Terminal, Quant Lab, trader's journal, chatbot and alerts"],
    ['Website', 'The marketing website'],
    ['System', 'The design system and motion design'],
    ['Timeline', '2 months'],
  ] as [string, string][],

  // ---------- Problem ----------
  problemTitle: 'The problem',
  problemIntro: 'A trading idea is easy to have and hard to prove. Without proof, a trade is a guess.',
  problems: [
    { title: 'Everything was in pieces', text: 'Charts, alerts, notes and research sat in separate tools. Traders had to put the picture together themselves.' },
    { title: 'Testing an idea needed code', text: 'A trader who could not write a script had no simple way to check an idea.' },
    { title: 'The market never closes', text: 'Crypto trades day and night. One person cannot watch all of it.' },
    { title: 'One result hid the detail', text: 'A strategy can do well in a calm market and fail in a volatile one. A single number does not show that.' },
  ],

  usersTitle: 'Who it is for',
  users: 'Experienced crypto traders, with two questions.',
  roles: [
    { name: 'The terminal', sees: 'Watching the market', need: 'What is happening right now?' },
    { name: 'Quant Lab', sees: 'Testing an idea', need: 'Would this have worked?' },
  ],

  // ---------- Features, in the order a trader meets them ----------
  featuresTitle: 'From an idea to a tested strategy',
  featuresIntro: 'Five features, in the order a trader uses them.',
  features: [
    {
      name: 'Trading terminal',
      title: 'Read the market on one screen',
      text: 'Chart, market regime, watchlist and live trades sit together. The chart gets the most space.',
      image: SHOT.terminal,
      play: TERMINAL_PLAY,
      details: [
        {
          title: 'Odds, not a verdict',
          text: 'The gauge shows the most likely market regime and the chance of the other three. A trader can weigh it instead of just trusting it.',
          image: img('d1-regime.webp', 409, 'Regime gauge: 55% sideways, 20% reversal, 15% volatile and 10% breakout', 852),
        },
      ],
    },
    {
      name: 'Quant Lab: Research',
      title: 'Ask the market a question',
      text: 'A trader asks in plain English. Quant Lab pulls the data and answers with a chart, key numbers and a short summary.',
      image: SHOT.research,
      play: RESEARCH_PLAY,
      details: [
        {
          title: 'The work stays visible',
          text: 'Four steps show what the AI is doing while it runs, so the answer does not appear from nowhere.',
          image: img('d3-steps.webp', 213, 'Progress steps: fetching data, shaping, running sandbox, rendering', 902),
        },
      ],
    },
    {
      name: 'Quant Lab: Build and backtest',
      title: 'Turn an idea into a strategy with a win rate',
      text: 'The typed idea becomes a set of rules. Quant Lab tests them on past data and returns the win rate, total return and drawdown.',
      image: SHOT.backtest,
      play: BUILD_PLAY,
      details: [
        {
          title: 'Check the rules first',
          text: 'The card shows how the AI understood the idea. A trader can edit it before the test runs.',
          image: img('d2-card.webp', 510, 'A typed rule turned into a strategy card with Copy, Edit and Run', 902),
        },
        {
          title: 'See where it works',
          text: 'Results are split by market regime, so a weak spot does not hide inside one total.',
          image: img('d4-split.webp', 132, 'Backtest results split into sideways, breakout, reversal and volatile', 902),
        },
      ],
    },
    {
      name: 'Quant Lab: Library',
      title: 'Compare strategies side by side',
      text: 'Every saved strategy keeps its results. Compare puts them in one table and one chart, and each strategy keeps its colour in both.',
      image: SHOT.compare,
      play: COMPARE_PLAY,
      details: [],
    },
    {
      name: 'Quant Lab: Overnight Discoveries',
      title: 'Keep searching after the trader logs off',
      text: 'A trader picks at least five coins and a timeframe. Hundreds of strategies are tested overnight, and only the ones that pass every check are left in the morning.',
      image: SHOT.overnight,
      play: OVERNIGHT_PLAY,
      details: [],
    },
  ] satisfies Feature[],

  moreTitle: 'Also in the product',
  more: [
    { title: "Trader's journal", text: 'Notes on each trade open beside the chart, tagged by coin and market regime.', image: img('j1-journal.webp', 1024, "Trader's Diary panel with two entries beside the chart", 1640) },
    { title: 'AI chatbot', text: 'A trader can ask about a point on the chart, or pick a suggested question.', image: img('j2-ask.webp', 775, 'The chart prompt with suggested questions, and the same prompt while it reads the chart', 1240) },
    { title: 'Alerts', text: 'One alert can combine price, indicator and regime conditions.', image: SHOT.alerts },
    { title: 'Footprint chart', text: 'Each candle opens into price levels. Amber marks the most traded one.', image: SHOT.footprint },
  ] satisfies MoreScreen[],

  // ---------- Website, system and motion ----------
  beyondTitle: 'Beyond the product',
  beyond: 'I also designed the marketing website and the motion for the product. One design system runs through all of it, so the website and the app look like the same brand.',
  website: img('w1-website.webp', 894, 'The marketing website: the headline, a waitlist button and the terminal below', 1430),
}

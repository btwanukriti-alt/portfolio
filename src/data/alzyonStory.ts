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
  details: { title: string; text: string; image: StoryImage; basis?: Basis }[]
}

export type Evidence = { figure: string; title: string; text: string; n: number[]; answer: string }

// A published source that backs a line on the page. `n` is its number in ALZ.sources.
export type Basis = { text: string; n: number[] }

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
// Rule from Anu (2027-01-02): nothing here may be assumed. Each line is either visible on a screen, stated on
// the product's website, told by Anu, in her resume, or backed by a numbered source below.
export const ALZ = {
  name: 'Alzyon',
  chip: 'Alzyon Tech Solutions, freelance, 2026',
  title: 'An AI platform where crypto traders test an idea before they trade it',
  lede: 'Alzyon is an intelligence layer for crypto traders. It brings professional charting, AI research and round-the-clock market monitoring into one place. I designed the entire product, its website and its motion.',

  // ---------- Overview ----------
  aboutTitle: 'About the product',
  about: [
    'Alzyon has two sides. The terminal shows the market: charts, alerts, a journal and an AI chatbot. Quant Lab is where a trader researches and tests strategies.',
    'In Quant Lab, a trader types an idea in plain English. They get back a full strategy, tested on past data, with its win rate and returns. It is saved to a library, where they can compare it with others later.',
  ],
  madeTitle: 'What I designed',
  made: [
    ['Product', "Terminal, Quant Lab, trader's journal, chatbot and alerts"],
    ['Brand and system', 'Marketing website, design system and motion'],
    ['Screens', 'Desktop, tablet and mobile'],
    ['Timeline', 'June to August 2026'],
  ] as [string, string][],

  // ---------- Problem: one sentence, then the public evidence for it ----------
  problemTitle: 'The problem',
  problemIntro: 'By one estimate, most retail Bitcoin investors have lost money. Testing an idea before trading it can help, but it can take code, and a good result can still mislead.',
  evidenceTitle: 'What the evidence says',
  evidence: [
    {
      figure: '73–81%',
      title: 'Most retail investors likely lost money',
      text: 'The Bank for International Settlements estimated this for first Bitcoin investments made through exchange apps, across 95 countries from 2015 to 2022.',
      n: [1],
      answer: 'Quant Lab tests an idea before it is traded',
    },
    {
      figure: 'Code',
      title: 'Testing a strategy can mean writing a script',
      text: 'In TradingView, a strategy is a Pine Script. In Freqtrade, an open source crypto bot, it is a Python file.',
      n: [2, 3],
      answer: 'A trader types the idea in plain English',
    },
    {
      figure: '888',
      title: 'A good backtest can still mislead',
      text: 'A study of 888 strategies found that the Sharpe ratio, a common backtest score, said almost nothing about later results (R² below 0.025).',
      n: [4],
      answer: 'Overnight Discoveries filters out weak strategies',
    },
    {
      figure: '54% to 41%',
      title: 'Results change with the market',
      text: 'In a 2026 crypto study, one strategy won 54% of trades in rising markets, 48% in sideways ones and 41% in falling ones.',
      n: [5],
      answer: 'Backtests are split by market regime',
    },
    {
      figure: '24/7',
      title: 'The market never closes',
      text: 'Crypto can be traded at any hour of any day.',
      n: [6],
      answer: 'Alerts and overnight search keep running',
    },
  ] satisfies Evidence[],

  // ---------- Features, in the order of the flow ----------
  featuresTitle: 'From an idea to a tested strategy',
  featuresIntro: 'Five parts of the product, and the details that matter in each one.',
  features: [
    {
      name: 'Trading terminal',
      title: 'Read the market on one screen',
      text: 'The chart, the market regime, a watchlist and live trades sit together. The chart takes the most space.',
      image: SHOT.terminal,
      play: TERMINAL_PLAY,
      details: [
        {
          title: 'Chances, not a single label',
          text: 'The gauge names the most likely regime and its chance. The other three regimes are listed with theirs.',
          basis: { text: 'Human-AI guideline 2: make clear how well the system can do what it can do.', n: [7] },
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
          title: 'The work is visible',
          text: 'Four steps light up while the AI runs: fetching data, shaping, running the sandbox and rendering.',
          basis: { text: 'Human-AI guideline 11: make clear why the system did what it did.', n: [7] },
          image: img('d3-steps.webp', 213, 'Progress steps: fetching data, shaping, running sandbox, rendering', 902),
        },
        {
          title: 'The limit is stated',
          text: 'A line under the prompt says Quant Lab can make mistakes and asks the trader to verify before trading.',
          basis: { text: 'Human-AI guideline 2 applies here too.', n: [7] },
          image: img('d5-limit.webp', 92, 'The prompt box with the line: Quantlab can make mistakes. Verify before trading.', 902),
        },
      ],
    },
    {
      name: 'Quant Lab: Build and backtest',
      title: 'Turn an idea into a strategy with a win rate',
      text: 'The typed idea becomes a set of rules. Quant Lab tests them on past data and returns the win rate, total return and drawdown. A form does the same job for traders who prefer to click.',
      image: SHOT.backtest,
      play: BUILD_PLAY,
      details: [
        {
          title: 'Check the rules before the test',
          text: 'The idea comes back as a card with entry, exit, sizing and scope. Edit sits next to Run.',
          basis: { text: 'Human-AI guideline 9: support efficient correction.', n: [7] },
          image: img('d2-card.webp', 510, 'A typed rule turned into a strategy card with Copy, Edit and Run', 902),
        },
        {
          title: 'Results for each kind of market',
          text: 'Sideways, breakout, reversal and volatile each get their own score, return and win rate.',
          basis: { text: 'The 2026 crypto study shows how far one strategy can move between markets.', n: [5] },
          image: img('d4-split.webp', 132, 'Backtest results split into sideways, breakout, reversal and volatile', 902),
        },
      ],
    },
    {
      name: 'Quant Lab: Library',
      title: 'Compare strategies side by side',
      text: 'Saved strategies can be filtered by market regime. Compare puts them in one table and one chart, and each strategy keeps its colour in both.',
      image: SHOT.compare,
      play: COMPARE_PLAY,
      details: [
        {
          title: 'Risk sits beside return',
          text: 'Maximum drawdown is in the same row as return and win rate, and the best value in each column is highlighted.',
          basis: { text: 'In the 888-strategy study, maximum drawdown said more about later results than the Sharpe ratio did.', n: [4] },
          image: img('d7-table.webp', 241, 'Comparison table: Sharpe, return, maximum drawdown, win rate and profit factor for four strategies', 896),
        },
      ],
    },
    {
      name: 'Quant Lab: Overnight Discoveries',
      title: 'Keep searching after the trader logs off',
      text: 'A trader picks at least five coins and a timeframe. Quant Lab generates strategies overnight and keeps only the ones that pass every check.',
      image: SHOT.overnight,
      play: OVERNIGHT_PLAY,
      details: [
        {
          title: 'The funnel shows what was rejected',
          text: 'In this sample, 642 strategies go in and 3 come out. Each check shows how many passed.',
          basis: { text: 'Two checks named on the screen, PBO and DSR, are published tests for backtests that look better than they are.', n: [8, 9] },
          image: img('d6-funnel.webp', 266, 'Falsification funnel: 642 generated, 128 passed the fast filter, 31 passed the regime test, 3 passed the last checks', 902),
        },
      ],
    },
  ] satisfies Feature[],

  moreTitle: 'Also in the product',
  more: [
    { title: "Trader's journal", text: 'Notes on each trade open beside the chart, tagged by coin and market regime.', image: img('j1-journal.webp', 1024, "Trader's Diary panel with two entries beside the chart", 1640) },
    { title: 'AI chatbot', text: 'A trader can ask about a point on the chart, or pick a suggested question.', image: img('j2-ask.webp', 775, 'The chart prompt with suggested questions, and the same prompt while it reads the chart', 1240) },
    { title: 'Alerts', text: 'One alert can hold several conditions, and the row shows how many are met.', image: SHOT.alerts },
    { title: 'Footprint chart', text: 'Each candle opens into price levels. Amber marks the most traded one.', image: SHOT.footprint },
  ] satisfies MoreScreen[],

  // ---------- Website, system and motion ----------
  beyondTitle: 'Beyond the product',
  beyond: 'I also designed the marketing website, the design system and the motion for the product.',
  website: img('w1-website.webp', 894, 'The marketing website: the headline, a waitlist button and the terminal below', 1430),

  // ---------- Sources. Every one was opened and read; `n` above points at the position here. ----------
  sourcesTitle: 'Sources',
  sourcesIntro: 'Public sources, read in January 2027. The screens show sample data.',
  sources: [
    { title: 'Crypto trading and Bitcoin prices: evidence from a new database of retail adoption', by: 'Auer and others, Bank for International Settlements, 2022', href: 'https://www.bis.org/publ/work1049.htm' },
    { title: 'Pine Script strategies', by: 'TradingView documentation', href: 'https://www.tradingview.com/pine-script-docs/v5/concepts/strategies/' },
    { title: 'Strategy customization', by: 'Freqtrade documentation', href: 'https://www.freqtrade.io/en/stable/strategy-customization/' },
    { title: 'All that glitters is not gold: comparing backtest and out-of-sample performance', by: 'Wiecki and others, summary by Quantpedia', href: 'https://quantpedia.com/quantopians-academic-paper-about-in-vs-out-of-sample-performance-of-trading-alg/' },
    { title: 'Systematic trend-following with adaptive portfolio construction', by: 'Bui and Nguyen, arXiv preprint, 2026', href: 'https://arxiv.org/html/2602.11708v1' },
    { title: 'Investor sentiment and the holiday effect in the cryptocurrency market', by: 'Financial Innovation, 2024', href: 'https://link.springer.com/article/10.1186/s40854-024-00639-x' },
    { title: 'Guidelines for human-AI interaction', by: 'Microsoft Research, 2019', href: 'https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design' },
    { title: 'The probability of backtest overfitting', by: 'Bailey, Borwein, López de Prado and Zhu, 2017', href: 'https://scholarworks.wmich.edu/math_pubs/42' },
    { title: 'The deflated Sharpe ratio', by: 'Bailey and López de Prado, 2014', href: 'https://papers.ssrn.com/abstract=2460551' },
  ],
}

import type { Check, Decision } from '@/components/story/StoryParts'

// Copy for the long-form College Group ERP case study (src/components/college/CollegeErpStory.tsx).
// Every figure on the screens is sample data from the design.
// Step and column counts are counted from the designs (old screens vs new), not measured with users.

const S = '/case-studies/college-erp/story'

// nav: how much of the left edge (in 1440-wide pixels) stays fixed while the screen scrolls, for the app's sidebar.
export type StoryImage = { src: string; width: number; height: number; alt: string; nav?: number }
const img = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${S}/${file}`, width, height, alt })

const F = '/case-studies/college-erp/final'
const fimg = (file: string, width: number, height: number, alt: string, nav?: number): StoryImage => ({ src: `${F}/${file}`, width, height, alt, nav })

// The app's sidebar is 280 wide. Behind an open drawer, only the first 215 show.
const SIDEBAR = 280
const BEHIND_DRAWER = 215

// How a piece is shown: a tall screen scrolls in a window; an interaction plays with a cursor.
// Click targets are in the screen's own 1440-wide pixels, with the screen at its top.
type Rect = [number, number, number, number]
type Click = { at: [number, number]; hl: Rect }
const scroll = { kind: 'scroll' as const }
const flow = (label: string, ...steps: { image: StoryImage; click?: Click }[]) => ({ kind: 'flow' as const, label, steps })

const SHOT = {
  f3: fimg('f3-college-drawer.webp', 1440, 1009, 'Aster Engineering College drawer with its programs'),
  f4: fimg('f4-batch-drawer.webp', 1440, 924, 'B Tech drawer: the banner names the 2029 batch'),
  f5: fimg('f5-fee-breakdown.webp', 1440, 1064, 'Fee Breakdown tab: the banner names the transport fee', BEHIND_DRAWER),
  f6: fimg('f6-settlements.webp', 1440, 964, 'Settlements by college with overdue counts and risk tags'),
  f7b: fimg('f7b-settlements-split.webp', 1440, 1500, 'Settlements list on the left and the selected settlement on the right', SIDEBAR),
  e2: fimg('e2-directory.webp', 1440, 799, 'Staff directory: colleges on the left, departments with staff counts on the right'),
  e3: fimg('e3-staff-cards.webp', 1440, 1489, 'Staff cards for the Computer Science department', SIDEBAR),
  e4: fimg('e4-profile-identity.webp', 1440, 789, 'Employee profile, Identity tab, with the PAN number masked'),
  e5: fimg('e5-profile-background.webp', 1440, 1107, 'Employee profile, Background tab: work experience, education, PhD and eligibility', SIDEBAR),
}

export const ERP = {
  chip: 'Product design · 2025–2026',
  title: 'Redesigning a college group ERP around what needs attention',
  lede: 'The ERP reported every number but never showed which ones mattered. I redesigned finance, staff and settlements so a finance head can trace a group-level shortfall down to the batch behind it.',

  facts: [
    ['Role', 'Sole product designer, responsible for UX, UI and interaction design.'],
    ['Scope', 'Finance, staff and settlements'],
    ['Platform', 'Desktop and laptop'],
    ['Users', 'Trustees and finance heads'],
  ] as [string, string][],

  // ---------- Context ----------
  product: 'The product is an ERP that runs finance, staff and settlements for a group of colleges.',
  goals: 'The redesign had two priorities: transparency across every department, and pending fees that surface early enough to act on.',

  // ---------- The old way ----------
  oldTitle: 'The data was complete, but the answer was buried',
  oldIntro: 'The finance page listed expected, received and pending amounts for every batch. It worked as a record. As a decision tool, it left the analysis to the reader.',
  problemsTitle: 'Where the old design broke down',
  problems: [
    {
      title: 'Totals had no benchmark',
      text: 'Five headline totals appeared without a target or a percentage, so a finance head could not judge whether collection was on track.',
      label: 'Totals with no target',
      image: img('issue-totals.webp', 1390, 240, 'Five grey total tiles from the old finance page'),
    },
    {
      title: 'Comparison was manual',
      text: 'Rows showed absolute amounts only. Finding the batch that had fallen behind meant doing the maths outside the product.',
      label: 'Rows with only amounts',
      image: img('issue-rows.webp', 1080, 256, 'Old batch rows listing expected, received, fines and pending in rupees'),
    },
    {
      title: 'Fee detail lived outside the product',
      text: 'The fee breakdown was a 28-column Excel export, too wide to scan on a laptop and disconnected from the dashboard.',
      label: 'An Excel file with 28 columns',
      image: img('issue-export.webp', 1218, 315, 'Part of the old Head Wise Totals export'),
    },
    {
      title: 'Exceptions looked like everything else',
      text: 'Attendance was one long list, and every settlement read "Settlement on Time", including the overdue ones.',
      label: 'Every row looks the same',
      image: img('issue-settlements.webp', 1334, 272, 'Old settlement rows that all read processed and Settlement on Time'),
    },
  ],
  before: {
    finance: img('before-finance.webp', 1440, 1000, 'The old finance stats page: five grey totals above nine batch rows'),
  },
  beforeNote: 'The original finance page, rebuilt with sample data.',

  // ---------- Who it's for ----------
  usersTitle: 'Users and their needs',
  users: 'Access is role-based, so one interface has to serve a trustee reviewing the whole group and a finance head running a single college.',
  roles: [
    { name: 'Owners and trustees', sees: 'All five colleges', need: 'Is the group on track this year?' },
    { name: 'Group finance head', sees: 'All five colleges', need: 'Which college, program or batch is behind?' },
    { name: 'College finance head', sees: 'One college', need: 'What needs a follow-up in my college?' },
  ],
  statement: 'Finance heads could see how much had been collected, but not where the shortfall sat or who should act on it.',

  // ---------- Key decisions ----------
  // The first one is the main idea of the project, shown with the drawer loop.
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Keep the drill-down in context',
      text: 'Opening a college slides a drawer over the dashboard instead of loading a new page. Every level uses the same layout, and earlier levels stay one click away. Users keep their place and learn the pattern once.',
      trade: 'Stacked drawers compete for width on smaller laptops, so earlier levels collapse into narrow strips.',
    },
    {
      title: 'Pair every amount with a rate',
      text: 'Pending fees are ranked by amount, with the percentage beside each bar. The amount shows where the most money is at stake. The rate shows which college is furthest behind. Either number alone could point to the wrong priority.',
      trade: 'Ranking by amount favours larger colleges, so a small college with a poor rate relies on its percentage to stand out.',
      shots: [{ image: fimg('f1-dashboard.webp', 1440, 1996, 'Pending fees by college: a bar for each amount, with the unpaid share beside it'), rect: [334, 874, 708, 380] }],
      caption: 'Aster Medical has the most money pending. Aster Law is furthest behind, with 45% unpaid. Sample data.',
    },
    {
      title: 'Support two routes to the same answer',
      text: 'One route goes from program straight to batch. The other adds department in between. Batches reveal which year is behind, while departments reveal who can follow up.',
      trade: 'The department route costs one more click in exchange for clear ownership.',
      shots: [
        { label: 'Program to batch: which year is behind', image: SHOT.f4, rect: [336, 516, 1056, 374] },
        { label: 'Program to department: who can follow up', image: fimg('clip-dept-c.webp', 1144, 904, 'B Tech by department: Electrical Engineering has the lowest collection'), rect: [42, 504, 1060, 386] },
      ],
      caption: 'The same program through each route. The 2029 batch is behind, and Electrical Engineering is the department to call. Sample data.',
    },
  ] satisfies Decision[],

  // ---------- Before / after ----------
  compareTitle: 'Before and after',
  compare: {
    before: img('before-finance.webp', 1440, 1000, 'Before: the old finance stats page'),
    after: fimg('f1-dashboard-top.webp', 1440, 1000, 'After: the new finance dashboard'),
  },

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Finance dashboard',
      problem: 'Totals had no benchmark.',
      text: 'Collection is measured against target for the group and for each college. Monthly trend, pending fees and alerts sit on the same page, so the first screen answers whether the year is on track.',
      image: fimg('f1-dashboard.webp', 1440, 1996, 'Finance dashboard with totals, monthly collection, pending by college, alerts and the college table', SIDEBAR),
      motion: scroll,
    },
    {
      title: 'College details',
      problem: 'Comparison was manual.',
      text: 'Each drawer opens with a banner naming the item furthest behind, so the insight comes before the table. The Fee Breakdown tab replaces the 28-column export with five columns.',
      image: SHOT.f3,
      motion: flow(
        'A click on B Tech opens its batches. The Fee Breakdown tab shows each type of fee.',
        { image: SHOT.f3, click: { at: [372, 598], hl: [291, 565, 1047, 74] } },
        { image: SHOT.f4, click: { at: [1120, 474], hl: [864, 454, 522, 40] } },
        { image: SHOT.f5 },
      ),
    },
    {
      title: 'Settlements',
      problem: 'Overdue settlements read as on time.',
      text: 'Colleges are ordered by urgency, with an overdue count and a risk tag. Inside a college, a split view keeps the list visible while a settlement is reviewed.',
      image: SHOT.f6,
      motion: flow('A click on Aster Law College opens its settlements.', { image: SHOT.f6, click: { at: [477, 500], hl: [341, 462, 1038, 76] } }, { image: SHOT.f7b }),
    },
    {
      title: 'Staff overview',
      problem: 'Attendance gave no sense of priority.',
      text: 'The page leads with attendance for the day and ranks colleges from lowest to highest, so gaps in cover appear first.',
      image: fimg('s1-staff.webp', 1440, 2415, 'Staff overview with attendance counts, attendance by college and top absentees', SIDEBAR),
      motion: scroll,
    },
    {
      title: 'Staff directory',
      text: 'The directory follows the structure of the organisation: college, department, then person. Cards carry role, contact details and IDs, enough to act without opening a profile.',
      image: SHOT.e2,
      motion: flow('A click on Computer Science opens its staff cards.', { image: SHOT.e2, click: { at: [783, 346], hl: [666, 311, 336, 72] } }, { image: SHOT.e3 }),
    },
    {
      title: 'Employee profile',
      text: 'Five tabs separate identity, background, research, workshops and achievements. Government ID numbers are masked by default.',
      image: SHOT.e4,
      motion: flow('A click on the Background tab shows work history and education.', { image: SHOT.e4, click: { at: [590, 270], hl: [480, 252, 200, 40] } }, { image: SHOT.e5 }),
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Outcomes',
  outcomesIntro: 'I compared the same tasks step by step in the original and the redesign.',
  tasks: [
    {
      task: 'Identify the batch furthest behind',
      before: 'Calculate it from nine batch rows.',
      after: 'Two clicks. The drawer names it.',
    },
    {
      task: 'Identify the weakest fee type',
      before: 'Export to Excel and compare eight fee types.',
      after: 'One click to the Fee Breakdown tab.',
    },
    {
      task: 'Spot overdue settlements',
      before: 'Check the date on every row.',
      after: 'Overdue counts appear beside each college.',
    },
  ],
  counts: [
    ['28 → 5', 'columns in the fee breakdown'],
    ['1 layout', 'reused at every drill-down level'],
    ['5 colleges', 'compared on one screen'],
  ] as [string, string][],

  // ---------- What to validate ----------
  validateTitle: 'What I would validate next',
  validateIntro: 'Three assumptions carry this design. Each has a signal to watch and a change to make if it does not hold.',
  validate: [
    {
      assumption: 'Stacked drawers keep people oriented',
      signal: 'How deep people drill, and whether they step back one level or close the whole stack.',
      next: 'Give each level its own page, with a path that stays in view.',
    },
    {
      assumption: 'Naming the lowest collection speeds up the next step',
      signal: 'Time to identify the batch furthest behind, and whether the next click follows the banner.',
      next: 'Sort every table by collection rate, so the weakest row comes first.',
    },
    {
      assumption: 'Both drill-down routes earn their place',
      signal: 'The share of sessions that go through department.',
      next: 'Keep one route and turn department into a filter.',
    },
  ] satisfies Check[],
}

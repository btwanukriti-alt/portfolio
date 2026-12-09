// Copy for the long-form College Group ERP case study (src/components/college/CollegeErpStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is sample data from the design.
// Step and column counts are counted from the designs (old screens vs new), not measured with users.

const S = '/case-studies/college-erp/story'

export type StoryImage = { src: string; width: number; height: number; alt: string }
const img = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${S}/${file}`, width, height, alt })

const F = '/case-studies/college-erp/final'
const fimg = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${F}/${file}`, width, height, alt })

// How a piece is shown: a tall screen scrolls in a window; an interaction plays with a cursor.
// Click targets are in the screen's own 1440-wide pixels, with the screen at its top.
type Rect = [number, number, number, number]
type Click = { at: [number, number]; hl: Rect }
const scroll = { kind: 'scroll' as const }
const flow = (label: string, ...steps: { image: StoryImage; click?: Click }[]) => ({ kind: 'flow' as const, label, steps })

const SHOT = {
  f3: fimg('f3-college-drawer.webp', 1440, 1009, 'Aster Engineering College drawer with its programs'),
  f4: fimg('f4-batch-drawer.webp', 1440, 924, 'B Tech drawer: the banner names the 2029 batch'),
  f5: fimg('f5-fee-breakdown.webp', 1440, 1064, 'Fee Breakdown tab: the banner names the transport fee'),
  f6: fimg('f6-settlements.webp', 1440, 964, 'Settlements by college with overdue counts and risk tags'),
  f7b: fimg('f7b-settlements-split.webp', 1440, 1500, 'Settlements list on the left and the selected settlement on the right'),
  e2: fimg('e2-directory.webp', 1440, 799, 'Staff directory: colleges on the left, departments with staff counts on the right'),
  e3: fimg('e3-staff-cards.webp', 1440, 1489, 'Staff cards for the Computer Science department'),
  e4: fimg('e4-profile-identity.webp', 1440, 789, 'Employee profile, Identity tab, with the PAN number masked'),
  e5: fimg('e5-profile-background.webp', 1440, 1107, 'Employee profile, Background tab: work experience, education, PhD and eligibility'),
}

export const ERP = {
  chip: 'Internship · [[company or "a college group, under NDA"]] · [[dates]]',
  title: 'From a 28-column spreadsheet to the weakest batch in two clicks',
  lede: 'I redesigned the finance, staff and settlement screens of a college ERP. The goal was to show where fees are behind, not only how much.',

  facts: [
    ['Role', 'Sole product designer'],
    ['Scope', 'Finance, staff and settlements'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop'],
    ['Status', 'Design phase complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'A group of five colleges runs its fees, staff and settlements on one ERP.',
  priorities: 'The client had two priorities. First, clear numbers across departments. Second, pending fees and status that are easy to see.',

  // ---------- The old way ----------
  oldTitle: 'The old screens showed numbers, but not problems',
  oldIntro: 'The finance page listed every batch with its expected, received and pending amounts. It did not show which batch needed attention.',
  problemsTitle: 'Four problems with the old screens',
  problems: [
    {
      title: 'Totals had no target',
      text: 'The page showed five totals. There was no target or percentage. So you could not tell if a number was good or bad.',
      label: 'Totals with no target',
      image: img('issue-totals.webp', 1390, 240, 'Five grey total tiles from the old finance page'),
    },
    {
      title: 'Batches were hard to compare',
      text: 'Each batch row showed rupee amounts only. To find the weakest batch, you had to do the maths yourself.',
      label: 'Rows of rupees only',
      image: img('issue-rows.webp', 1080, 256, 'Old batch rows listing expected, received, fines and pending in rupees'),
    },
    {
      title: 'Fee details were in a large export',
      text: 'Fee details were in an Excel export with 28 columns. It was hard to read on a laptop.',
      label: 'A 28-column export',
      image: img('issue-export.webp', 1218, 315, 'Part of the old Head Wise Totals export'),
    },
    {
      title: 'Every row looked the same',
      text: 'Staff attendance was one long list. In settlements, every row said "Settlement on Time", even the late ones.',
      label: 'Every row looks the same',
      image: img('issue-settlements.webp', 1334, 272, 'Old settlement rows that all read processed and Settlement on Time'),
    },
  ],
  before: {
    finance: img('before-finance.webp', 1440, 1000, 'The old finance stats page: five grey totals above nine batch rows'),
  },
  beforeNote: 'The old screens are rebuilt with sample data. [[confirm the client is OK with showing them]]',

  // ---------- Who it's for ----------
  usersTitle: 'Who uses it',
  users: 'Each person sees data based on their role. They use a desktop or laptop.',
  roles: [
    { name: 'Owners and trustees', sees: 'All five colleges', need: 'Is the group on track this year?' },
    { name: 'Group finance head', sees: 'All five colleges', need: 'Which college, program or batch is behind?' },
    { name: 'College finance head', sees: 'One college', need: 'What in my college needs a follow-up?' },
  ],
  statement: 'Show each finance head where fees are behind, and by how much.',
  statementSource: 'Based on the client\'s two priorities',

  // ---------- Key decisions ----------
  // The first one is the main idea of the project, shown with the drawer loop.
  decisionsTitle: 'Key decisions',
  decisions: [
    {
      title: 'Use drawers instead of new pages',
      text: 'Each level opens as a drawer over the dashboard. The levels you passed stay on the left, so you can go back in one click. Every level uses the same layout.',
      trade: 'Stacked drawers leave less room on a small laptop. [[how the design handles this]]',
      clip: true,
    },
    {
      title: 'Show rupees and percent together',
      text: 'Pending by college is ranked by rupees. The percent pending sits next to each bar. Rupees show where the most money is. Percent shows who is furthest behind.',
      trade: 'The ranking uses rupees only.',
    },
    {
      title: 'Two drill-down orders',
      text: 'I designed two orders below program. One goes straight to batches. The other adds departments: college, program, department, batch. [[why you kept both or which one leads]]',
      trade: '[[what the other order did better]]',
    },
  ],

  // ---------- Rejected ideas ----------
  // Only changes visible between my earlier frames and the final ones. The earlier frames are cropped
  // so the client's name doesn't show.
  rejectedTitle: 'What I changed from my first version',
  rejectedIntro: 'These are from my earlier version. [[confirm each reason, or replace it with what really drove the change]]',
  rejected: [
    {
      title: 'A line chart for monthly collection',
      why: 'A month in progress looked like a drop. The final uses one bar per month. December is lighter because it is not over yet.',
      image: img('earlier-progress.webp', 655, 355, 'Earlier collection chart: one line across the months'),
    },
    {
      title: 'A banner that named the wrong level',
      why: 'In the B.Tech drawer, the banner said B.Tech was lowest. The final names the weakest batch inside B.Tech.',
      image: img('earlier-drawer-head.webp', 1120, 420, 'Earlier B.Tech drawer: the banner names B.Tech itself'),
    },
  ],

  // ---------- Before / after ----------
  compareTitle: 'Before and after',
  compare: {
    before: img('before-finance.webp', 1440, 1000, 'Before: the old finance stats page'),
    after: fimg('f1-dashboard-top.webp', 1440, 1000, 'After: the new finance dashboard'),
  },

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Finance dashboard',
      problem: 'Totals had no target.',
      text: 'It shows received against expected for all five colleges. Below are monthly collection, pending by college and alerts. Click a college in the table to open it.',
      image: fimg('f1-dashboard.webp', 1440, 1996, 'Finance dashboard with totals, monthly collection, pending by college, alerts and the college table'),
      motion: scroll,
    },
    {
      title: 'Revenue by college',
      text: 'All five colleges are in one table. Scholarships sit under the fee amounts.',
      image: fimg('f2-revenue.webp', 1440, 1275, 'Revenue contribution: all five colleges in one table'),
      motion: scroll,
    },
    {
      title: 'College drawer',
      problem: 'Batches were hard to compare.',
      text: 'A college opens as a drawer. A banner names its weakest program.',
      image: fimg('f3-college-drawer.webp', 1440, 1009, 'Aster Engineering College drawer with its programs'),
      motion: flow('A click on B Tech opens its drawer.', { image: SHOT.f3, click: { at: [372, 598], hl: [291, 565, 1047, 74] } }, { image: SHOT.f4 }),
    },
    {
      title: 'Program drawer',
      problem: 'Nothing pointed to the batch that needed action.',
      text: 'The banner names the batch furthest behind, with its pending amount.',
      image: fimg('f4-batch-drawer.webp', 1440, 924, 'B Tech drawer: the banner names the 2029 batch'),
      motion: flow('A click on the Fee Breakdown tab shows the fee heads.', { image: SHOT.f4, click: { at: [1120, 474], hl: [864, 454, 522, 40] } }, { image: SHOT.f5 }),
    },
    {
      title: 'Fee breakdown',
      problem: 'Fee details were in a 28-column export.',
      text: 'A tab in the same drawer shows each fee head in five columns.',
      image: fimg('f5-fee-breakdown.webp', 1440, 1064, 'Fee Breakdown tab: the banner names the transport fee'),
      motion: scroll,
    },
    {
      title: 'Settlements by college',
      problem: 'Late settlements looked on time.',
      text: 'Each college shows its overdue count and a risk tag. The most urgent college is first.',
      image: fimg('f6-settlements.webp', 1440, 964, 'Settlements by college with overdue counts and risk tags'),
      motion: flow('A click on Aster Law College opens its settlements with the first one selected.', { image: SHOT.f6, click: { at: [477, 500], hl: [341, 462, 1038, 76] } }, { image: SHOT.f7b }),
    },
    {
      title: 'Settlement details',
      problem: 'Checking one settlement meant scanning a long table.',
      text: 'Pick a settlement from the list. Its details, timeline and transactions show on the right.',
      image: fimg('f7b-settlements-split.webp', 1440, 1500, 'Settlements list on the left and the selected settlement on the right'),
      motion: scroll,
    },
    {
      title: 'Staff overview',
      problem: 'Attendance was one long list.',
      text: 'It starts with today\'s counts. Colleges with the lowest attendance come first.',
      image: fimg('s1-staff.webp', 1440, 2415, 'Staff overview with attendance counts, attendance by college and top absentees'),
      motion: scroll,
    },
    {
      title: 'Staff details',
      text: 'It shows staff by type and by college. Roles, experience and publications sit below.',
      image: fimg('e1-staff-details.webp', 1440, 1830, 'Staff details: totals by type, staff by college, roles, experience and publications'),
      motion: scroll,
    },
    {
      title: 'Staff directory',
      text: 'Pick a college, then a department. It works like the finance drawers.',
      image: fimg('e2-directory.webp', 1440, 799, 'Staff directory: colleges on the left, departments with staff counts on the right'),
      motion: flow('A click on Computer Science opens its staff cards.', { image: SHOT.e2, click: { at: [783, 346], hl: [666, 311, 336, 72] } }, { image: SHOT.e3 }),
    },
    {
      title: 'Staff cards',
      text: 'Each card shows the role, contact details and IDs. Filters stay at the top.',
      image: fimg('e3-staff-cards.webp', 1440, 1489, 'Staff cards for the Computer Science department'),
      motion: scroll,
    },
    {
      title: 'Employee profile',
      text: 'Tabs split the profile into identity, background, research, workshops and achievements. ID numbers are masked.',
      image: fimg('e4-profile-identity.webp', 1440, 789, 'Employee profile, Identity tab, with the PAN number masked'),
      motion: flow('A click on the Background tab shows work history and education.', { image: SHOT.e4, click: { at: [590, 270], hl: [480, 252, 200, 40] } }, { image: SHOT.e5 }),
    },
    {
      title: 'Background and credentials',
      text: 'Work history and education sit side by side. PhD and eligibility details follow.',
      image: fimg('e5-profile-background.webp', 1440, 1107, 'Employee profile, Background tab: work experience, education, PhD and eligibility'),
      motion: scroll,
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Impact',
  outcomesIntro: 'There is no usage data. These comparisons come from the designs.',
  tasks: [
    {
      task: 'Find the weakest batch',
      before: 'Do the maths for each of the 9 batch rows. [[how you switched colleges]]',
      after: '2 clicks. The drawer names the batch.',
    },
    {
      task: 'Find the weakest fee head',
      before: 'Download the export and compare 8 fee heads.',
      after: '1 click on the Fee Breakdown tab.',
    },
    {
      task: 'Find overdue settlements',
      before: 'Compare the dates on every row.',
      after: 'The list shows the overdue count for each college.',
    },
  ],
  counts: [
    ['28 → 5', 'columns for fee details'],
    ['1 layout', 'for colleges, programs and batches'],
    ['5 colleges', 'on one screen [[confirm the old page showed one at a time]]'],
  ] as [string, string][],
  feedback: '[[A real quote from the client or team, if you have one]]',

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',
  measure: [
    'Time to find the weakest batch',
    'How often people open program and batch levels',
    'Whether the banner changes what they open first',
  ],

  // ---------- Sources ----------
  sourcesTitle: 'Sources',
  sources: [
    'The client\'s old ERP screens, rebuilt with sample data.',
    'My earlier version of this redesign.',
    '[[the brief, and any client notes]]',
    'No user research or usage data.',
  ],
}

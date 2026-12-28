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
  chip: 'Internship project',
  title: 'An ERP to manage fees and staff across a group of colleges',
  lede: 'I redesigned the finance, staff and settlement screens of a college ERP. The new design shows which college, program or batch is behind on fees.',

  facts: [
    ['Role', 'I was the sole product designer.'],
    ['Scope', 'Finance, staff and settlements'],
    ['Platform', 'Desktop and laptop'],
    ['Internship', 'Aug 2025 – Apr 2026'],
  ] as [string, string][],

  // ---------- Context ----------
  product: 'This ERP is software for a group of colleges. It manages fees, staff and settlements. I worked on it during my internship.',
  goals: 'The redesign had two goals. The first goal was to show clear numbers for every department. The second goal was to make pending fees easy to see.',

  // ---------- The old way ----------
  oldTitle: 'It was hard to see which college was behind on fees',
  oldIntro: 'The old finance page listed every batch. Each row showed the expected, received and pending fees.',
  problemsTitle: 'Four usability problems in the old design',
  problems: [
    {
      title: 'Totals had no target',
      text: 'The page showed five totals. It did not show a target or a percentage. Users could not tell if a number was good or bad.',
      label: 'Totals with no target',
      image: img('issue-totals.webp', 1390, 240, 'Five grey total tiles from the old finance page'),
    },
    {
      title: 'Batches were hard to compare',
      text: 'Each row showed only amounts in rupees. Users had to calculate which batch was behind.',
      label: 'Rows with only amounts',
      image: img('issue-rows.webp', 1080, 256, 'Old batch rows listing expected, received, fines and pending in rupees'),
    },
    {
      title: 'Fee details were hard to read',
      text: 'Fee details were in an Excel file with 28 columns. The file was too wide to read easily on a laptop.',
      label: 'An Excel file with 28 columns',
      image: img('issue-export.webp', 1218, 315, 'Part of the old Head Wise Totals export'),
    },
    {
      title: 'Urgent items did not stand out',
      text: 'Staff attendance was one long list. Every settlement said "Settlement on Time", even the late ones.',
      label: 'Every row looks the same',
      image: img('issue-settlements.webp', 1334, 272, 'Old settlement rows that all read processed and Settlement on Time'),
    },
  ],
  before: {
    finance: img('before-finance.webp', 1440, 1000, 'The old finance stats page: five grey totals above nine batch rows'),
  },
  beforeNote: 'This is the old screen, rebuilt with sample data.',

  // ---------- Who it's for ----------
  usersTitle: 'Users and their needs',
  users: 'Each user sees data based on their role. They work on a desktop or laptop.',
  roles: [
    { name: 'Owners and trustees', sees: 'All five colleges', need: 'Is the group on track this year?' },
    { name: 'Group finance head', sees: 'All five colleges', need: 'Which college, program or batch is behind?' },
    { name: 'College finance head', sees: 'One college', need: 'What needs a follow-up in my college?' },
  ],
  statement: 'Finance heads can see the total fees collected. They cannot see which college, program or batch is behind.',

  // ---------- Key decisions ----------
  // The first one is the main idea of the project, shown with the drawer loop.
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Open details in a drawer, not a new page',
      text: 'Users click a college to open its details in a side drawer. The dashboard stays behind it. Users can go back to an earlier level in one click. Every level has the same layout.',
      trade: 'Open drawers take up space on a small laptop. So earlier levels shrink to narrow strips.',
      clip: true,
    },
    {
      title: 'Show the amount and the percentage together',
      text: 'The chart shows the pending amount for each college. The percentage is next to each bar. The amount shows where the most money is pending. The percentage shows which college is furthest behind.',
      trade: 'The chart is sorted by amount only. It is not sorted by percentage.',
    },
    {
      title: 'Design two drill-down flows',
      text: 'A drill-down takes users from a total to its details. The first flow goes from program to batch. The second flow adds a department step before batch. Batches show which year is behind. Departments show who can follow up.',
      trade: 'The second flow needs one more click.',
    },
  ],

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
      problem: 'Totals had no target.',
      text: 'The dashboard compares received fees with expected fees for all five colleges. It also shows monthly collection, pending fees by college and alerts.',
      image: fimg('f1-dashboard.webp', 1440, 1996, 'Finance dashboard with totals, monthly collection, pending by college, alerts and the college table', SIDEBAR),
      motion: scroll,
    },
    {
      title: 'College details',
      problem: 'Batches were hard to compare.',
      text: 'Each drawer has a banner at the top. The banner names the item that is furthest behind. The Fee Breakdown tab shows fee details in 5 columns instead of 28.',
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
      problem: 'Late settlements looked on time.',
      text: 'Each college shows its overdue count and a risk tag. The most urgent college comes first. Inside a college, users see the list and the details side by side.',
      image: SHOT.f6,
      motion: flow('A click on Aster Law College opens its settlements.', { image: SHOT.f6, click: { at: [477, 500], hl: [341, 462, 1038, 76] } }, { image: SHOT.f7b }),
    },
    {
      title: 'Staff overview',
      problem: 'Attendance was one long list.',
      text: 'The page starts with the attendance for today. Colleges with the lowest attendance come first.',
      image: fimg('s1-staff.webp', 1440, 2415, 'Staff overview with attendance counts, attendance by college and top absentees', SIDEBAR),
      motion: scroll,
    },
    {
      title: 'Staff directory',
      text: 'Users choose a college and then a department. Each staff card shows the role, contact details and IDs.',
      image: SHOT.e2,
      motion: flow('A click on Computer Science opens its staff cards.', { image: SHOT.e2, click: { at: [783, 346], hl: [666, 311, 336, 72] } }, { image: SHOT.e3 }),
    },
    {
      title: 'Employee profile',
      text: 'The profile has five tabs: identity, background, research, workshops and achievements. ID numbers are masked for privacy.',
      image: SHOT.e4,
      motion: flow('A click on the Background tab shows work history and education.', { image: SHOT.e4, click: { at: [590, 270], hl: [480, 252, 200, 40] } }, { image: SHOT.e5 }),
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Outcomes',
  outcomesIntro: 'I counted the steps for the same tasks in the old and new designs.',
  tasks: [
    {
      task: 'Find the batch that is furthest behind',
      before: 'Calculate it from 9 batch rows.',
      after: '2 clicks. The drawer names the batch.',
    },
    {
      task: 'Find the fee type that is furthest behind',
      before: 'Download the Excel file and compare 8 fee types.',
      after: '1 click on the Fee Breakdown tab.',
    },
    {
      task: 'Find overdue settlements',
      before: 'Check the dates on every row.',
      after: 'The list shows the overdue count for each college.',
    },
  ],
  counts: [
    ['28 → 5', 'columns for fee details'],
    ['1 layout', 'for colleges, programs and batches'],
    ['5 colleges', 'on one screen'],
  ] as [string, string][],

  // ---------- Reflection ----------
  measure: [
    'Time taken to find the batch that is furthest behind',
    'How often users open the program and batch levels',
    'Whether users open the item named in the banner first',
  ],
}

// Copy for the long-form College Group ERP case study (src/components/college/CollegeErpStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is sample data from the design.
// Step and column counts are counted from the designs (old screens vs new), not measured with users.

const S = '/case-studies/college-erp/story'

export type StoryImage = { src: string; width: number; height: number; alt: string }
const img = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${S}/${file}`, width, height, alt })

export const ERP = {
  chip: 'Internship · [[company or "a college group, under NDA"]] · [[dates]]',
  title: 'From a 28-column spreadsheet to the weakest batch in two clicks',
  lede: 'I redesigned the finance, staff and settlements screens of an ERP that a group of five colleges runs on, so that every screen answers where the money is behind, not only how much.',

  facts: [
    ['Role', 'Sole designer. Finance, staff and settlements screens.'],
    ['Team', '[[who you worked with: PM, developers, the client contact]]'],
    ['Scope', 'Finance dashboard, four-level drill-down, staff attendance, settlements'],
    ['Timeline', '3 months'],
    ['Status', '[[design delivered / handed off / in development / live]]'],
  ] as [string, string][],

  tldr: [
    ['Problem', 'The old finance screens showed totals with no target, and the detail lived in a 28-column Excel export.'],
    ['What I did', 'One dashboard for the group, and stacked drawers that drill from group to college to programme to batch, each naming its weakest row.'],
    ['What changed', 'Finding the batch furthest behind on fees takes two clicks in the new design, with no arithmetic (counted from the designs).'],
  ] as [string, string][],

  // ---------- The old way ----------
  oldTitle: 'The old system said how much, but never where',
  oldIntro:
    'The group runs several colleges on one ERP. Its finance page listed every batch with what was expected, received and pending. The numbers were all there. What the page could not do was tell anyone which of them needed attention.',
  problemsTitle: 'Four issues made the old screens hard to act on',
  problems: [
    {
      title: 'Totals had nothing to be measured against',
      text: 'Five grey tiles showed expected, received, pending, received with fines and fines, each also spelled out in words. There was no target and no percentage, so a big number could be good news or bad news.',
    },
    {
      title: 'Comparing batches meant doing arithmetic',
      text: 'Each of the nine batch rows listed rupee amounts only. To find the batch furthest behind, you had to divide pending by expected yourself, row by row.',
    },
    {
      title: 'The detail lived in a 28-column export',
      text: 'The Head Wise Totals button downloaded a sheet with 4 label columns and 8 fee heads, each split into total, paid and due. That is 28 columns, read on a laptop screen.',
    },
    {
      title: 'Staff and settlements had the same flat shape',
      text: 'Staff attendance was three counts and one long list, where each row was only present or absent. In settlements, every row read "processed" and "Settlement on Time", including rows settled two days after their due date.',
    },
  ],
  before: {
    finance: img('before-finance.webp', 1440, 1000, 'The old Academic Finance Stats page: five grey total tiles above nine batch rows of rupee amounts'),
    sheet: img('before-sheet.webp', 1600, 479, 'The old Head Wise Totals export: a 28-column spreadsheet of fee heads split into total, paid and due'),
    staff: img('before-staff.webp', 1440, 905, 'The old staff page: present, absent and on leave counts above one long staff list'),
    settlements: img('before-settlements.webp', 1440, 1045, 'The old settlements list, where every row reads processed and Settlement on Time'),
  },
  beforeNote: 'The old screens are rebuilt with sample names and figures. [[confirm the client is OK with showing the old system\'s layout]]',

  // ---------- Who it's for ----------
  usersTitle: 'Who opens these screens, and what they need to get done',
  users:
    '[[Who uses each screen. For example: the trust chairman, the accountant, the principal, HR. Replace with what you actually know about the client\'s roles.]]',
  // Use cases: the jobs each screen has to do. These are read from what the screens offer, not from
  // research; the owner of each job is a gap until Anu confirms the roles.
  useCases: [
    { job: 'See whether the group is on track for the year', who: '[[role]]', where: 'Finance dashboard' },
    { job: 'Find which college, programme and batch is furthest behind on fees', who: '[[role]]', where: 'Drill-down drawers' },
    { job: 'Check who is absent, late or on leave today', who: '[[role]]', where: 'Staff attendance' },
    { job: 'Spot a settlement that is late or pending', who: '[[role]]', where: 'Settlements' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Three decisions shaped the redesign',
  decisions: [
    {
      title: 'Drawers over the page, not new pages',
      text: 'Each level opens as a drawer over the one before, and the earlier levels stay as labelled spines. A new page per level would lose the comparison you came from.',
      trade: 'Four stacked drawers get narrow on a small laptop. [[how the design handles this, or note it as a known limit]]',
    },
    {
      title: 'Percent of target before rupees',
      text: 'Rows are compared by percent collected against what each one expected, so a small college and a large one sit on the same scale. The rupee amounts stay in the row for anyone who needs them.',
      trade: 'A large college slightly behind can owe more money than a small college far behind, so pending stays a visible column.',
    },
    {
      title: 'Two drill-down orders, one kept',
      text: 'The file explores two orders below programme: batch then department, and department then batch. [[which order you kept, and why]]',
      trade: '[[what the other order did better]]',
    },
  ],

  insight: 'What if every level answered the same question: who is furthest behind, and by how much?',

  // ---------- Rejected ideas ----------
  rejectedTitle: 'My first version got some of this wrong',
  rejectedIntro:
    'These frames are from my earlier version of the dashboard and drawers. The reasons are how I read the changes now. [[confirm each reason, or replace it with what actually drove the change: client feedback, a dev constraint, a review]]',
  rejected: [
    {
      title: 'A greeting banner with a bare 80%',
      why: 'The bar said 80% collected but never said 80% of what. The final names the target at the end of the bar.',
      image: img('earlier-banner.webp', 965, 212, 'Earlier banner: Welcome back, received total, and an 80% collected bar with no target'),
    },
    {
      title: 'A second figure under every number',
      why: 'Each amount carried a smaller ₹1.60 Cr with an info icon, which doubled what you had to read. [[what the second figure stood for]]',
      image: img('earlier-drawer-head.webp', 1120, 420, 'Earlier B.Tech drawer header: every figure has a smaller amount and an info icon beneath it'),
    },
    {
      title: 'A lowest-collection line with no way in',
      why: 'Inside the B.Tech drawer it named B.Tech itself, and it had no action. The final names the weakest row one level down and opens it.',
      image: undefined,
    },
    {
      title: 'A collection chart with no target line',
      why: 'A curve that rises and falls by month cannot say whether collection is on track. The final draws the target as a dashed line.',
      image: img('earlier-progress.webp', 655, 355, 'Earlier collection progress chart: a monthly curve with no target line'),
    },
    {
      title: 'A pending-amount ranking in crores',
      why: 'Ranking colleges by rupees pending puts the biggest college on top, not the one furthest behind. The final ranks by percent collected against target.',
      image: undefined,
    },
  ],

  // ---------- Before / after ----------
  compareTitle: 'The same finance data, before and after',
  compare: {
    before: img('before-finance.webp', 1440, 1000, 'Before: the old finance stats page'),
    after: img('after-finance.webp', 1440, 1000, 'After: the new finance dashboard with a target bar and collection by college'),
  },

  // ---------- Final design, piece by piece ----------
  finalTitle: 'The final design, piece by piece',
  pieces: [
    {
      title: 'One banner, one target',
      text: 'Received sits next to its percentage, and the target closes the bar. Pending, expected and fines sit under it as three equal tiles, so the eye reads one number first.',
      image: img('summary.webp', 2040, 546, 'The consolidated finances banner: ₹93.8 Cr received, 83.8% collected, target ₹112 Cr'),
    },
    {
      title: 'Colleges ranked by how far behind they are',
      text: 'Collection by college shows each one as a percentage of what it expected, coloured green, amber or red, so a small college and a large one compare fairly. The table under it opens any college.',
      image: img('dashboard.webp', 2240, 2531, 'The full finance dashboard: banner, collection chart with target line, alerts, collection by college and the college table'),
    },
    {
      title: 'Drill down without leaving the page',
      text: 'Group, college, programme and batch each open as a drawer over the last. The levels behind stay visible as labelled spines on the left, so you always know where you are and can step back.',
      clip: true,
    },
    {
      title: 'The weakest row is named at every level',
      text: 'Each drawer opens with a lowest-collection line that names the weakest row one level down, its pending amount and its percentage, with a button straight to it. The same row is tinted in the table.',
      image: img('drawer-programme.webp', 1600, 1362, 'The BA LLB drawer: lowest collection is the 2025 batch at 33% collected, with an Open batch button'),
    },
    {
      title: 'The spreadsheet becomes a tab',
      text: 'Every drawer has a Fee heads tab next to its rows, so the fee-head detail from the 28-column export sits at the level you are already looking at. [[add a frame of the final Fee heads tab]]',
    },
    {
      title: 'Staff attendance you can filter',
      text: 'Status tabs carry their counts (present, absent, on leave, late, early check-out), with search and college, department and division filters. Check-in and check-out times are coloured when they are off.',
      image: img('attendance.webp', 2240, 1352, 'The attendance list with status tabs and counts, search, filters, and coloured check-in times'),
    },
    {
      title: 'A late settlement looks late',
      text: 'Settlements split into pending, settled, late and refunded. A late row is tinted and says "2 days late" in its status, and "Due in the next 7 days" replaces the old "Future Settlements" total.',
      image: img('settlements.webp', 2240, 1370, 'The settlements screen with status tabs, and a late row tinted and marked 2 days late'),
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'What changed, counted from the designs',
  outcomesIntro:
    'I don\'t have usage data. These counts come from walking the same tasks through the old screens and the new ones.',
  tasks: [
    {
      task: 'Find the batch furthest behind on fees',
      before: 'Open the finance stats page and divide pending by expected for each of the 9 batch rows. [[how you moved between colleges in the old system]]',
      after: '2 clicks from the dashboard: the college, then the programme. The lowest-collection line names the batch. No arithmetic.',
    },
    {
      task: 'See who checked in late today',
      before: 'No late status. Scan the check-in column of the whole list.',
      after: '1 click on the Late tab, which shows its count before you click.',
    },
    {
      task: 'Find settlements that came in late',
      before: 'Compare due date and settled date on every row. The remark reads "Settlement on Time" either way.',
      after: '1 click on the Late tab. Each late row says how many days late.',
    },
  ],
  counts: [
    ['28 → 5', 'columns: the export vs each drawer table (name, received, expected, pending, collection)'],
    ['1 pattern', 'the same drawer, banner and table at four levels: group, college, programme, batch'],
    ['1 scale', 'green, amber and red mean the same thing across finance, staff and settlements'],
  ] as [string, string][],
  feedback: '[[A real line of feedback from the client, PM or developers, if you have one. Leave this out if not.]]',

  // ---------- Reflection ----------
  reflectTitle: 'Looking back',
  differently: '[[One or two things you would do differently. For example, whether you would test the drill-down order with the accountant before building out all four levels.]]',
  measure: [
    'Time to find the weakest college, old screens vs new',
    'How often finance staff drill past college level',
    'Whether the lowest-collection line changes what they open first',
  ],

  // ---------- Sources ----------
  sourcesTitle: 'What this is based on',
  sources: [
    'The client\'s existing ERP screens: finance stats, the Head Wise Totals export, staff, settlements and bank accounts. Rebuilt here with sample names and figures.',
    'My earlier version of the redesign, from the same file.',
    '[[the brief or PRD, and any client calls or messages about goals]]',
    'No user research or usage data. Step and column counts are counted from the designs.',
  ],
}

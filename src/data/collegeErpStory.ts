// Copy for the long-form College Group ERP case study (src/components/college/CollegeErpStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is sample data from the design.
// Step and column counts are counted from the designs (old screens vs new), not measured with users.

const S = '/case-studies/college-erp/story'

export type StoryImage = { src: string; width: number; height: number; alt: string }
const img = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${S}/${file}`, width, height, alt })

const F = '/case-studies/college-erp/final'
const fimg = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${F}/${file}`, width, height, alt })

export const ERP = {
  chip: 'Internship · [[company or "a college group, under NDA"]] · [[dates]]',
  title: 'From a 28-column spreadsheet to the weakest batch in two clicks',
  lede: 'I redesigned the finance, staff and settlements screens of an ERP that a group of five colleges runs on, so that every screen answers where the money is behind, not only how much.',

  facts: [
    ['Role', 'Sole designer. Finance, staff and settlements screens.'],
    ['Team', '[[who you worked with: PM, developers, the client contact]]'],
    ['Scope', 'Finance dashboard, four-level drill-down, staff attendance, settlements'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop first'],
    ['Status', 'Designed, never shipped: I left the company before it was built'],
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
      label: 'Totals with no target',
      image: img('issue-totals.webp', 1390, 240, 'Five grey total tiles from the old finance page'),
    },
    {
      title: 'Comparing batches meant doing arithmetic',
      text: 'Each of the nine batch rows listed rupee amounts only. To find the batch furthest behind, you had to divide pending by expected yourself, row by row.',
      label: 'Rows of rupees only',
      image: img('issue-rows.webp', 1080, 256, 'Old batch rows listing expected, received, fines and pending in rupees'),
    },
    {
      title: 'The detail lived in a 28-column export',
      text: 'The Head Wise Totals button downloaded a sheet with 4 label columns and 8 fee heads, each split into total, paid and due. That is 28 columns, read on a laptop screen.',
      label: 'A 28-column export',
      image: img('issue-export.webp', 1218, 315, 'Part of the old Head Wise Totals export'),
    },
    {
      title: 'Staff and settlements had the same flat shape',
      text: 'Staff attendance was three counts and one long list, where each row was only present or absent. In settlements, every row read "processed" and "Settlement on Time", including rows settled two days after their due date.',
      label: 'Every row looks the same',
      image: img('issue-settlements.webp', 1334, 272, 'Old settlement rows that all read processed and Settlement on Time'),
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
    'What each person sees depends on their role. Everyone works on a desktop or laptop.',
  roles: [
    { name: 'Owners and trustees', sees: 'All five colleges', need: 'Whether the group is on track for the year.' },
    { name: 'Group finance head', sees: 'All five colleges', need: 'Which college, program or batch is behind, and by how much.' },
    { name: 'College finance head', sees: 'One college, down to departments and programs', need: 'Which program, batch or fee head in their college needs a follow-up.' },
  ],
  priorities: 'The client asked for two things, in this order: transparency across departments, then pending fees and status that are visible enough for problems to surface on their own.',
  statement: 'Show every finance head, at their own level, where fees are behind and by how much, without opening a spreadsheet.',
  statementSource: 'Written from the client\'s two priorities',
  // Use cases: the jobs each screen has to do. These are read from what the screens offer, not from
  // research; the owner of each job is a gap until Anu confirms the roles.
  useCases: [
    { job: 'See whether the group is on track for the year', who: 'Owners, trustees, group finance head', where: 'Finance dashboard' },
    { job: 'Find which college, program and batch is furthest behind on fees', who: 'Group and college finance heads', where: 'Drill-down drawers' },
    { job: 'Check who is absent, late or on leave today', who: '[[role]]', where: 'Staff attendance' },
    { job: 'Spot a settlement that is late or pending', who: '[[role]]', where: 'Settlements' },
  ],

  // ---------- Key decisions ----------
  // The first one is the main idea of the project, shown with the drawer loop.
  decisionsTitle: 'The decisions that shaped the redesign',
  decisions: [
    {
      title: 'Drill down in drawers, not new pages',
      text: 'The group dashboard stays behind every level. A college opens as a drawer over it, a program opens inside that drawer, and each level you pass stays on the left as a labelled spine ("All Colleges", then the college) that you can click back to. Each level repeats the same banner, the same lowest-collection line and the same table, so once you can read one level you can read them all.',
      trade: 'Stacked drawers leave less width for the table on a small laptop. [[how the design handles this, or note it as a known limit]]',
      clip: true,
    },
    {
      title: 'Rupees and percent answer different questions, so both stay',
      text: 'Pending by college ranks colleges by rupees owed: where the most money is. Beside each bar sits the percent of expected still pending: who is furthest behind. A large college can owe the most while a small one is further behind, so one chart shows both.',
      trade: 'The bars rank by rupees only, so the college furthest behind in percent is not always at the top.',
    },
    {
      title: 'Two drill-down orders, one kept',
      text: 'The file explores two orders below program: batch then department, and department then batch. The final goes college, program, batch. [[why you kept this order]]',
      trade: '[[what the other order did better]]',
    },
  ],

  insight: 'What if every level answered the same question: who is furthest behind, and by how much?',

  // ---------- Rejected ideas ----------
  // Only changes visible between my earlier frames and the final ones. The earlier frames are cropped
  // so the client's name doesn't show.
  rejectedTitle: 'What I changed from my first version',
  rejectedIntro:
    'These frames are from my earlier version of the dashboard and drawers. The reasons are how I read the changes now. [[confirm each reason, or replace it with what actually drove the change: client feedback, a dev constraint, a review]]',
  rejected: [
    {
      title: 'A curve that made unfinished months look like a drop',
      why: 'The earlier chart drew one line through the months, so a month still in progress read as a fall. The final gives each month its own labelled bar, marks December as month to date with a lighter bar, and leaves January to May as empty slots that are not due yet.',
      image: img('earlier-progress.webp', 655, 355, 'Earlier collection progress chart: a monthly curve with no expected line'),
    },
    {
      title: 'A lowest-collection line that named itself',
      why: 'Inside the B.Tech drawer, the earlier banner said the lowest collection was B.Tech. The final names the weakest row one level down: inside B.Tech, the 2029 batch.',
      image: img('earlier-drawer-head.webp', 1120, 420, 'Earlier B.Tech drawer: the lowest-collection line names B.Tech itself'),
    },
  ],

  // ---------- Before / after ----------
  compareTitle: 'The same finance data, before and after',
  compare: {
    before: img('before-finance.webp', 1440, 1000, 'Before: the old finance stats page'),
    after: fimg('f1-dashboard-top.webp', 1440, 1000, 'After: the finance dashboard with received against expected, fees collected each month and alerts'),
  },

  // ---------- Final design, piece by piece ----------
  finalTitle: 'The final design, piece by piece',
  pieces: [
    {
      title: 'One screen answers: how much is in, how much is pending, and where',
      problem: 'Five grey totals with no target, so a big number could be good or bad news.',
      text: 'The dashboard opens on received against expected for all five colleges, with scholarships beside each total. Below sit fees collected each month, pending by college with the highest first, and alerts. The college table at the bottom opens any college.',
      image: fimg('f1-dashboard.webp', 1440, 1996, 'The finance dashboard: summary banner, fees collected each month, alerts, pending by college and the college table'),
    },
    {
      title: 'Every college side by side, with scholarships next to the fees',
      text: 'Revenue contribution puts all five colleges in one table with received, expected, pending, fines and collection percent. Scholarships approved, pending and expected sit under the matching fee figures.',
      image: fimg('f2-revenue.webp', 1440, 1275, 'Revenue contribution: totals with scholarships beneath them, and all five colleges in one table'),
    },
    {
      title: 'Open a college without losing the group view behind it',
      problem: 'Comparing batches meant dividing pending by expected by hand, row by row.',
      text: 'A college opens as a drawer over the dashboard. Every level you pass stays on the left as a labelled spine, so you can step back to any of them. Its banner, its lowest-collection line and its program table use the same layout as the level above.',
      image: fimg('f3-college-drawer.webp', 1440, 1009, 'Aster Engineering College drawer: banner, lowest collection B Tech, and the program table'),
    },
    {
      title: 'Drill into a program and the weakest batch is called out first',
      problem: 'Nothing pointed at the batch that needed a follow-up.',
      text: 'Opening a program shows its batches in the same drawer. The banner above the table names the batch furthest behind, with its pending amount and collection percent.',
      image: fimg('f4-batch-drawer.webp', 1440, 924, 'B Tech drawer: lowest collection is the 2029 batch, then the four batches'),
    },
    {
      title: 'Same drawer, one tab over: which fee head is falling behind',
      problem: 'Fee-head detail lived in a 28-column export.',
      text: 'The Fee Breakdown tab turns the 28-column export into five columns at the level you are already looking at: fee head, received, expected, pending and collection percent.',
      image: fimg('f5-fee-breakdown.webp', 1440, 1064, 'B Tech drawer on the Fee Breakdown tab: lowest collection is the transport fee'),
    },
    {
      title: 'Colleges ranked by overdue settlements, so the urgent ones come first',
      problem: 'Every settlement read "processed" and "Settlement on Time", even late ones.',
      text: 'Settlements groups the bank settlements by college, counts the overdue transactions and tags each college Critical, At risk or On track.',
      image: fimg('f6-settlements.webp', 1440, 964, 'Settlements by college with overdue counts and risk tags'),
    },
    {
      title: 'Pick a settlement from the list and its details stay beside it',
      problem: 'Checking one settlement meant reading due and settled dates across a long table.',
      text: 'Settlements open as a split view: the list on the left, tagged Pending or Overdue with due dates, and the selected settlement pinned on the right with its due date, a timeline from initiated to settled, and the transactions that add up to its amount.',
      image: fimg('f7b-settlements-split.webp', 1440, 1500, 'Settlements split view: the pending list on the left and the selected settlement on the right, with timeline and four transactions'),
    },
    {
      title: "Today's attendance across five colleges at a glance",
      problem: 'Attendance was three counts and one long list of present or absent.',
      text: 'Staff overview opens on present, absent, on leave, late check-in and early check-out counts. Attendance by college lists the lowest present rate first, and a needs-attention list sits beside it, above staff by role and the top absentees.',
      image: fimg('s1-staff.webp', 1440, 2415, 'Staff overview: attendance counts, attendance by college lowest first, needs attention, staff by college and role, and top absentees'),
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
      after: '2 clicks from the dashboard: the college, then the program its banner names. The batch drawer names the weakest batch. No arithmetic.',
    },
    {
      task: 'See which fee head is falling behind',
      before: 'Download the 28-column export and compare paid against total for each of the 8 fee heads.',
      after: '1 click on the Fee Breakdown tab of the drawer you are in. Its banner names the lowest fee head.',
    },
    {
      task: 'Find the colleges with overdue settlements',
      before: 'Compare due date and settled date on every row. The remark reads "Settlement on Time" either way.',
      after: 'The settlements list opens on the overdue count and a risk tag for each college, most urgent first.',
    },
  ],
  counts: [
    ['28 → 5', 'columns: the export vs the Fee Breakdown tab (fee head, received, expected, pending, collection)'],
    ['1 drawer', 'the same banner, lowest-collection line and table for colleges, programs and fee heads'],
    ['5 colleges', 'compared on one screen, where the old page showed one at a time [[confirm the old page was per college]]'],
  ] as [string, string][],
  feedback: '[[A real line of feedback from the client, PM or developers, if you have one. Leave this out if not.]]',

  // ---------- Reflection ----------
  reflectTitle: 'Looking back',
  differently: '[[One or two things you would do differently. For example, whether you would test the drill-down order with the accountant before building out all four levels.]]',
  measure: [
    'Time to find the weakest batch, old screens vs new',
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

// Copy for the long-form Pulsefit case study (src/components/pulsefit/PulsefitStory.tsx).
// Same shape as collegeErpStory.ts. Text in [[double brackets]] is a gap for Anu to fill: the page
// shows it as a marked placeholder, so nothing unconfirmed reads as fact. Every number on the
// screens is made-up sample data (Sep 2024). Comparisons come from the designs, not from users.

import type { StoryImage } from './collegeErpStory'

const F = '/case-studies/gym-crm/final'
const fimg = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${F}/${file}`, width, height, alt })

// How a piece is shown: a tall screen scrolls in a window; an interaction plays with a cursor.
// Click targets are in the screen's own 1440-wide pixels, with the screen at its top.
type Rect = [number, number, number, number]
type Click = { at: [number, number]; hl: Rect }
const scroll = { kind: 'scroll' as const, pins: { nav: 258, navBottom: 0 } }
const scrollForm = { kind: 'scroll' as const, pins: { nav: 258, navBottom: 0, footer: 76 } }
const flow = (label: string, ...steps: { image: StoryImage; click?: Click }[]) => ({ kind: 'flow' as const, label, steps })

const SHOT = {
  leads: fimg('v4-leads-table.webp', 1440, 900, 'Leads table with status tabs, a bulk action bar and actions on each row'),
  newLead: fimg('v4-create-lead.webp', 1440, 1250, 'Create lead on one page, with a step panel to jump between sections'),
  plans: fimg('v4-plans.webp', 1440, 1259, 'Plan cards with a category tag, price, GST and members on each plan'),
  createPlan: fimg('v4-create-plan.webp', 1440, 1628, 'Create plan on one page, with what the member pays on the first bill'),
  staff: fimg('v4-staff.webp', 1440, 1113, 'Staff table with type, contact and today\'s shift'),
  addStaff: fimg('v4-add-staff.webp', 1440, 1668, 'Add staff on one page: details, address, role, shift and app access'),
  equipment: fimg('v4-equipment.webp', 1440, 1064, 'Equipment inventory with the condition of each model and an overdue alert'),
  repair: fimg('v4-log-repair.webp', 1440, 1108, 'Log repair: pick the machine and units, then the date, owner and reminders'),
  workouts: fimg('v4-workouts.webp', 1440, 900, 'Workout plans as cards with level, goal, schedule, trainer and members'),
  builder: fimg('v4-workout-builder.webp', 1440, 1717, 'Workout builder with a tab for each day and sets for each exercise'),
}

// Click target for the main button in a page header (screen pixels, button top at y=110).
const btnAt = (x: number, w: number, y = 110, h = 42): Click => ({ at: [x + w / 2, y + h / 2], hl: [x, y, w, h] })

export const PULSEFIT = {
  chip: 'Internship · Pulsefit · [[dates]]',
  title: 'A gym CRM that opens on who needs action today',
  lede: 'I designed the MVP of Pulsefit, a CRM for gyms. It keeps every lead in view until it becomes a member, and every member in view until they renew.',

  facts: [
    ['Role', 'Sole product designer'],
    ['Scope', 'Leads, members, plans, staff, tasks, equipment, workouts, email and the website'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop'],
    ['Status', 'MVP design complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Pulsefit is gym management software. Gym owners and their staff use it to run sales, members and the floor.',
  priorities: 'I was the first designer on the product. I designed the first version of every module.',

  // ---------- The problem ----------
  oldTitle: 'The front desk was busy, and leads slipped through',
  oldIntro: 'The front desk handles calls, walk-ins and messages all day. Leads written on paper got lost.',
  problemsTitle: 'Three problems to solve',
  problems: [
    {
      title: 'Leads went cold',
      text: 'Nothing showed which lead was waiting for a call. A lead could sit for weeks before anyone noticed. [[confirm]]',
    },
    {
      title: 'Members left quietly',
      text: 'Expiring plans, unpaid fees and drops in attendance were found late. [[confirm]]',
    },
    {
      title: 'Each task lived in a different place',
      text: 'Plans, staff, equipment and email were tracked in separate tools. [[confirm the tools they used]]',
    },
  ],

  // ---------- Who it's for ----------
  usersTitle: 'Who uses it',
  users: 'Gym owners and their staff. They work on a desktop or laptop at the gym.',
  roles: [
    { name: 'Gym owner', sees: 'The whole gym', need: 'Are we growing this month?' },
    { name: 'Manager', sees: 'Members, staff and equipment', need: 'Who needs action today?' },
    { name: 'Front desk and sales', sees: 'Leads and members', need: 'Who do I call next?' },
  ],
  statement: 'Show the gym team who needs action today, and let them act from the same row.',
  statementSource: 'Based on the brief from Pulsefit',

  // ---------- Key decisions ----------
  decisionsTitle: 'Key decisions',
  decisions: [
    {
      title: 'Keep my layout, fix what was weak',
      text: 'The redesign keeps my sidebar, task columns, KPI cards, funnel and plan cards. I fixed the numbers, the spacing and the screens where the flow was slow.',
      trade: 'Some screens look close to my first version. That is on purpose.',
    },
    {
      title: 'Act from the row',
      text: 'Every task list and table ends each row in its next step, like Call, Renew or Follow up. Tables get a bulk bar when rows are selected.',
      trade: 'Rows get wider, so less important columns moved into the detail view.',
    },
    {
      title: 'One page for every form',
      text: 'Forms were steppers. Now each form is one page. The step panel stays on the left to jump between sections, and the footer keeps the total and the save button in view.',
      trade: 'Pages get longer, so the step panel shows what is done.',
    },
  ],

  // ---------- Iterations ----------
  rejectedTitle: 'What I changed from my first version',
  rejectedIntro: 'These are from my first MVP design. I reviewed every number and flow, then fixed what did not hold up.',
  rejected: [
    {
      title: 'Four charts that disagreed',
      why: 'The conversion rate said 34%. The funnel said 5%. The charts used different months. The final has one funnel for one month, from new leads to converted.',
      image: fimg('earlier-lead-charts.webp', 1171, 1000, 'First lead dashboard: KPI cards, a line chart, a source chart and a funnel'),
    },
    {
      title: 'A plan chart that did not match the members',
      why: 'The chart added up to 1,043 members, but only 234 were active. Its axis was in dollars. The final counts members per plan, and the plans add up to 234.',
      image: fimg('earlier-members-charts.webp', 1170, 1000, 'First members overview: KPI cards, a trend line and a members by plans chart'),
    },
    {
      title: 'A repair form that asked for typing',
      why: 'Staff typed the category, model and quantity for every repair. The final picks the machine from the equipment list and asks only for the issue.',
      image: fimg('earlier-repair-form.webp', 1440, 1278, 'First repair form with category, model name and quantity fields'),
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Leads dashboard',
      problem: 'Leads went cold.',
      text: 'The page opens on three task columns: stale leads, missed follow-ups and leads with missing details. Each row has its action. Below sit the KPIs, the funnel, lead sources, weekly flow and the team.',
      image: fimg('v4-leads-dashboard.webp', 1440, 2344, 'Leads dashboard with task columns, KPIs, funnel, sources, weekly flow and team performance'),
      motion: scroll,
    },
    {
      title: 'Leads table and create lead',
      text: 'Tabs split open, converted and lost leads. Status and owner change right in the row. Create lead is one page with three sections.',
      image: SHOT.leads,
      motion: flow('A click on New Lead opens the form.', { image: SHOT.leads, click: btnAt(1288, 120, 108, 42) }, { image: SHOT.newLead }),
    },
    {
      title: 'Members dashboard',
      problem: 'Members left quietly.',
      text: 'Tasks come first: expiring plans, incomplete profiles, attendance drops and frozen members, each with its action. Check-ins by hour, the member trend and members by plan sit below.',
      image: fimg('v4-members-dashboard.webp', 1440, 2449, 'Members dashboard with task lists, check-ins by hour, KPIs and charts'),
      motion: scroll,
    },
    {
      title: 'Add member',
      text: 'Details, plan and payment sit on one page. The bill updates as you pick the plan, the discount and the joining fee.',
      image: fimg('v4-add-member.webp', 1440, 1932, 'Add member on one page with plan cards and a live bill summary'),
      motion: scrollForm,
    },
    {
      title: 'Plans',
      problem: 'Each task lived in a different place.',
      text: 'Each plan card shows its price, GST, extension, pause and members. Filters split plans by category. Create plan shows what the member pays on the first bill.',
      image: SHOT.plans,
      motion: flow('A click on Add Plan opens the form.', { image: SHOT.plans, click: btnAt(1293, 115) }, { image: SHOT.createPlan }),
    },
    {
      title: 'Staff',
      text: 'The table shows each person with their type, contact and shift today. Add staff sets the role, shift and what they can open in the app.',
      image: SHOT.staff,
      motion: flow('A click on Add Staff opens the form.', { image: SHOT.staff, click: btnAt(1291, 117) }, { image: SHOT.addStaff }),
    },
    {
      title: 'Tasks',
      text: 'Every follow-up, renewal, payment and repair is a task with an owner and a due date. Overdue tasks sit at the top, and each row has its next action.',
      image: fimg('v4-tasks.webp', 1440, 1292, 'Tasks grouped by overdue, due today, upcoming and done, each with an owner, due date and action'),
      motion: scroll,
    },
    {
      title: 'Equipment and repairs',
      text: 'Inventory and repairs share one screen. Each model shows how many units work, and overdue repairs show at the top. Log repair picks the machine and the units affected.',
      image: SHOT.equipment,
      motion: flow('A click on Log Repair opens the form.', { image: SHOT.equipment, click: btnAt(1107, 127) }, { image: SHOT.repair }),
    },
    {
      title: 'Workouts',
      text: 'Workout plans are cards with level, goal, schedule, trainer and members. The builder has a tab for each day, and each exercise lists its sets.',
      image: SHOT.workouts,
      motion: flow('A click on Add Workout Plan opens the builder.', { image: SHOT.workouts, click: btnAt(1229, 179) }, { image: SHOT.builder }),
    },
    {
      title: 'Email',
      text: 'Ten automatic emails are grouped by who gets them. Each shows when it is sent, and emails with high unsubscribes are marked red.',
      image: fimg('v4-email.webp', 1440, 1382, 'Email campaigns grouped by leads, members and plans, with open and click rates'),
      motion: scroll,
    },
    {
      title: 'Marketing website',
      text: 'The hero is my original. Below it, the features, setup steps, reviews and FAQs are new. Prices are in rupees with GST. Every button leads to a free trial or a demo.',
      image: fimg('v4-website.webp', 1440, 5440, 'Pulsefit homepage with the product, features, setup steps, reviews, pricing in rupees and FAQs'),
      motion: { kind: 'scroll' as const, pins: { nav: 0, navBottom: 0 } },
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Impact',
  outcomesIntro: 'There is no usage data. These comparisons come from the designs.',
  tasks: [
    {
      task: 'Read the conversion rate',
      before: 'Three numbers that disagree: 34%, 5% and a third chart.',
      after: 'One funnel. Every stage is a share of the same new leads.',
    },
    {
      task: 'Log a repair',
      before: 'Type the category, model and quantity.',
      after: 'Pick the machine and the units affected.',
    },
    {
      task: 'Add a member',
      before: 'Two steps. The price shows only on step two.',
      after: 'One page. The bill updates as you pick the plan.',
    },
    {
      task: 'Check members by plan',
      before: 'The chart shows 1,043 members against 234 active.',
      after: 'The plans add up to the active members.',
    },
  ],
  counts: [
    ['8 modules', 'share one sidebar, table and form pattern'],
    ['15 screens', 'and a website, in one style'],
    ['1 dataset', 'so numbers match on every screen'],
  ] as [string, string][],
  feedback: '[[A real quote from the founders or team, if you have one]]',

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',
  measure: [
    'Time from a missed follow-up to the call',
    'Share of leads with a complete profile',
    'Renewal rate on expiring plans',
  ],

  // ---------- Sources ----------
  sourcesTitle: 'Sources',
  sources: [
    'My first MVP design for Pulsefit, and the polished version built from it.',
    'Sample data on every screen. All names and numbers are made up.',
    '[[the brief, and any notes from the team]]',
    'No user research or usage data.',
  ],
}

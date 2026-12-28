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
  title: 'Helping gyms follow up with every lead and member',
  lede: 'Pulsefit is a CRM for gyms. I designed the MVP. It shows gym staff which leads and members need a follow-up today.',

  facts: [
    ['Role', 'I was the sole product designer.'],
    ['Scope', 'Leads, members, plans, staff, tasks, equipment, workouts, email and the website'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop'],
    ['Status', 'MVP design complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Pulsefit is software for gym owners and their staff. It helps them manage leads, members and daily work.',
  priorities: 'I was the first designer on the product. I designed the first version of every screen.',

  // ---------- The problem ----------
  oldTitle: 'Busy gym staff lost track of leads',
  oldIntro: 'Front desk staff handle calls, visits and messages all day. They wrote leads on paper, and some leads got lost.',
  problemsTitle: 'Three problems to solve',
  problems: [
    {
      title: 'Leads did not get a follow-up',
      text: 'Staff could not see which leads were waiting for a call. Some leads waited for weeks. [[confirm]]',
    },
    {
      title: 'Members left without warning',
      text: 'Staff noticed expiring plans, unpaid fees and low attendance too late. [[confirm]]',
    },
    {
      title: 'Staff used too many tools',
      text: 'Plans, staff, equipment and email were in separate tools. [[confirm the tools they used]]',
    },
  ],

  // ---------- Who it's for ----------
  usersTitle: 'Users and their needs',
  users: 'The users are gym owners and their staff. They work on a desktop or laptop at the gym.',
  roles: [
    { name: 'Gym owner', sees: 'The whole gym', need: 'Is the gym growing this month?' },
    { name: 'Manager', sees: 'Members, staff and equipment', need: 'What needs attention today?' },
    { name: 'Front desk and sales', sees: 'Leads and members', need: 'Who should I call next?' },
  ],
  statement: 'Show gym staff who needs a follow-up today. Let them act on it in one click.',
  statementSource: 'Based on the brief from Pulsefit',

  // ---------- Key decisions ----------
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Keep the layout and fix the weak parts',
      text: 'I kept the main layout from my first version. I fixed the numbers and the spacing. I also made slow user flows shorter.',
      trade: 'Some screens look similar to my first version.',
    },
    {
      title: 'Put the next action on every row',
      text: 'Each row has a button for the next step, such as Call, Renew or Follow up. Users can also select many rows and act on them together.',
      trade: 'The buttons take up space. So less important details moved to the details page.',
    },
    {
      title: 'Keep every form on one page',
      text: 'In my first version, forms had many steps. Now each form is on one page. A panel on the left lets users move between sections. The save button is always visible.',
      trade: 'The pages are longer. So the left panel shows which sections are complete.',
    },
  ],

  // ---------- Iterations ----------
  rejectedTitle: 'What I improved from my first version',
  rejectedIntro: 'I reviewed every screen in my first design. Then I fixed three main problems.',
  rejected: [
    {
      title: 'The charts showed different numbers',
      why: 'One chart showed a conversion rate of 34%. Another showed 5%. The charts also used different months. The final design has one chart for one month.',
      image: fimg('earlier-lead-charts.webp', 1171, 1000, 'First lead dashboard: KPI cards, a line chart, a source chart and a funnel'),
    },
    {
      title: 'The plan chart did not match the member count',
      why: 'The chart showed 1,043 members, but only 234 were active. In the final design, the members in all plans add up to 234.',
      image: fimg('earlier-members-charts.webp', 1170, 1000, 'First members overview: KPI cards, a trend line and a members by plans chart'),
    },
    {
      title: 'The repair form needed too much typing',
      why: 'Staff had to type the category, model and quantity for every repair. In the final design, they choose the machine from a list.',
      image: fimg('earlier-repair-form.webp', 1440, 1278, 'First repair form with category, model name and quantity fields'),
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Leads dashboard',
      problem: 'Leads did not get a follow-up.',
      text: 'Urgent leads come first. Staff can see old leads, missed follow-ups and leads with missing details. Charts for sales and team performance are below.',
      image: fimg('v4-leads-dashboard.webp', 1440, 2344, 'Leads dashboard with task columns, KPIs, funnel, sources, weekly flow and team performance'),
      motion: scroll,
    },
    {
      title: 'Leads table and create lead',
      text: 'Tabs separate open, converted and lost leads. Staff can change the status and owner in the table. The form to create a lead is one page with three sections.',
      image: SHOT.leads,
      motion: flow('A click on New Lead opens the form.', { image: SHOT.leads, click: btnAt(1288, 120, 108, 42) }, { image: SHOT.newLead }),
    },
    {
      title: 'Members dashboard',
      problem: 'Members left without warning.',
      text: 'Urgent tasks come first. These include expiring plans and low attendance. Charts for check-ins, member growth and plans are below.',
      image: fimg('v4-members-dashboard.webp', 1440, 2449, 'Members dashboard with task lists, check-ins by hour, KPIs and charts'),
      motion: scroll,
    },
    {
      title: 'Add member',
      text: 'Member details, plan and payment are on one page. The bill updates when staff change the plan, discount or joining fee.',
      image: fimg('v4-add-member.webp', 1440, 1932, 'Add member on one page with plan cards and a live bill summary'),
      motion: scrollForm,
    },
    {
      title: 'Plans',
      problem: 'Staff used too many tools.',
      text: 'Each card shows the price, tax and number of members. Users can filter plans by category. The form to create a plan shows the first bill for the member.',
      image: SHOT.plans,
      motion: flow('A click on Add Plan opens the form.', { image: SHOT.plans, click: btnAt(1293, 115) }, { image: SHOT.createPlan }),
    },
    {
      title: 'Staff',
      text: 'The table shows the role, contact and shift of each person. When users add staff, they also set what each person can access in the app.',
      image: SHOT.staff,
      motion: flow('A click on Add Staff opens the form.', { image: SHOT.staff, click: btnAt(1291, 117) }, { image: SHOT.addStaff }),
    },
    {
      title: 'Tasks',
      text: 'Follow-ups, renewals, payments and repairs are all tasks. Each task has an owner and a due date. Overdue tasks come first.',
      image: fimg('v4-tasks.webp', 1440, 1292, 'Tasks grouped by overdue, due today, upcoming and done, each with an owner, due date and action'),
      motion: scroll,
    },
    {
      title: 'Equipment and repairs',
      text: 'Equipment and repairs are on one screen. Users can see how many machines are working. Overdue repairs come first.',
      image: SHOT.equipment,
      motion: flow('A click on Log Repair opens the form.', { image: SHOT.equipment, click: btnAt(1107, 127) }, { image: SHOT.repair }),
    },
    {
      title: 'Workouts',
      text: 'Each card shows the level, goal, schedule and trainer of a workout plan. In the workout builder, each day has its own tab.',
      image: SHOT.workouts,
      motion: flow('A click on Add Workout Plan opens the builder.', { image: SHOT.workouts, click: btnAt(1229, 179) }, { image: SHOT.builder }),
    },
    {
      title: 'Email',
      text: 'The app has ten automatic emails. They are grouped by who receives them. Emails with many unsubscribes are marked in red.',
      image: fimg('v4-email.webp', 1440, 1382, 'Email campaigns grouped by leads, members and plans, with open and click rates'),
      motion: scroll,
    },
    {
      title: 'Marketing website',
      text: 'The website shows the features, setup steps, pricing and FAQs. I kept the hero section from my first design.',
      image: fimg('v4-website.webp', 1440, 5440, 'Pulsefit homepage with the product, features, setup steps, reviews, pricing in rupees and FAQs'),
      motion: { kind: 'scroll' as const, pins: { nav: 0, navBottom: 0 } },
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Outcomes',
  outcomesIntro: 'I compared the same tasks in my first design and the final design.',
  tasks: [
    {
      task: 'Read the conversion rate',
      before: 'The charts show different numbers.',
      after: 'One chart shows one clear number.',
    },
    {
      task: 'Log a repair',
      before: 'Type the category, model and quantity.',
      after: 'Choose the machine from a list.',
    },
    {
      task: 'Add a member',
      before: 'The price shows only on the second step.',
      after: 'The price updates on the same page.',
    },
    {
      task: 'Check the members in each plan',
      before: 'The chart does not match the member count.',
      after: 'The chart matches the member count.',
    },
  ],
  counts: [
    ['8 modules', 'with the same sidebar, tables and forms'],
    ['15 screens', 'and a website in one visual style'],
    ['1 set of data', 'so numbers match on every screen'],
  ] as [string, string][],
  feedback: '[[A real quote from the founders or team, if you have one]]',

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',
  measure: [
    'Time between a missed follow-up and the call',
    'Percentage of leads with a complete profile',
    'Renewal rate on expiring plans',
  ],

  // ---------- Sources ----------
  sourcesTitle: 'Sources',
  sources: [
    'My first MVP design for Pulsefit and the final version.',
    'Sample data on every screen. All names and numbers are made up.',
    '[[the brief, and any notes from the team]]',
    'No user research or usage data.',
  ],
}

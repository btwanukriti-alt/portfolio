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
  title: 'Designing a gym CRM from first enquiry to renewal',
  lede: 'Pulsefit gives gym teams one system for leads, members and daily operations. As the first designer on the product, I shaped the MVP around one question: who needs attention today?',

  facts: [
    ['Role', 'Sole product designer, responsible for brand, design system, UX and UI.'],
    ['Scope', 'Eight product modules and the marketing website'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop'],
    ['Status', 'MVP design complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Pulsefit is a management platform for gym owners and their teams, covering sales, memberships and daily operations.',
  priorities: 'I joined as the first designer, with no existing product or design system to build on.',

  // ---------- The problem ----------
  oldTitle: 'Follow-ups depended on memory',
  oldIntro: 'Front desk teams handle calls, walk-ins and messages all day. Leads were written on paper, so a missed follow-up was invisible until the lead was lost.',
  problemsTitle: 'Where gyms lose leads and members',
  problems: [
    {
      title: 'Leads aged without a follow-up',
      text: 'Teams had no view of which leads were waiting or for how long. [[confirm]]',
    },
    {
      title: 'Churn signals arrived late',
      text: 'Expiring plans, unpaid fees and falling attendance were noticed too late to act on. [[confirm]]',
    },
    {
      title: 'Operations were fragmented',
      text: 'Plans, staff, equipment and email each lived in a separate tool. [[confirm the tools they used]]',
    },
  ],

  // ---------- Who it's for ----------
  usersTitle: 'Users and their needs',
  users: 'Three roles share the product, each with a different view of the gym.',
  roles: [
    { name: 'Gym owner', sees: 'The whole gym', need: 'Is the gym growing this month?' },
    { name: 'Manager', sees: 'Members, staff and equipment', need: 'What needs attention today?' },
    { name: 'Front desk and sales', sees: 'Leads and members', need: 'Who should I call next?' },
  ],
  statement: 'Show gym teams who needs attention today, and let them act without leaving the page.',
  statementSource: 'Based on the brief from Pulsefit',

  // ---------- Key decisions ----------
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Refine the structure instead of replacing it',
      text: 'A full redesign would have discarded decisions that already worked. I kept the structure of my first version and focused on inconsistent data, spacing and slow flows.',
      trade: 'Some screens stay close to the first version, by design.',
    },
    {
      title: 'Design dashboards for action, not reporting',
      text: 'Dashboards usually report a problem and leave the user to find the fix. Here every row ends in its next step, such as Call, Renew or Follow up, and bulk actions handle the rest.',
      trade: 'Inline actions take up space, so secondary details moved to the details page.',
    },
    {
      title: 'Replace step-by-step forms with one page',
      text: 'My first version split forms into steps, which hid the price until the second step. Each form is now one page, with a section panel on the left and a save button that stays in view.',
      trade: 'Pages are longer, so the panel also tracks which sections are complete.',
    },
  ],

  // ---------- Iterations ----------
  rejectedTitle: 'What I changed after reviewing my first version',
  rejectedIntro: 'I audited every screen. Three issues affected trust and speed the most.',
  rejected: [
    {
      title: 'Two charts told two different stories',
      why: 'One chart reported a 34% conversion rate, another 5%, and they covered different months. The final dashboard uses one funnel, one period and one number.',
      image: fimg('earlier-lead-charts.webp', 1171, 1000, 'First lead dashboard: KPI cards, a line chart, a source chart and a funnel'),
    },
    {
      title: 'Plan totals did not reconcile',
      why: 'The chart added up to 1,043 members against 234 active ones. Plan totals now reconcile with the member count.',
      image: fimg('earlier-members-charts.webp', 1170, 1000, 'First members overview: KPI cards, a trend line and a members by plans chart'),
    },
    {
      title: 'Logging a repair relied on typing',
      why: 'Every repair meant typing the category, model and quantity. Staff now select the machine from inventory, which is faster and keeps records clean.',
      image: fimg('earlier-repair-form.webp', 1440, 1278, 'First repair form with category, model name and quantity fields'),
    },
  ],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Leads dashboard',
      problem: 'Leads aged without a follow-up.',
      text: 'Ageing leads, missed follow-ups and incomplete profiles lead the page. Funnel, sources and team performance follow, so the day starts with action and ends with analysis.',
      image: fimg('v4-leads-dashboard.webp', 1440, 2344, 'Leads dashboard with task columns, KPIs, funnel, sources, weekly flow and team performance'),
      motion: scroll,
    },
    {
      title: 'Leads table and create lead',
      text: 'Status tabs separate open, converted and lost leads, and owner and status are editable in place. Creating a lead takes one page with three sections.',
      image: SHOT.leads,
      motion: flow('A click on New Lead opens the form.', { image: SHOT.leads, click: btnAt(1288, 120, 108, 42) }, { image: SHOT.newLead }),
    },
    {
      title: 'Members dashboard',
      problem: 'Churn signals arrived late.',
      text: 'Expiring plans and low attendance come first, while there is still time to act. Check-ins, growth and plan mix give the context below.',
      image: fimg('v4-members-dashboard.webp', 1440, 2449, 'Members dashboard with task lists, check-ins by hour, KPIs and charts'),
      motion: scroll,
    },
    {
      title: 'Add member',
      text: 'Details, plan and payment share one page. A live bill recalculates with every change to plan, discount or joining fee, so staff can answer price questions on the spot.',
      image: fimg('v4-add-member.webp', 1440, 1932, 'Add member on one page with plan cards and a live bill summary'),
      motion: scrollForm,
    },
    {
      title: 'Plans',
      problem: 'Operations were fragmented.',
      text: 'Plan cards show price, GST and active members side by side. The create form previews the first bill, so pricing errors surface before a plan goes live.',
      image: SHOT.plans,
      motion: flow('A click on Add Plan opens the form.', { image: SHOT.plans, click: btnAt(1293, 115) }, { image: SHOT.createPlan }),
    },
    {
      title: 'Staff',
      text: 'Role, contact and shift sit in one table. App access is set while adding a person, so permissions are right from day one.',
      image: SHOT.staff,
      motion: flow('A click on Add Staff opens the form.', { image: SHOT.staff, click: btnAt(1291, 117) }, { image: SHOT.addStaff }),
    },
    {
      title: 'Tasks',
      text: 'Follow-ups, renewals, payments and repairs become one task type with an owner and a due date. Overdue work rises to the top, whichever module it came from.',
      image: fimg('v4-tasks.webp', 1440, 1292, 'Tasks grouped by overdue, due today, upcoming and done, each with an owner, due date and action'),
      motion: scroll,
    },
    {
      title: 'Equipment and repairs',
      text: 'Inventory and repairs share a screen because one explains the other. Working and broken units are visible at a glance, with overdue repairs first.',
      image: SHOT.equipment,
      motion: flow('A click on Log Repair opens the form.', { image: SHOT.equipment, click: btnAt(1107, 127) }, { image: SHOT.repair }),
    },
    {
      title: 'Workouts',
      text: 'Plan cards carry level, goal, schedule and trainer. The builder gives each day its own tab, so a full programme stays manageable.',
      image: SHOT.workouts,
      motion: flow('A click on Add Workout Plan opens the builder.', { image: SHOT.workouts, click: btnAt(1229, 179) }, { image: SHOT.builder }),
    },
    {
      title: 'Email',
      text: 'Ten automated emails are grouped by audience. Campaigns with high unsubscribe rates are flagged, so problems show up alongside performance.',
      image: fimg('v4-email.webp', 1440, 1382, 'Email campaigns grouped by leads, members and plans, with open and click rates'),
      motion: scroll,
    },
    {
      title: 'Marketing website',
      text: "The site extends the product's visual language across features, onboarding, pricing and FAQs.",
      image: fimg('v4-website.webp', 1440, 5440, 'Pulsefit homepage with the product, features, setup steps, reviews, pricing in rupees and FAQs'),
      motion: { kind: 'scroll' as const, pins: { nav: 0, navBottom: 0 } },
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Outcomes',
  outcomesIntro: 'I compared the same tasks across my first version and the final design.',
  tasks: [
    {
      task: 'Read the conversion rate',
      before: 'Charts report different numbers.',
      after: 'One funnel reports one number.',
    },
    {
      task: 'Log a repair',
      before: 'Type category, model and quantity.',
      after: 'Select the machine from inventory.',
    },
    {
      task: 'Add a member',
      before: 'The price appears on the second step.',
      after: 'The bill updates live on the same page.',
    },
    {
      task: 'Check the members in each plan',
      before: 'Plan totals exceed the member count.',
      after: 'Plan totals reconcile with the member count.',
    },
  ],
  counts: [
    ['8 modules', 'on one set of navigation, tables and forms'],
    ['15 screens', 'and a website in one design system'],
    ['1 set of data', 'reconciled across every screen'],
  ] as [string, string][],
  feedback: '[[A real quote from the founders or team, if you have one]]',

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',
  measure: [
    'Time from a missed follow-up to first contact',
    'Share of leads with a complete profile',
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

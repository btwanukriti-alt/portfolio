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
const scroll = { kind: 'scroll' as const }
const flow = (label: string, ...steps: { image: StoryImage; click?: Click }[]) => ({ kind: 'flow' as const, label, steps })

const SHOT = {
  repairs: fimg('repairs-list.webp', 1440, 916, 'Maintenance and repairs list with ongoing jobs'),
  repairForm: fimg('repair-form.webp', 1440, 1278, 'Log work form: pick a machine, describe the issue, schedule the repair'),
  workouts: fimg('workout-list.webp', 1440, 806, 'Workout plans as cards with level, goal and active users'),
  builder: fimg('workout-builder.webp', 1440, 1079, 'Workout builder: day tabs, exercises and sets'),
}

export const PULSEFIT = {
  chip: 'Internship · Pulsefit · [[dates]]',
  title: 'A gym CRM that opens on who needs action today',
  lede: 'I designed the MVP of Pulsefit, a CRM for gyms. It keeps every lead in view until it becomes a member, and every member in view until they renew.',

  facts: [
    ['Role', 'Sole product designer'],
    ['Scope', 'Leads, members, plans, staff, equipment, workouts and email'],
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
      title: 'Tasks before charts',
      text: 'Each dashboard opens on what needs action: stale leads, missed follow-ups, expiring plans and frozen members. Charts sit below.',
      trade: 'Owners scroll further to see the trends.',
    },
    {
      title: 'Every alert row ends in its fix',
      text: 'Each row carries its own button: Follow-up, Renew or Unfreeze. The team acts without opening another page.',
      trade: 'Rows get busier, so each one has a single main button.',
    },
    {
      title: 'One pattern for every module',
      text: 'Lists share one table. Forms are short steppers with the steps on the left. Leads, members, staff and repairs all work the same way.',
      trade: 'Workouts needed their own layout, with a tab for each day.',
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

  // ---------- Before / after ----------
  compareTitle: 'First version and final',
  compare: {
    before: fimg('before-lead.webp', 1440, 1000, 'First version of the lead dashboard'),
    after: fimg('after-lead.webp', 1440, 1000, 'Final lead dashboard'),
    beforeLabel: 'First version',
    afterLabel: 'Final',
    aria: 'Compare the first lead dashboard with the final one',
  },

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Lead dashboard',
      problem: 'Leads went cold.',
      text: 'Three columns open the day: stale leads, missed follow-ups and leads with missing details. Below is one funnel and leads by source and goal.',
      image: fimg('lead-dashboard.webp', 1441, 2473, 'Lead dashboard with alert columns, KPIs, a funnel, sources, goals and agents'),
      motion: scroll,
    },
    {
      title: 'Lead table',
      text: 'Status and owner change from the row. Filters and export sit on top.',
      image: fimg('lead-table.webp', 1440, 905, 'Lead table with status, owner and created date'),
      motion: scroll,
    },
    {
      title: 'Create lead',
      text: 'A short stepper. Contact details first, then status and owner, then the follow-up.',
      image: fimg('lead-form.webp', 1440, 1011, 'Create lead form, step one: contact details'),
      motion: scroll,
    },
    {
      title: 'Members dashboard',
      problem: 'Members left quietly.',
      text: 'It opens on expiring plans, incomplete profiles, attendance drops and frozen members. Each row has its button.',
      image: fimg('members-dashboard.webp', 1440, 2457, 'Members dashboard with task lists, attendance and members by plan'),
      motion: scroll,
    },
    {
      title: 'Add member',
      text: 'Step one holds personal details, source and goal, and the assigned staff.',
      image: fimg('add-member-1.webp', 1440, 1143, 'Add member, step one: personal details, source and goal, assigned staff'),
      motion: scroll,
    },
    {
      title: 'Plan and billing',
      text: 'Step two picks the plan. The summary shows the fee, discount, GST and total before saving.',
      image: fimg('add-member-2.webp', 1440, 1103, 'Add member, step two: plan, billing options and a price summary'),
      motion: scroll,
    },
    {
      title: 'Plans',
      problem: 'Each task lived in a different place.',
      text: 'Each plan card shows duration, price, tax, extra days and pause days. Tags group them by type.',
      image: fimg('plans.webp', 1440, 1300, 'Plans as cards grouped by membership, training, classes and more'),
      motion: scroll,
    },
    {
      title: 'Equipment repairs',
      text: 'Ongoing and completed jobs sit in tabs. Add Repair opens a short form: pick the machine, describe the issue and choose who does it.',
      image: SHOT.repairs,
      motion: flow('A click on Add Repair opens the form.', { image: SHOT.repairs, click: { at: [1285, 171], hl: [1225, 155, 120, 33] } }, { image: SHOT.repairForm }),
    },
    {
      title: 'Workout plans',
      text: 'Each plan is a card with its level, goal and active users. The builder has a tab for each day, with exercises and sets.',
      image: SHOT.workouts,
      motion: flow('A click on Add Workout Plan opens the builder.', { image: SHOT.workouts, click: { at: [1244, 160], hl: [1168, 144, 153, 33] } }, { image: SHOT.builder }),
    },
    {
      title: 'Email campaigns',
      text: 'Campaigns are grouped by stage: leads, customers and subscriptions. Each row shows sent, opened, clicked and unsubscribed.',
      image: fimg('email.webp', 1440, 1659, 'Email campaigns grouped by leads, customers and subscriptions'),
      motion: scroll,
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
      after: 'Pick the machine. Describe the issue.',
    },
    {
      task: 'Check members by plan',
      before: 'The chart shows 1,043 members against 234 active.',
      after: 'The plans add up to the active members.',
    },
  ],
  counts: [
    ['7 modules', 'with one table and form pattern'],
    ['25 screens', 'reviewed and polished'],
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
    'My first MVP design for Pulsefit.',
    'Sample data on every screen. All names and numbers are made up.',
    '[[the brief, and any notes from the team]]',
    'No user research or usage data.',
  ],
}

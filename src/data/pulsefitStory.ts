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
  leads: fimg('v3-all-leads.webp', 1440, 1019, 'All leads table with the selected lead open in a side panel'),
  newLead: fimg('v3-new-lead.webp', 1440, 1548, 'New lead on one page: contact, interest, owner and follow-up, with a live preview'),
  plans: fimg('v3-plans.webp', 1440, 1058, 'Plans as cards grouped by memberships, personal training and classes'),
  createPlan: fimg('v3-create-plan.webp', 1440, 1485, 'Create plan on one page, with a live plan card and what the member pays'),
  staff: fimg('v3-staff.webp', 1440, 977, 'Staff table with role, shift, assigned work, attendance and who is on shift'),
  addStaff: fimg('v3-add-staff.webp', 1440, 1527, 'Add staff: details, role and shift, and access by area'),
  equipment: fimg('v3-equipment.webp', 1440, 1060, 'Equipment inventory with zone, service dates and status'),
  repair: fimg('v3-log-repair.webp', 1440, 1410, 'Log repair: find the machine, pick the problem and severity, assign the fix'),
  workouts: fimg('v3-workouts.webp', 1440, 955, 'Workout templates as cards, with recently assigned members'),
  builder: fimg('v3-workout-builder.webp', 1440, 1315, 'Workout builder: training days, exercises per day and an exercise library'),
}

// Click targets for the main button in each page header (same spot on every list screen).
const btnAt = (x: number, w: number): Click => ({ at: [x + w / 2, 58], hl: [x, 38, w, 40] })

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
      title: 'Tasks next to the numbers',
      text: 'Each dashboard puts the people who need action beside the totals. On leads, three old lists became one card with tabs, and every row ends in Call or Follow up.',
      trade: 'Charts move lower on the page.',
    },
    {
      title: 'One page for every form',
      text: 'Forms were steppers. Now each form is one page with numbered sections, a live summary on the right and a sticky footer to save.',
      trade: 'Pages get longer, so the summary stays in view while you scroll.',
    },
    {
      title: 'One system for every module',
      text: 'Every screen uses the same sidebar, header, table, card, chips and colours. Lists open details in a side panel instead of a new page.',
      trade: 'Workouts keep their own builder layout, with an exercise library beside the plan.',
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
    after: fimg('after-lead-v3.webp', 1440, 1000, 'Final lead dashboard'),
    beforeLabel: 'First version',
    afterLabel: 'Final',
    aria: 'Compare the first lead dashboard with the final one',
  },

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Leads overview',
      problem: 'Leads went cold.',
      text: 'The day opens on 15 leads that need action, split into stale, missed follow-ups and missing details. Below sit one funnel, leads by source and team performance.',
      image: fimg('v3-leads-overview.webp', 1440, 1690, 'Leads overview with KPIs, a needs-action card, open leads, funnel, sources and team'),
      motion: scroll,
    },
    {
      title: 'All leads and new lead',
      text: 'Clicking a lead opens it in a side panel with actions, details and activity. New lead is one page with a live preview of the lead.',
      image: SHOT.leads,
      motion: flow('A click on New lead opens the form.', { image: SHOT.leads, click: btnAt(1294, 114) }, { image: SHOT.newLead }),
    },
    {
      title: 'Members overview',
      problem: 'Members left quietly.',
      text: 'Totals for active, joined and left sit on top. Member status shows who is expiring, overdue or frozen, and the needs-attention list has Renew or Send reminder on each row.',
      image: fimg('v3-members-overview.webp', 1440, 1318, 'Members overview with trend, status, members by plan and a needs-attention list'),
      motion: scroll,
    },
    {
      title: 'Add member',
      text: 'Details, plan and payment sit on one page. The bill on the right updates as you pick the plan, discount and joining fee.',
      image: fimg('v3-add-member.webp', 1440, 1534, 'Add member on one page with a live bill summary'),
      motion: scroll,
    },
    {
      title: 'Plans',
      problem: 'Each task lived in a different place.',
      text: 'Plans are cards grouped by type, each with its price, what it includes and how many members use it. Create plan shows the card members will see while you type.',
      image: SHOT.plans,
      motion: flow('A click on Create plan opens the form.', { image: SHOT.plans, click: btnAt(1278, 130) }, { image: SHOT.createPlan }),
    },
    {
      title: 'Staff',
      text: 'One table shows role, shift, assigned work, attendance and who is on shift now. Add staff sets the role, shift and access by area.',
      image: SHOT.staff,
      motion: flow('A click on Add staff opens the form.', { image: SHOT.staff, click: btnAt(1294, 114) }, { image: SHOT.addStaff }),
    },
    {
      title: 'Equipment and repairs',
      text: 'The inventory shows each machine with its zone, service dates and status. Log repair finds the machine by name and asks for the problem and how serious it is.',
      image: SHOT.equipment,
      motion: flow('A click on Log repair opens the form.', { image: SHOT.equipment, click: btnAt(1308, 100) }, { image: SHOT.repair }),
    },
    {
      title: 'Workouts',
      text: 'Templates are cards with goal, level, training days and members. The builder has a tab for each day and an exercise library beside it.',
      image: SHOT.workouts,
      motion: flow('A click on New workout plan opens the builder.', { image: SHOT.workouts, click: btnAt(1235, 173) }, { image: SHOT.builder }),
    },
    {
      title: 'Email',
      text: 'Campaigns sit in one table with audience, status and open rate. The selected campaign shows its preview, and automatic reminders sit below.',
      image: fimg('v3-email.webp', 1440, 1043, 'Email campaigns with a selected campaign preview and automatic reminders'),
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
      after: 'Search the machine. Pick the problem and how serious it is.',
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
    ['7 modules', 'share one sidebar, table and form pattern'],
    ['14 screens', 'redesigned in one style'],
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
    'My first MVP design for Pulsefit, and the redesign built from it.',
    'Sample data on every screen. All names and numbers are made up.',
    '[[the brief, and any notes from the team]]',
    'No user research or usage data.',
  ],
}

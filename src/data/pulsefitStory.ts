// Copy for the long-form Pulsefit case study (src/components/pulsefit/PulsefitStory.tsx).
// Same shape as collegeErpStory.ts. Every number on the
// screens is made-up sample data (Sep 2024). Comparisons come from the designs, not from users.

import type { Decision, MoreScreen } from '@/components/story/StoryParts'
import type { StoryImage } from './collegeErpStory'

const F = '/case-studies/gym-crm/final'
const fimg = (file: string, width: number, height: number, alt: string): StoryImage => ({ src: `${F}/${file}`, width, height, alt })

// How a piece is shown: a tall screen scrolls in a window; an interaction plays with a cursor.
// Click targets are in the screen's own 1440-wide pixels, with the screen at its top.
type Rect = [number, number, number, number]
type Click = { at: [number, number]; hl: Rect }
const scroll = { kind: 'scroll' as const, pins: { nav: 258, navBottom: 0 } }
const flow = (label: string, ...steps: { image: StoryImage; click?: Click; note?: string; point?: Rect }[]) => ({ kind: 'flow' as const, label, steps })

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
  chip: 'Product design · Pulsefit · 2024–2025',
  title: 'Designing a gym CRM from first enquiry to renewal',
  lede: 'Pulsefit is software for gyms. Owners, managers and front desk staff use it to track leads, members, plans and payments. I was the first designer on it, from 2024 to 2025. It starts with one question: who needs a call today?',

  facts: [
    ['Scope', 'Eight modules: leads, members, plans, staff, communication, equipment, workouts and the dashboard, plus the marketing website.'],
    ['Platform', 'Desktop and laptop.'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'Pulsefit covers sales, memberships and daily operations in one place.',
  priorities: '',

  // ---------- The problem ----------
  oldTitle: 'Gym data should say what to do next',
  oldIntro: 'Front desk teams handle calls, walk-ins and messages all day. Pulsefit puts leads, renewals and repairs in one place, with the action beside each alert.',
  problemsTitle: 'What the MVP had to solve',
  problems: [
    {
      title: 'Make waiting leads visible',
      text: 'A lead with no activity surfaces by itself, with the days it has waited.',
    },
    {
      title: 'Warn before a member leaves',
      text: 'Expiring plans, unpaid fees and falling attendance appear while there is still time.',
    },
    {
      title: 'Keep daily work in one system',
      text: 'Plans, staff, equipment and email run on the same members and schedules.',
    },
  ],

  // ---------- Who it's for ----------
  usersTitle: 'Users and their needs',
  users: 'Three roles use it. Each one needs a different answer.',
  roles: [
    { name: 'Gym owner', sees: 'The whole gym', need: 'Is the gym growing this month?' },
    { name: 'Manager', sees: 'Members, staff and equipment', need: 'What needs attention today?' },
    { name: 'Front desk and sales', sees: 'Leads and members', need: 'Who should I call next?' },
  ],
  statement: 'The goal was one thing: show who needs attention today, and let them act on the same page.',

  // ---------- Key decisions ----------
  decisionsTitle: 'One call I made',
  decisionsIntro: '',
  decisions: [
    {
      title: 'One page instead of steps',
      text: 'The forms used to run in steps, which hid the price until the second step. Each form is now one page, with a section panel on the left and the save button in view.',
      trade: 'The cost: longer pages mean the panel has to track which sections are complete.',
      shots: [{ image: fimg('v4-add-member.webp', 1440, 1932, 'Plan and payment on the Add member page, with a live bill summary'), rect: [560, 1112, 862, 510] }],
      caption: 'The bill recalculates as the plan, discount and joining fee change. Sample data.',
    },
  ] satisfies Decision[],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'How it works',
  finalIntro: 'Eight modules share one navigation and one set of tables and forms.',
  pieces: [
    {
      title: 'Leads dashboard',
      text: 'Ageing leads, missed follow-ups and incomplete profiles lead the page. Funnel, sources and team performance follow.',
      image: fimg('v4-leads-dashboard.webp', 1440, 2344, 'Leads dashboard with task columns, KPIs, funnel, sources, weekly flow and team performance'),
      motion: scroll,
    },
    {
      title: 'Leads table and create lead',
      text: 'Status tabs separate open, converted and lost leads. Owner and status change in place, and a new lead takes one page.',
      image: SHOT.leads,
      motion: flow(
        'Working through the leads table, then adding a new lead.',
        { image: SHOT.leads, note: 'Select a lead to change status, reassign or message', point: [291, 256, 1117, 48], click: btnAt(1288, 120, 108, 42) },
        { image: SHOT.newLead, note: 'The panel shows which sections are complete', point: [290, 101, 262, 368] },
      ),
    },
    {
      title: 'Members and tasks',
      text: 'Expiring plans, falling attendance and frozen memberships sit on the members dashboard. Follow-ups, payments and repairs share one task list, each with an owner and due date.',
      image: fimg('v4-members-dashboard.webp', 1440, 2449, 'Members dashboard with task lists, check-ins by hour, KPIs and charts'),
      motion: scroll,
    },
    {
      title: 'Equipment and repairs',
      text: 'Inventory and repairs share a screen, because one explains the other. Overdue repairs come first.',
      image: SHOT.equipment,
      motion: flow(
        'Spotting an overdue repair, then logging a new one.',
        { image: SHOT.equipment, note: 'Overdue repairs come first', point: [290, 336, 1118, 55], click: btnAt(1107, 127) },
        { image: SHOT.repair, note: 'Pick the machine from inventory', point: [570, 143, 838, 300] },
      ),
    },
  ],

  // Supporting screens, one line each.
  moreTitle: 'Supporting screens',
  more: [
    { title: 'Plans', text: 'Price, GST and active members sit together on each plan.', image: SHOT.plans },
    { title: 'Staff', text: 'Role, contact and shift share one table, and access is set while adding a person.', image: SHOT.staff },
    { title: 'Workouts', text: 'Cards carry level, goal and trainer, and the builder gives each day its own tab.', image: SHOT.workouts },
    { title: 'Email', text: 'Automated emails are grouped by audience, with high unsubscribe rates flagged.', image: fimg('v4-email.webp', 1440, 1382, 'Email campaigns grouped by leads, members and plans, with open and click rates') },
    { title: 'Website', text: 'The marketing website uses the same brand and design system as the product.', image: fimg('v4-website-portfolio.webp', 1440, 4665, 'Pulsefit marketing website') },
  ] satisfies MoreScreen[],

  counts: [
    ['8 modules', 'on one set of navigation, tables and forms'],
    ['1 set of data', 'used on every screen'],
  ] as [string, string][],
}

// Copy for the long-form Pulsefit case study (src/components/pulsefit/PulsefitStory.tsx).
// Same shape as collegeErpStory.ts. Every number on the
// screens is made-up sample data (Sep 2024). Comparisons come from the designs, not from users.

import type { MoreScreen, Need, Rect as CropRect } from '@/components/story/StoryParts'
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

// A part of a screen shown large. rect is in the screen's own pixels.
const crop = (image: StoryImage, rect: CropRect) => ({ kind: 'crop' as const, image, rect })

export const PULSEFIT = {
  chip: 'Product design · Pulsefit · 2024–2025',
  title: 'Gym management made easy',
  lede: 'Pulsefit is software for running a gym. Leads, members, payments, staff and equipment are all in one place. I was the first designer on it.',

  aboutTitle: 'About Pulsefit',
  about: 'Gym owners and managers use Pulsefit. It follows a person from first enquiry to membership to renewal, and covers the work around them: staff, plans, tasks, equipment, workouts and email.',
  madeTitle: 'What I designed',
  made: [
    ['Product', '24 flows across leads, members, tasks, staff and email'],
    ['Brand', 'Logo and design system, from zero'],
    ['Website', 'The marketing website'],
    ['Platform', 'Web app for desktop and laptop'],
  ] as [string, string][],

  problemTitle: 'The problem: a gym has a lot to keep track of',
  problemIntro: 'Leads, memberships, payments and machines all need attention at different times. Pulsefit shows what needs attention first, with a button to act on it.',
  needs: [
    { title: 'Leads', text: 'Some have had no activity, and some follow-ups were missed.', answer: 'Each one shows the days it has waited, beside a Follow-up button.' },
    { title: 'Members', text: 'Plans expire, attendance drops and memberships are frozen.', answer: 'Each has its own list, with Renew, Follow up or Unfreeze on every row.' },
    { title: 'Payments', text: 'A bill combines the plan, discount, joining fee and GST.', answer: 'The total updates as the form is filled in.' },
    { title: 'Equipment', text: 'Machines need repairs, and some repairs run late.', answer: 'Overdue repairs are shown above the inventory.' },
  ] satisfies Need[],

  features: [
    {
      id: 'leads',
      name: 'Leads',
      title: 'See who to call first',
      text: 'The dashboard opens with leads that have gone quiet, missed follow-ups and incomplete profiles. The funnel, lead sources and team performance come after.',
      image: fimg('v4-leads-dashboard.webp', 1440, 2344, 'Leads dashboard with task columns, KPIs, funnel, sources, weekly flow and team performance'),
      motion: scroll,
      detail: {
        title: 'Add a lead on one page',
        text: 'Every section is on the same page. The panel on the left shows which ones are complete.',
        image: SHOT.leads,
        motion: flow(
          'Working through the leads table, then adding a new lead.',
          { image: SHOT.leads, note: 'Select a lead to change status, reassign or message', point: [291, 256, 1117, 48], click: btnAt(1288, 120, 108, 42) },
          { image: SHOT.newLead, note: 'The panel shows which sections are complete', point: [290, 101, 262, 368] },
        ),
      },
    },
    {
      id: 'members',
      name: 'Members',
      title: 'Renewals and attendance in one view',
      text: 'Expiring plans, falling attendance, frozen memberships and incomplete profiles come first. Check-ins by hour, growth and plans follow.',
      image: fimg('v4-members-dashboard.webp', 1440, 2449, 'Members dashboard with task lists, check-ins by hour, KPIs and charts'),
      motion: scroll,
      detail: {
        title: 'The bill is clear before saving',
        text: 'Plan, discount, joining fee and GST add up beside the form, so the total is in view while adding a member.',
        image: null,
        motion: crop(fimg('v4-add-member.webp', 1440, 1932, 'Plan and payment on the Add member page, with a live bill summary'), [560, 1112, 862, 510]),
      },
    },
    {
      id: 'tasks',
      name: 'Tasks',
      title: 'One to-do list for the whole gym',
      text: 'Calls, payments, renewals and repairs share one list, sorted by what is overdue, due today and coming up. Each task has an owner, a due date and a priority.',
      image: null,
      motion: crop(fimg('v4-tasks.webp', 1440, 1292, 'Tasks grouped into overdue, due today, upcoming and done, each with an owner and due date'), [0, 0, 1440, 1292]),
      detail: null,
    },
    {
      id: 'equipment',
      name: 'Equipment',
      title: 'Know which machines need repair',
      text: 'Overdue repairs sit above the inventory, and a new repair starts from the same page. The form lists the machines already in the inventory.',
      image: SHOT.equipment,
      motion: flow(
        'Spotting an overdue repair, then logging a new one.',
        { image: SHOT.equipment, note: 'Overdue repairs come first', point: [290, 336, 1118, 55], click: btnAt(1107, 127) },
        { image: SHOT.repair, note: 'Pick the machine from inventory', point: [570, 143, 838, 300] },
      ),
      detail: null,
    },
  ],

  // Supporting screens, one line each.
  moreTitle: 'More of the product',
  more: [
    { title: 'Plans', text: 'Price, GST and active members sit together on each plan.', image: SHOT.plans },
    { title: 'Staff', text: 'Role, contact and today\'s shift share one table.', image: SHOT.staff },
    { title: 'Workouts', text: 'Cards carry level, goal and trainer, and the builder gives each day its own tab.', image: SHOT.workouts },
    { title: 'Email', text: 'Automated emails are grouped by audience, with high unsubscribe rates flagged.', image: fimg('v4-email.webp', 1440, 1382, 'Email campaigns grouped by leads, members and plans, with open and click rates') },
  ] satisfies MoreScreen[],

  website: {
    name: 'Website',
    title: 'The same brand, from website to product',
    text: 'I made the logo and design system first and used them on the CRM, the member app and the marketing website.',
    motion: crop(fimg('v4-website-portfolio.webp', 1440, 4665, 'Pulsefit marketing website'), [0, 0, 1440, 695]),
  },
}

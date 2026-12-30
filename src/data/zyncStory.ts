import type { Check, Role } from '@/components/story/StoryParts'
import type { PhoneStep } from '@/components/zync/PhonePlay'
import type { StoryImage } from './collegeErpStory'

// Copy for the long-form Zync case study (src/components/zync/ZyncStory.tsx).
// Every figure on the screens is sample data from the design.

const S = '/case-studies/zync/story'
const U = '/case-studies/zync/ui'
const part = (file: string, height: number, alt: string): StoryImage => ({ src: `${S}/${file}`, width: 1114, height, alt })
const phone = (file: string, alt: string): StoryImage => ({ src: `${U}/${file}`, width: 1542, height: 2904, alt })
const framed = (file: string, alt: string): StoryImage => ({ src: `${S}/${file}`, width: 982, height: 2117, alt })

// Screens for the walkthroughs, rendered by scripts/mockups/zync/v2/states.mjs, which also prints the tap positions.
const step = (file: string, note: string, alt: string, tap?: [number, number]): PhoneStep => ({ src: `/case-studies/zync/play/${file}.webp`, note, alt, tap })

export const ZYNC = {
  chip: 'Product design · Pulsefit · Feb–Mar 2025',
  title: 'Designing one member app for check-ins, classes, training and health',
  lede: 'A gym app is easy to forget between visits. I designed Zync to be useful at the gym and on rest days, with one visual system from logo to screen.',

  facts: [
    ['Scope', 'Brand, visual system and every screen'],
    ['Timeline', '2 months'],
    ['Platform', 'iOS and Android'],
  ] as [string, string][],
  product: 'Zync is the member side of Pulsefit, a gym management platform. Gym teams run leads, plans and classes in Pulsefit. Members check in, book and train in Zync.',
  role: 'Sole product designer, responsible for brand, visual system and product UX. I shaped how gym access and daily health tracking work together in one app.',

  problemTitle: 'Gym access alone does not build a habit',
  problemIntro: 'Check-in, booking and workout plans all depend on a visit. On the days between, the app has nothing to offer, so members keep their food, water and sleep somewhere else.',
  usersTitle: 'One member, three moments',
  users: 'Everyone who opens Zync is a gym member. What changes is the moment, and each moment brings a different question.',
  roles: [
    { name: 'Before a class', sees: 'Booking', need: 'Is there still a place for me?' },
    { name: 'At the gym', sees: 'Check-in and workout', need: 'What do I do next?' },
    { name: 'On a rest day', sees: 'Health tracking', need: 'Am I on track today?' },
  ] satisfies Role[],
  statement: 'Give members one app that answers all three questions, without making any of them harder to reach.',

  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Put the whole day on Home',
      text: 'Home opens on energy, steps, BMI and the next class, with check-in in the same view. It took five layouts to get there. One ring carries both sides of the energy balance, burned and consumed, so members compare them in one place.',
      trade: 'Food, water and sleep moved to their own Log tab, so Home stays a summary and not a second dashboard.',
      caption: 'Home, and the two sides of the energy ring. Sample data.',
    },
    {
      title: 'Teach one pattern for every tracker',
      text: 'Food, sleep and water measure different things in different units. All three open with a ring for today and follow with the detail, so a member who can read one can read them all.',
      trade: 'A shared layout limits how specific a tracker can be, so each keeps its own colour and its own controls.',
      caption: 'Food, sleep and hydration on one structure. Sample data.',
    },
    {
      title: 'Show the state of a class before the tap',
      text: 'Capacity and booking status sit on the class card. A full class offers a waitlist in the place where Book would be, so it is never a dead end.',
      trade: 'The card carries more at once, so every colour is paired with words: places left, waiting or booked.',
      caption: 'The same card when a class is open, full and booked. Sample data.',
    },
  ],

  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Check in and book a class',
      text: 'Check-in is one tap from Home, because the member is already standing at the desk. Classes sit in the next tab, and a booking is confirmed on the same card.',
      play: [
        step('home', 'Tap Check in on Home', 'Home with the next class and a Check in button', [78.3, 83.3]),
        step('gym', 'The QR card is ready, with Events one tab away', 'Gym tab: visits this month, Check in now and upcoming classes', [70.8, 16.3]),
        step('classes', 'Book the class that has places left', 'Events: three classes, one open, one full and one booked', [81.1, 49.5]),
        step('classes-booked', 'The card confirms the booking in place', 'Kick Box now reads Booked, with 9 spots left'),
      ],
    },
    {
      title: 'Log a glass of water',
      text: 'Small habits are only logged when it is quick. The Log tab opens over the current screen, shows progress on every tracker, and a glass of water takes three taps.',
      play: [
        step('home', 'Tap Log in the tab bar', 'Home with the tab bar', [48.8, 93.3]),
        step('log', 'Every tracker shows its progress. Tap Water', 'Log sheet with food, water, sleep, workout, steps and weight', [71.8, 48.5]),
        step('water', 'Tap plus to add one glass', 'Hydration at 1,600 of 3,000 ml', [84.4, 50.1]),
        step('water-added', 'The ring and the amount left update', 'Hydration at 1,850 of 3,000 ml'),
      ],
    },
    {
      title: 'Start a workout plan',
      text: 'Duration, session length and level come first, because they decide whether a plan fits. The exercise list follows, and Start workout stays fixed below it.',
      play: [
        step('plans', 'Compare plans by length, session and focus', 'Workout tab with suggested plans', [90, 74]),
        step('plan', 'Read the exercises and start', 'Stretching plan with four exercises and a Start workout button'),
      ],
    },
    {
      title: 'Visual system',
      text: 'The mark, colour and type were set before the screens. Purple is kept for actions and progress. The other colours separate activities and nutrients, and always come with a label.',
    },
  ],

  validateTitle: 'What I would validate next',
  validateIntro: 'Three assumptions carry this design. Each has a signal to watch and a change to make if it does not hold.',
  validate: [
    {
      assumption: 'Tracking brings members back on rest days',
      signal: 'Opens on days without a check-in, and members who log food three or more days a week.',
      next: 'Lead Home with classes and workouts, and keep tracking optional.',
    },
    {
      assumption: 'A waitlist keeps members in full classes',
      signal: 'How often members join a waitlist, and how many of them get a place.',
      next: 'Suggest a similar class with open places on the same card.',
    },
    {
      assumption: 'One tracker pattern suits every measure',
      signal: 'Logs that are started and not finished, compared between food, water and sleep.',
      next: 'Redesign logging for the weakest tracker, and keep the shared summary.',
    },
  ] satisfies Check[],

  shot: {
    home: phone('phone-home.webp', 'Home: calories burned, steps, BMI and the next class with a Check in button'),
    burned: part('cut-home-burned.webp', 1052, 'The energy ring set to Burned, split by activity'),
    consumed: part('cut-home-consumed.webp', 1054, 'The energy ring set to Consumed, split by nutrient'),
    food: framed('cut-food.webp', 'Food log: a ring for today, nutrients and meals'),
    sleep: framed('cut-sleep.webp', 'Sleep: a ring for last night, bedtime and weekly analysis'),
    water: framed('cut-water.webp', 'Hydration: a ring for today, quick add buttons and weekly intake'),
    open: part('cut-class-open.webp', 382, 'Kick Box with 10 spots left and a Book button'),
    full: part('cut-class-full.webp', 382, 'BodyPump, full with 4 waiting, and a waitlist button'),
    booked: part('cut-class-booked.webp', 382, 'TRX Training, marked as booked'),
    logo: { src: `${U}/logo.webp`, width: 4824, height: 2748, alt: 'The Zync mark and wordmark on their construction grid' } as StoryImage,
  },
  palette: [
    ['#644ACD', 'Actions and progress'],
    ['#F5577D', 'Food and badminton'],
    ['#4F8BFF', 'Water and yoga'],
    ['#2DC6A0', 'Carbs and confirmed'],
    ['#F5B01D', 'Fat'],
  ] as [string, string][],
}

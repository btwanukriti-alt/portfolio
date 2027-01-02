import type { Need } from '@/components/story/StoryParts'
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
  chip: 'Product design · Zync by Pulsefit · 2025',
  title: 'Your gym and your health in one app',
  lede: 'Zync is the app for members of Pulsefit gyms. They use it to check in, book classes, follow workouts and log food, water and sleep. I designed the brand and the app in two months.',

  aboutTitle: 'About Zync',
  about: 'Pulsefit is the software gym owners and managers use. Zync is the app their members open. I proposed the food, water, calorie and sleep tracking, so members need one app instead of two.',
  madeTitle: 'What I designed',
  made: [
    ['Product', 'Home, gym, workouts and daily tracking'],
    ['Brand', 'Logo, colours and type'],
    ['Platform', 'iOS and Android'],
    ['Timeline', '2 months'],
  ] as [string, string][],

  problemTitle: 'The problem: one app for the gym, another for health',
  problemIntro: 'Check-in, classes and workout plans are for the days a member trains. Food, water and sleep are for every day. Zync brings both together.',
  needs: [
    { title: 'Before a class', text: 'Is there a place left?', answer: 'The class card shows the places left, with Book or Add to waitlist.' },
    { title: 'At the gym', text: 'Check in and start training.', answer: 'Check in is on Home, and every plan opens with a Start workout button.' },
    { title: 'Every day', text: 'Food, water and sleep.', answer: 'One Log button opens every tracker.' },
  ] satisfies Need[],

  features: [
    {
      id: 'home',
      name: 'Home',
      title: 'The whole day on one screen',
      text: 'Home shows energy, steps, BMI and the next class, with check-in in the same view. One ring switches between calories burned and calories eaten.',
      caption: 'Home, and the two sides of the energy ring. Sample data.',
      detail: null,
    },
    {
      id: 'tracking',
      name: 'Tracking',
      title: 'Food, sleep and water work the same way',
      text: 'Each one opens with a ring for the day, then the detail below. Each keeps its own colour and controls.',
      caption: 'Food, sleep and hydration on one layout. Sample data.',
      detail: {
        title: 'A glass of water in three taps',
        text: 'Log opens over the current screen and shows the progress on every tracker.',
        play: [
          step('home', 'Tap Log in the tab bar', 'Home with the tab bar', [48.8, 93.3]),
          step('log', 'Every tracker shows its progress. Tap Water', 'Log sheet with food, water, sleep, workout, steps and weight', [71.8, 48.5]),
          step('water', 'Tap plus to add one glass', 'Hydration at 1,600 of 3,000 ml', [84.4, 50.1]),
          step('water-added', 'The ring and the amount left update', 'Hydration at 1,850 of 3,000 ml'),
        ],
      },
    },
    {
      id: 'classes',
      name: 'Classes',
      title: 'See if there is space before booking',
      text: 'Places left and booking status are on the class card. When a class is full, the Book button becomes a waitlist button.',
      caption: 'The same card when a class is open, full and booked. Sample data.',
      detail: {
        title: 'Check in and book a class',
        text: 'Check-in starts from Home. Classes are in the Gym tab, and the booking confirms on the same card.',
        play: [
          step('home', 'Tap Check in on Home', 'Home with the next class and a Check in button', [78.3, 83.3]),
          step('gym', 'Check in now is ready, with Events one tab away', 'Gym tab: visits this month, Check in now and upcoming classes', [70.8, 16.3]),
          step('classes', 'Book the class that has places left', 'Events: three classes, one open, one full and one booked', [81.1, 49.5]),
          step('classes-booked', 'The card confirms the booking in place', 'Kick Box now reads Booked, with 9 spots left'),
        ],
      },
    },
    {
      id: 'workouts',
      name: 'Workouts',
      title: 'Pick a plan and start',
      text: 'Each plan shows its duration, session length and level first. The exercises follow, and Start workout stays fixed below them.',
      caption: '',
      detail: {
        title: '',
        text: '',
        play: [
          step('plans', 'Compare plans by length, session and focus', 'Workout tab with suggested plans', [90, 74]),
          step('plan', 'Read the exercises and start', 'Stretching plan with four exercises and a Start workout button'),
        ],
      },
    },
  ],

  system: {
    name: 'Brand',
    title: 'One colour for action',
    text: 'I created the mark, colours and type. Purple means action and progress, and every other colour comes with a word.',
  },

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

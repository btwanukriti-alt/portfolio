// Copy for the long-form SSH Client (CLIhub) case study (src/components/ssh/SshClientStory.tsx).
// Text in [[double brackets]] is a gap for Anu to fill: the page shows it as a marked placeholder,
// so nothing unconfirmed reads as fact. Every figure on the screens is made-up sample data.
// Counts (clicks, tabs, types) are counted from the designs, not measured with users.

import type { StoryImage } from './collegeErpStory'

const F = '/case-studies/ssh-client/final'
const img = (file: string, height: number, alt: string): StoryImage => ({ src: `${F}/${file}`, width: 1440, height, alt })

// Click targets are in the screen's own 1440-wide pixels, with the screen at its top.
type Rect = [number, number, number, number]
type Click = { at: [number, number]; hl: Rect }
type Step = { image: StoryImage; click?: Click; note?: string; point?: Rect }
const flow = (label: string, ...steps: Step[]) => ({ kind: 'flow' as const, label, steps })

const SHOT = {
  hosts: img('p01-hosts.webp', 936, 'Hosts list with group, tags and status for each server'),
  overview: img('p02-overview.webp', 1454, 'API Gateway overview: host info, health now, metadata and checks'),
  performance: img('p03-performance.webp', 1400, 'Performance tab: CPU usage over the day, usage per core and RAM'),
  storage: img('p04-storage.webp', 1106, 'Storage tab: totals and each mount point with a usage bar'),
  network: img('p05-network.webp', 1143, 'Network tab: download and upload rates, latency and open ports'),
  activity: img('p06-activity.webp', 1401, 'Activity tab: processes, services and system logs'),
  terminal: img('p07-terminal.webp', 936, 'Terminal with the command packages panel on the right'),
  keys: img('p08-keys.webp', 936, 'Key manager with keys, certificates, Windows Hello and FIDO2 keys'),
  ports: img('p09-ports.webp', 936, 'Port forwarding cards with local, remote and dynamic tunnels'),
  sftp: img('p10-sftp.webp', 936, 'SFTP: local files on the left, quick connect and recent hosts on the right'),
  sessions: img('p11-sessions.webp', 936, 'Active sessions grouped by day, with host, device, location and key'),
  newHost: img('p12-newhost.webp', 936, 'New host panel next to the empty hosts list'),
}

export const SSH = {
  chip: 'Product design · [[company or "a developer tools startup"]] · [[dates]]',
  title: 'An SSH client that shows a server’s health before you open a terminal',
  lede: 'I designed a multi-platform SSH client. Next to hosts, keys and files, it shows the health of every server.',

  facts: [
    ['Role', 'Sole product designer. I designed the whole UI from scratch.'],
    ['Scope', 'Hosts, server health, terminal, keys, files, ports and sessions'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop, laptop and mobile'],
    ['Status', 'Design phase complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'The product is an SSH client for people who manage many servers.',
  priorities: '[[The client’s priorities, in one or two sentences]]',

  // ---------- Problem ----------
  oldTitle: 'Connecting was easy. Knowing a server’s state was not.',
  oldIntro: 'Most SSH clients handle hosts, keys and files well. To check a server’s health, you still type commands or open a separate monitoring tool.',

  usersTitle: 'Who uses it',
  users: 'People who look after servers. They work on a desktop or laptop. The app also has a mobile version.',
  roles: [
    { name: 'Developers', sees: 'Their own hosts', need: 'Connect fast and run the same commands again.' },
    { name: 'DevOps and sysadmins', sees: 'Every host', need: 'Find the server that needs attention.' },
    { name: 'Team leads', sees: 'Sessions and keys', need: 'Know who is connected, and with which key.' },
  ],
  statement: 'Show the state of a server before someone types a command.',
  statementSource: 'The idea behind the product',

  problemsTitle: 'Four gaps the design closes',
  problems: [
    { title: 'Health took commands', text: 'To see disk, memory or load, you ran df, free or top on each server.' },
    { title: 'Warnings were easy to miss', text: 'A full disk showed up when something failed, not before.' },
    { title: 'Team scripts were loose', text: 'Saved commands were single snippets. A team’s scripts had no shared home.' },
    { title: 'Access was hard to check', text: 'It was hard to see who was connected, from where, and with which key.' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Key decisions',
  decisions: [
    {
      title: 'A host opens on its stats',
      text: 'Clicking the stats button on a host opens its overview, not a terminal. The terminal is one click away in the same header.',
      trade: 'People who only want a shell use the terminal button on the host row instead.',
    },
    {
      title: 'Five tabs, one question each',
      text: 'Overview asks if it is healthy. Performance asks if it is busy. Storage asks if it is full. Network asks if traffic and latency look normal. Activity asks what is running.',
      trade: 'A warning and its detail can sit on different tabs. The disk warning on Overview points to Storage.',
    },
    {
      title: 'Colour only for status',
      text: 'Purple is for actions. Green, amber and red are for health. Usage bars turn amber at 70% and red at 90%.',
      trade: '[[whether teams can change these limits]]',
    },
    {
      title: 'Commands live in packages',
      text: 'Saved commands are grouped into packages, like devops-kit. The packages sit next to the terminal.',
      trade: '[[why packages instead of one flat list]]',
    },
  ],
  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design, piece by piece',
  pieces: [
    {
      title: 'Hosts',
      problem: 'Every server looked the same in a list.',
      text: 'Each host shows its address, group, tags and status. Stats, terminal and files open from the row.',
      image: SHOT.hosts,
    },
    {
      title: 'Server health in five tabs',
      problem: 'Health took commands.',
      text: 'One click on stats opens the host. Each tab answers one question, and the numbers agree across tabs.',
      image: SHOT.overview,
      motion: flow(
        'From the hosts list through all five health tabs.',
        { image: SHOT.hosts, note: 'Hosts: open stats for API Gateway', click: { at: [1148, 321], hl: [214, 287, 1111, 66] } },
        { image: SHOT.overview, note: 'Overview: is it healthy right now?', point: [264, 597, 983, 143], click: { at: [537, 291], hl: [443, 268, 187, 56] } },
        { image: SHOT.performance, note: 'Performance: CPU, load and memory', point: [299, 540, 916, 73], click: { at: [756, 291], hl: [664, 268, 187, 56] } },
        { image: SHOT.storage, note: 'Storage: the root disk is 96% full', point: [298, 613, 909, 60], click: { at: [959, 291], hl: [835, 268, 187, 56] } },
        { image: SHOT.network, note: 'Network: traffic since boot and latency', point: [941, 428, 315, 89], click: { at: [1170, 268], hl: [1098, 245, 253, 56] } },
        { image: SHOT.activity, note: 'Activity: busiest processes, services and logs', point: [277, 475, 459, 394] },
      ),
    },
    {
      title: 'Terminal and command packages',
      problem: 'Team scripts were loose.',
      text: 'Packages of saved commands sit next to the terminal. Ask AI is in the corner.',
      image: SHOT.terminal,
    },
    {
      title: 'Key manager',
      text: 'Keys, certificates, Windows Hello and FIDO2 keys sit in one place. Each card shows its type, last use and hosts.',
      image: SHOT.keys,
    },
    {
      title: 'Port forwarding',
      text: 'Each tunnel shows its type and its ports. A green dot means it is connected.',
      image: SHOT.ports,
    },
    {
      title: 'SFTP',
      text: 'Local files sit on the left. Connect to a host or S3 storage on the right.',
      image: SHOT.sftp,
    },
    {
      title: 'Active sessions',
      problem: 'Access was hard to check.',
      text: 'Sessions are grouped by day. Each row shows the user, host, device, location, time and key.',
      image: SHOT.sessions,
    },
    {
      title: 'Adding a host',
      text: 'A side panel keeps the list in view. Connection, authentication, advanced and appearance settings sit in tabs.',
      image: SHOT.newHost,
    },
  ],

  // ---------- Outcomes ----------
  outcomesTitle: 'Impact',
  outcomesIntro: 'There is no usage data. These comparisons come from the designs.',
  tasks: [
    { task: 'Check if a disk is full', before: 'Connect, then run df -h on each server.', after: 'The overview shows a warning. Storage shows each mount.' },
    { task: 'Find the busiest process', before: 'Connect, then run top.', after: 'The Activity tab lists processes by CPU.' },
    { task: 'See who is connected', before: '[[how this was checked before]]', after: 'The sessions page, grouped by day.' },
  ],
  counts: [
    ['2 clicks', 'from the hosts list to any health tab'],
    ['5 tabs', 'for one server’s health'],
    ['1 place', 'for keys, certificates, Windows Hello and FIDO2'],
  ] as [string, string][],
  feedback: '[[A real quote from the client or team, if you have one]]',

  // ---------- Reflection ----------
  differently: '[[One thing you would do differently]]',
  measure: [
    'How often people open stats before the terminal',
    'Time to spot a full disk or a stopped service',
    'How many teams share command packages',
  ],

  // ---------- Sources ----------
  sourcesTitle: 'Sources',
  sources: [
    'My designs for the app, with made-up sample data.',
    '[[the brief, and any client notes]]',
    'No user research or usage data.',
  ],
}

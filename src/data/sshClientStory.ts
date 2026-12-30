// Copy for the long-form SSH Client case study (src/components/ssh/SshClientStory.tsx).
// Every figure on the screens is made-up sample data.
// Counts (clicks, tabs, types) are counted from the designs, not measured with users.

import type { Check, Decision, MoreScreen } from '@/components/story/StoryParts'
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
  overview: img('p02-overview.webp', 1454, 'API Gateway overview: host info, current usage, metadata and checks'),
  performance: img('p03-performance.webp', 1400, 'Performance tab: CPU usage over the day, usage per core and RAM'),
  storage: img('p04-storage.webp', 1106, 'Storage tab: totals and each mount point with a usage bar'),
  network: img('p05-network.webp', 1143, 'Network tab: download and upload rates, latency and open ports'),
  activity: img('p06-activity.webp', 1401, 'Activity tab: processes, services and system logs'),
  terminal: img('p07-terminal.webp', 936, 'Terminal with the command packages panel on the right'),
  files: img('p22-files.webp', 936, 'File explorer of API Gateway: folder list on the left, files on the right'),
  keys: img('p08-keys.webp', 936, 'Key manager with keys, certificates, Windows Hello and FIDO2 keys'),
  ports: img('p09-ports.webp', 936, 'Port forwarding cards with local, remote and dynamic tunnels'),
  sftp: img('p10-sftp.webp', 936, 'SFTP: local files on the left, quick connect and recent hosts on the right'),
  sessions: img('p11-sessions.webp', 936, 'Active sessions grouped by day, with host, device, location and key'),
  newHost: img('p12-newhost.webp', 936, 'New host panel next to the empty hosts list'),
  hostFilled: img('p14-host-connection.webp', 936, 'New host, Connection tab filled in: address, port, label, tags, group and vault'),
  hostAuth: img('p15-host-auth.webp', 936, 'New host, Authentication tab: username, password or SSH key'),
  hostAdvanced: img('p16-host-advanced.webp', 936, 'New host, Advanced tab: agent forwarding, Mosh, startup command, host chaining and proxy'),
  hostCreated: img('p18-host-created.webp', 936, 'The new host card with stats, terminal, files and Connect'),
  groupBasic: img('p19-group-basic.webp', 936, 'New group panel, Basic Info tab, next to the list of groups'),
  groupCloud: img('p20-group-cloud.webp', 936, 'New group, Cloud Sync tab: AWS, DigitalOcean or Azure with region and keys'),
  groupProtocol: img('p21-group-protocol.webp', 936, 'New group, Protocol tab: shared SSH and Telnet logins'),
}

export const SSH = {
  chip: 'Product design · 2025–2026',
  title: 'Designing an SSH client that unites terminal, files and server monitoring',
  lede: 'Engineers often run commands in one tool, move files in a second and monitor servers in a third. I designed a desktop SSH client that brings all three to every host.',

  heroFlow: flow(
    'Adding a host and connecting to its terminal.',
    { image: SHOT.newHost, note: 'Add a host from the side panel', click: { at: [1188, 324], hl: [979, 300, 420, 47] } },
    { image: SHOT.hostFilled, note: 'Fill in the address, label, tags and group', click: { at: [1348, 887], hl: [1287, 866, 123, 40] } },
    { image: SHOT.hostCreated, note: 'Click Connect', click: { at: [510, 380], hl: [466, 363, 88, 33] } },
    { image: SHOT.terminal, note: 'The terminal opens' },
  ),

  facts: [
    ['Role', 'Sole product designer. I designed the interface end to end.'],
    ['Scope', 'Hosts, terminal, files, monitoring, keys, ports and sessions'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'The product is a desktop SSH client for engineers and teams who manage many servers. Established SSH clients gave me the conventions engineers already rely on. My work was to shape how hosts, terminal, files and monitoring fit together.',

  // ---------- Problem ----------
  oldTitle: 'Managing a server meant leaving the terminal',
  oldIntro: 'SSH clients handle the connection well. File transfer and monitoring often happen elsewhere, and every switch costs the engineer their context.',

  usersTitle: 'Users and their needs',
  users: 'Three groups work on the same hosts, each with a different reason to open one.',
  roles: [
    { name: 'Developers', sees: 'Their own hosts', need: 'Connect fast and reuse commands.' },
    { name: 'DevOps and sysadmins', sees: 'Every host', need: 'Spot and fix the server that needs attention.' },
    { name: 'Team leads', sees: 'Sessions and keys', need: 'Know who is connected, and with which key.' },
  ],
  statement: 'Engineers need one place to run commands, move files and monitor a server without losing context.',

  problemsTitle: 'What made this hard',
  problems: [
    { title: 'Hosts were hard to tell apart', text: 'In a flat list, engineers rely on memory to match a name or an IP address to the right environment.' },
    { title: 'Monitoring sat behind commands', text: 'Checking disk, memory or load meant running a command on each server and reading raw output.' },
    { title: 'Team knowledge was scattered', text: 'Commands were saved one by one, with no structure for a team to share and maintain.' },
    { title: 'Access was difficult to audit', text: 'There was no quick way to see who was connected, from where and with which key.' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Give terminal, files and stats equal weight',
      text: 'Engineers open a host for different reasons, so every host carries the same three actions at the same size. Connect goes straight to the terminal, because that remains the primary task.',
      trade: 'Icon-only buttons are compact but less explicit, so the host page repeats them with labels.',
      shots: [{ image: SHOT.hosts, rect: [212, 164, 1116, 440] }],
      caption: 'Stats, terminal and files sit in the same place on every host. Sample data.',
    },
    {
      title: 'Organise monitoring by question',
      text: 'Five tabs mirror how an engineer investigates: Overview for current state, Performance for load, Storage for capacity, Network for traffic and latency, Activity for what is running.',
      trade: 'Splitting the data can separate a warning from its cause, so Overview names the exact disk to check in Storage.',
      shots: [{ image: SHOT.overview, rect: [212, 170, 1090, 570] }],
      caption: 'Overview answers what is wrong now. The other four tabs answer why. Sample data.',
    },
    {
      title: 'Reserve colour for meaning',
      text: 'Purple is limited to actions. Green, amber and red are limited to status, and usage bars change at 70% and 90%.',
      trade: 'Colour alone is not accessible, so every bar also carries its value.',
      shots: [{ image: SHOT.storage, rect: [262, 536, 980, 456] }],
      caption: 'Three states in one table: normal, close to full and nearly full. Sample data.',
    },
    {
      title: 'Package commands for teams',
      text: 'Saved commands live in packages such as devops-kit, docked beside the terminal. A package gives a team one set to maintain, instead of a long personal list.',
      trade: 'Packages add a click over a flat list, but they hold up better as the library grows.',
      shots: [{ image: SHOT.terminal, rect: [0, 0, 1440, 620] }],
      caption: 'The devops-kit package open beside a live session. Sample data.',
    },
  ] satisfies Decision[],

  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Connection settings',
      problem: 'Host setup is dense and technical.',
      text: 'Progressive disclosure keeps the common path short. Connection and authentication come first, while agent forwarding, proxies and startup commands stay under Advanced.',
      image: SHOT.hostAdvanced,
      motion: flow(
        'The tabs in the New Host form.',
        { image: SHOT.hostFilled, note: 'Connection: where the server is', point: [977, 279, 424, 466], click: { at: [1143, 236], hl: [1092, 220, 104, 33] } },
        { image: SHOT.hostAuth, note: 'Authentication: password or SSH key', point: [977, 468, 423, 45], click: { at: [1249, 236], hl: [1199, 220, 100, 33] } },
        { image: SHOT.hostAdvanced, note: 'Advanced: extra connection settings', point: [966, 276, 447, 560] },
      ),
    },
    {
      title: 'Hosts',
      problem: 'Hosts were hard to tell apart.',
      text: 'Group, tags and live status make each host recognisable at a glance. Stats, terminal and files open from the same row.',
      image: SHOT.hosts,
      motion: flow(
        'The three actions on every host.',
        { image: SHOT.hosts, note: 'Click the terminal button', click: { at: [1189, 321], hl: [1173, 306, 32, 30] } },
        { image: SHOT.terminal, note: 'Terminal: run commands' },
        { image: SHOT.hosts, note: 'Click the files button', click: { at: [1230, 321], hl: [1214, 306, 32, 30] } },
        { image: SHOT.files, note: 'Files: browse the folders on the server' },
        { image: SHOT.hosts, note: 'Click the stats button', click: { at: [1149, 321], hl: [1133, 306, 32, 30] } },
        { image: SHOT.overview, note: 'Stats: see the server details and usage', point: [264, 597, 983, 143] },
      ),
    },
    {
      title: 'Terminal and saved commands',
      problem: 'Team knowledge was scattered.',
      text: 'Command packages, history and an AI assistant sit beside the session, so engineers can find and run a command without leaving the terminal.',
      image: SHOT.terminal,
    },
    {
      title: 'File explorer',
      problem: 'Browsing files meant switching tools.',
      text: 'Every host has its own file explorer with a folder tree, search and grid or list views. It uses a pattern engineers know from their desktop.',
      image: SHOT.files,
    },
    {
      title: 'Server stats',
      problem: 'Monitoring sat behind commands.',
      text: 'Load, memory, storage, network and processes are readable without a command. Each tab leads with a summary before the detail.',
      image: SHOT.overview,
      motion: flow(
        'The five tabs of the stats page.',
        { image: SHOT.overview, note: 'Overview: host details and current usage', point: [264, 597, 983, 143], click: { at: [537, 291], hl: [443, 268, 187, 56] } },
        { image: SHOT.performance, note: 'Performance: CPU, load and memory', point: [299, 540, 916, 73], click: { at: [756, 291], hl: [664, 268, 187, 56] } },
        { image: SHOT.storage, note: 'Storage: the root disk is 96% full', point: [298, 613, 909, 60], click: { at: [959, 291], hl: [835, 268, 187, 56] } },
        { image: SHOT.network, note: 'Network: total traffic and latency', point: [941, 428, 315, 89], click: { at: [1170, 268], hl: [1098, 245, 253, 56] } },
        { image: SHOT.activity, note: 'Activity: processes, services and logs', point: [277, 475, 459, 394] },
      ),
    },
    {
      title: 'Active sessions',
      problem: 'Access was difficult to audit.',
      text: 'Sessions are grouped by day. Each row records the user, host, device, location, duration and key, so an unfamiliar session is easy to question.',
      image: SHOT.sessions,
    },
  ],

  // Supporting screens, one line each.
  moreTitle: 'Supporting screens',
  more: [
    { title: 'Groups with cloud sync', text: 'Hosts import from AWS, DigitalOcean or Azure, and one login covers the whole group.', image: SHOT.groupCloud },
    { title: 'Key manager', text: 'Type, last use and linked hosts are visible upfront, so unused keys are easy to spot.', image: SHOT.keys },
    { title: 'Port forwarding', text: 'Local, remote and dynamic tunnels share one card, with the connection state on it.', image: SHOT.ports },
    { title: 'File transfer (SFTP)', text: 'Local files sit on the left and the remote connection on the right.', image: SHOT.sftp },
  ] satisfies MoreScreen[],

  // ---------- What to validate ----------
  validateTitle: 'What I would validate next',
  validateIntro: 'Three assumptions carry this design. Each has a signal to watch and a change to make if it does not hold.',
  validate: [
    {
      assumption: 'Engineers recognise the three actions without labels',
      signal: 'First-click accuracy on a host row, for terminal, files and stats.',
      next: 'Label the actions in the row, and move tags to a second line.',
    },
    {
      assumption: 'Five tabs match how engineers investigate',
      signal: 'How many tabs someone opens before they name the cause of a slow server.',
      next: 'Combine Performance and Activity, so load sits beside the process behind it.',
    },
    {
      assumption: 'Teams will maintain shared command packages',
      signal: 'Commands run from packages, compared with commands typed or pulled from history.',
      next: 'Lead with recent commands, and offer to save them to a package.',
    },
  ] satisfies Check[],
}

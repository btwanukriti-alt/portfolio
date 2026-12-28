// Copy for the long-form SSH Client case study (src/components/ssh/SshClientStory.tsx).
// Every figure on the screens is made-up sample data.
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
  hostFilled: img('p14-host-connection.webp', 936, 'New host, Connection tab filled in: address, port, label, tags, group and vault'),
  hostAuth: img('p15-host-auth.webp', 936, 'New host, Authentication tab: username, password or SSH key'),
  hostAdvanced: img('p16-host-advanced.webp', 936, 'New host, Advanced tab: agent forwarding, Mosh, startup command, host chaining and proxy'),
  hostCreated: img('p18-host-created.webp', 936, 'The new host card with stats, terminal, files and Connect'),
  groupBasic: img('p19-group-basic.webp', 936, 'New group panel, Basic Info tab, next to the list of groups'),
  groupCloud: img('p20-group-cloud.webp', 936, 'New group, Cloud Sync tab: AWS, DigitalOcean or Azure with region and keys'),
  groupProtocol: img('p21-group-protocol.webp', 936, 'New group, Protocol tab: shared SSH and Telnet logins'),
}

export const SSH = {
  chip: 'Internship · 2025–2026',
  title: 'An SSH client to connect, monitor and manage servers',
  lede: 'An SSH client is an app for connecting to servers. I designed one that also shows the health of each server.',

  heroFlow: flow(
    'Adding a host and opening its health overview.',
    { image: SHOT.newHost, note: 'Add a host from the side panel', click: { at: [1188, 324], hl: [979, 300, 420, 47] } },
    { image: SHOT.hostFilled, note: 'Fill in the address, label, tags and group', click: { at: [1348, 887], hl: [1287, 866, 123, 40] } },
    { image: SHOT.hostCreated, note: 'The host is ready', click: { at: [269, 379], hl: [255, 365, 30, 30] } },
    { image: SHOT.overview, note: 'The health overview opens first' },
  ),

  facts: [
    ['Role', 'I was the sole product designer. I designed the full UI from scratch.'],
    ['Scope', 'Hosts, server health, terminal, keys, files, ports and sessions'],
    ['Timeline', '3 months'],
    ['Platform', 'Desktop and laptop'],
    ['Status', 'Design phase complete'],
  ] as [string, string][],

  // ---------- Context ----------
  client: 'This SSH client is for people who manage many servers. In the app, each saved server is called a host.',

  // ---------- Problem ----------
  oldTitle: 'It was hard to check if a server was healthy',
  oldIntro: 'Most SSH clients make it easy to connect to a server. To check its health, users still type commands or open another tool.',

  usersTitle: 'Users and their needs',
  users: 'These users manage servers. They work on a desktop or laptop.',
  roles: [
    { name: 'Developers', sees: 'Their own hosts', need: 'Connect quickly and reuse commands.' },
    { name: 'DevOps and sysadmins', sees: 'Every host', need: 'Find the server that needs attention.' },
    { name: 'Team leads', sees: 'Sessions and keys', need: 'See who is connected and which key they use.' },
  ],
  statement: 'Users cannot see the health of a server until they type a command.',

  problemsTitle: 'Four problems to solve',
  problems: [
    { title: 'Checking health needed commands', text: 'Users had to run commands on each server to see its disk, memory or load.' },
    { title: 'Warnings were easy to miss', text: 'Users found out about a full disk only when something failed.' },
    { title: 'Team commands were not organised', text: 'Commands were saved one by one. Teams had no shared place to keep them.' },
    { title: 'Access was hard to check', text: 'It was hard to see who was connected, from where and with which key.' },
  ],

  // ---------- Key decisions ----------
  decisionsTitle: 'Key design decisions',
  decisions: [
    {
      title: 'Show server health first',
      text: 'Users click the stats button to open the overview of a host. The terminal is one click away on the same page.',
      trade: 'Some users only need the terminal. They can open it directly from the hosts list.',
    },
    {
      title: 'Use one tab for each question',
      text: 'Overview shows if the server is healthy. Performance shows if it is busy. Storage shows if it is full. Network shows traffic and latency. Activity shows what is running.',
      trade: 'A warning and its details can be in different tabs. So the disk warning in Overview points to Storage.',
    },
    {
      title: 'Use colour to show status',
      text: 'Purple is for actions. Green, amber and red show health. Usage bars turn amber at 70% and red at 90%.',
      trade: 'Some users cannot tell these colours apart. So every bar also shows its number.',
    },
    {
      title: 'Group commands into packages',
      text: 'Saved commands are grouped into packages, such as devops-kit. The packages are next to the terminal.',
      trade: 'Finding a command takes one more click than in a simple list.',
    },
  ],
  // ---------- Final design, piece by piece ----------
  finalTitle: 'Final design',
  pieces: [
    {
      title: 'Hosts',
      problem: 'Every server looked the same in a list.',
      text: 'Each host shows its address, group, tags and status. Users can open stats, the terminal or files from the same row.',
      image: SHOT.hosts,
    },
    {
      title: 'Server health',
      problem: 'Checking health needed commands.',
      text: 'One click opens the health of a host. The data is organised into five tabs.',
      image: SHOT.overview,
      motion: flow(
        'The user flow from the hosts list to the five health tabs.',
        { image: SHOT.hosts, note: 'Hosts: open the stats for API Gateway', click: { at: [1148, 321], hl: [214, 287, 1111, 66] } },
        { image: SHOT.overview, note: 'Overview: is the server healthy?', point: [264, 597, 983, 143], click: { at: [537, 291], hl: [443, 268, 187, 56] } },
        { image: SHOT.performance, note: 'Performance: CPU, load and memory', point: [299, 540, 916, 73], click: { at: [756, 291], hl: [664, 268, 187, 56] } },
        { image: SHOT.storage, note: 'Storage: the root disk is 96% full', point: [298, 613, 909, 60], click: { at: [959, 291], hl: [835, 268, 187, 56] } },
        { image: SHOT.network, note: 'Network: total traffic and latency', point: [941, 428, 315, 89], click: { at: [1170, 268], hl: [1098, 245, 253, 56] } },
        { image: SHOT.activity, note: 'Activity: processes, services and logs', point: [277, 475, 459, 394] },
      ),
    },
    {
      title: 'Terminal and saved commands',
      problem: 'Team commands were not organised.',
      text: 'Saved commands are next to the terminal. Users can also click Ask AI for help.',
      image: SHOT.terminal,
    },
    {
      title: 'Key manager',
      text: 'All keys and certificates are in one place. This includes Windows Hello and FIDO2 keys. Each card shows the key type, last use and hosts.',
      image: SHOT.keys,
    },
    {
      title: 'Port forwarding',
      text: 'Port forwarding sends traffic through a secure SSH connection. Each card shows the type and the ports. A green dot means it is connected.',
      image: SHOT.ports,
    },
    {
      title: 'File transfer (SFTP)',
      text: 'Local files are on the left. Users connect to a host or S3 storage on the right.',
      image: SHOT.sftp,
    },
    {
      title: 'Active sessions',
      problem: 'Access was hard to check.',
      text: 'Sessions are grouped by day. Each row shows the user, host, device, location, time and key.',
      image: SHOT.sessions,
    },
    {
      title: 'Connection settings',
      problem: 'A host needs many settings.',
      text: 'Four tabs split the form into short parts. Users sign in with a password or an SSH key. The Advanced tab has settings such as a startup command and a proxy.',
      image: SHOT.hostAdvanced,
      motion: flow(
        'The tabs in the New Host form.',
        { image: SHOT.hostFilled, note: 'Connection: where the server is', point: [977, 279, 424, 466], click: { at: [1143, 236], hl: [1092, 220, 104, 33] } },
        { image: SHOT.hostAuth, note: 'Authentication: password or SSH key', point: [977, 468, 423, 45], click: { at: [1249, 236], hl: [1199, 220, 100, 33] } },
        { image: SHOT.hostAdvanced, note: 'Advanced: extra connection settings', point: [966, 276, 447, 560] },
      ),
    },
    {
      title: 'Groups with cloud sync',
      text: 'A group can import its hosts from AWS, DigitalOcean or Azure. Users can also set one SSH or Telnet login for the whole group.',
      image: SHOT.groupCloud,
      motion: flow(
        'The tabs in the New Group form.',
        { image: SHOT.groupBasic, note: 'Basic info: label and parent group', click: { at: [1194, 241], hl: [1126, 224, 137, 34] } },
        { image: SHOT.groupCloud, note: 'Cloud sync: AWS, DigitalOcean or Azure', point: [1006, 378, 361, 35], click: { at: [1332, 241], hl: [1270, 224, 125, 34] } },
        { image: SHOT.groupProtocol, note: 'Protocol: one login for the whole group', point: [985, 295, 410, 380] },
      ),
    },
  ],
}

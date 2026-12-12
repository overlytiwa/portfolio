interface QuestArticle {
  title: string;
  text: string;
}

export interface DesktopQuest {
  slug: string;
  title: string;
  repository: string;
  intro: string;
  summary: string;
  screenshot?: string;
  imageLabel: string;
  caption: string;
  facts: { label: string; value: string }[];
  problem: string;
  featuresTitle: string;
  features: QuestArticle[];
  workflowTitle: string;
  steps: QuestArticle[];
  result: string;
  note: string;
}

export const desktopQuests: DesktopQuest[] = [
  {
    slug: 's-remote',
    title: 'S-Remote',
    repository: 'https://github.com/overlytiwa/s-remote',
    intro: 'A Windows remote for Samsung TVs',
    summary: 'A desktop app that discovers and pairs with a Samsung TV, sends remote commands over the local network, and stays available from the system tray.',
    screenshot: '/side-quests/s-remote/preview.png',
    imageLabel: 'S-Remote Windows app with TV selector, directional pad, volume, playback, back and home controls',
    caption: 'The app with TV selection and playback controls',
    facts: [
      { label: 'Platform', value: 'Windows 10 & 11' },
      { label: 'Stack', value: 'C# · .NET 8 · WPF' },
      { label: 'Connection', value: 'Local network' },
      { label: 'License', value: 'MIT / Open source' },
    ],
    problem: 'The television already exposes network controls, but using them from a PC requires discovery, an approval prompt, connection state, and a small control layout that can remain close while working.',
    featuresTitle: 'Implementation decisions',
    features: [
      { title: 'Discover and remember the TV', text: 'The app searches for compatible Samsung TVs, saves the selected device and pairing token, and attempts to reconnect on launch.' },
      { title: 'Show connection state', text: 'The device selector reports discovery, pairing, and connection status. Buttons are unavailable until the TV is connected.' },
      { title: 'Group the commands', text: 'Navigation, volume, playback, back, and home share a compact window. Volume buttons repeat while held; closing the window moves the app to the tray.' },
      { title: 'Handle standby separately', text: 'Connected commands use a WebSocket. Wake-on-LAN can switch on a supported TV when its address was saved and the network permits it.' },
    ],
    workflowTitle: 'Connection flow',
    steps: [
      { title: 'Discovery', text: 'The app scans the local network and presents compatible devices in the selector.' },
      { title: 'Pairing', text: 'The TV asks for first-connection approval; the resulting token is stored locally for later sessions.' },
      { title: 'Control', text: 'The Windows app sends commands to the paired TV and tracks the connection status in the same interface.' },
    ],
    result: 'The app brings discovery, pairing, command delivery, and tray behaviour into one Windows interface for a compatible TV on the local network.',
    note: 'Designed for compatible Samsung Smart TVs from 2016 onward with network remote access enabled. Waking a TV from standby depends on its model and network settings.',
  },
  {
    slug: 'ciao',
    title: 'Ciao',
    repository: 'https://github.com/overlytiwa/Ciao',
    intro: 'A Windows receiver for iPhone mirroring',
    summary: 'I built a native tray app that receives screen mirroring and compatible AirPlay video, opens a proportional playback window, and offers optional PC control.',
    imageLabel: 'Ciao cover with iPhone mirroring for Windows text',
    caption: 'The receiver opens a window when an iPhone connects',
    facts: [
      { label: 'Platform', value: 'Windows 11 x64' },
      { label: 'Built with', value: 'C++ · FFmpeg · Direct3D 11' },
      { label: 'Connection', value: 'Local Wi-Fi or PC hotspot' },
      { label: 'License', value: 'GPL-3.0-or-later' },
    ],
    problem: 'I wanted an iPhone receiver that stayed available after Windows sign-in and opened a window only when a phone connected. It also needed to work without a separate Bonjour installation. Screen mirroring and an app’s AirPlay video button take different paths, so both needed handling.',
    featuresTitle: 'Implementation decisions',
    features: [
      { title: 'Pin the receiver foundation', text: 'I started from a fixed MirrorDock revision and its UxPlay-based receiver. The app keeps the native discovery and media pipeline while adding a single-instance tray process and sign-in startup.' },
      { title: 'Render the phone as a window', text: 'Direct3D 11 presents the decoded picture in a resizable window. The window follows the phone’s proportions and changes with rotation, without a bitmap device frame.' },
      { title: 'Handle AirPlay video separately', text: 'Unlike screen mirroring, AirPlay video sends a media stream for the PC to play. Its native player handles HLS, pause, seek, stop, and the period before the first frame arrives.' },
      { title: 'Keep connection modes separate', text: 'A Wi-Fi Direct helper can make a local access point without a router. Mouse and keyboard input use a separate trusted-device setup; neither is required for ordinary mirroring.' },
    ],
    workflowTitle: 'Debugging and verification',
    steps: [
      { title: 'Reproduce the failure', text: 'YouTube connected but showed no video. Logs and local protocol replay identified an early end-of-stream response and then FFmpeg rejecting HLS segments with extensionless URLs.' },
      { title: 'Check media playback', text: 'After the playback changes, an iPhone test confirmed YouTube AirPlay video and sound in the 1.4.5 candidate. Local probes also covered pause, seek, and stop with generated media.' },
      { title: 'Check the optional paths', text: 'Wireless PC control was confirmed on an iPhone 12 with iOS 27.2.1. The Wi-Fi Direct access point started and stopped on the development PC; iPhone discovery over it still needs a physical test.' },
    ],
    result: 'Ciao receives ordinary iPhone mirroring in a resizable window. YouTube AirPlay video and sound were confirmed on a phone after the 1.4.5 playback fix.',
    note: 'Built on MirrorDock and UxPlay, with upstream credits in the repository. Protected streaming video is unsupported. PC control requires iOS 27 or later, Developer Mode, and initial USB trust.',
  },
  {
    slug: 'packrat',
    title: 'PackRat',
    repository: 'https://github.com/overlytiwa/Packrat',
    intro: 'A game launcher with local staging',
    summary: 'A portable game launcher that keeps your library on an external drive, stages the game you’re playing on your local SSD, and syncs changes back when you quit.',
    screenshot: '/side-quests/packrat/preview.png',
    imageLabel: 'PackRat Windows app with an Add button, NineSols ready to run, and a Run button',
    caption: 'The library view with NineSols selected',
    facts: [
      { label: 'Platform', value: 'Windows 10 & 11' },
      { label: 'Built with', value: 'C# · .NET 7 · WinUI 3' },
      { label: 'Storage', value: 'External drive + local SSD' },
      { label: 'License', value: 'MIT / Open source' },
    ],
    problem: 'Keeping games on a portable drive saves internal storage, but running them from slower removable storage is inconvenient. A staged copy needs a way to return changed files to the right drive after play.',
    featuresTitle: 'Implementation decisions',
    features: [
      { title: 'Stage one game', text: 'PackRat copies the selected game to a local workspace and launches its executable there. The rest of the library remains on the external drive.' },
      { title: 'Sync without deleting', text: 'After the process exits, the app copies new and changed files back to the portable folder without removing unrelated source files.' },
      { title: 'Identify the drive', text: 'A volume serial number identifies the external drive even when Windows changes its drive letter.' },
      { title: 'Retain interrupted work', text: 'If a session or drive connection is interrupted, the staged local files remain available for recovery.' },
    ],
    workflowTitle: 'How the session is handled',
    steps: [
      { title: 'Register', text: 'The launcher records the game executable and the identity of its external drive.' },
      { title: 'Stage and run', text: 'A local copy is made before the executable starts, so the game runs from the internal drive.' },
      { title: 'Sync and recover', text: 'Changes are copied back when the game exits. Cleanup follows successful sync; an interrupted local copy remains recoverable.' },
    ],
    result: 'PackRat combines game selection, local execution, file sync, and recovery in one Windows launcher.',
    note: 'Built for portable games and applications. Sync covers files in the staged game folder; saves stored elsewhere by a game remain outside that folder.',
  },
  {
    slug: 'sourcefield',
    title: 'Sourcefield',
    repository: 'https://github.com/overlytiwa/sourcefield',
    intro: 'A local map of a codebase',
    summary: 'A desktop tool that turns folders, files and declarations into an interactive 3D map. Follow connections, inspect source, and see how a project fits together.',
    imageLabel: 'Sourcefield typographic cover: Find your way through code',
    caption: 'The orbit mark represents connected declarations',
    facts: [
      { label: 'Format', value: 'Desktop application' },
      { label: 'Built with', value: 'TypeScript · Electron · Three.js' },
      { label: 'Analysis', value: 'Local / 11 languages' },
      { label: 'License', value: 'MIT / Open source' },
    ],
    problem: 'A file tree shows where code lives, but it does not show calls, imports, and references across an unfamiliar project. The graph also needs to remain navigable when relationships multiply.',
    featuresTitle: 'Implementation decisions',
    features: [
      { title: 'Analyze without execution', text: 'Opening a folder builds a graph of files and declarations without running the project’s code or build scripts.' },
      { title: 'Tie nodes to source', text: 'Selecting a node exposes its source location and direct relationships. Filters narrow the graph to imports, calls, inheritance, or references.' },
      { title: 'Expose the graph to tools', text: 'A local MCP server lets compatible AI clients search symbols, retrieve source sections, and trace dependencies against the same analysis.' },
      { title: 'Export the investigation', text: 'A .sourcefield file stores layout, relationships, and source previews so it can be reopened without the original folder.' },
    ],
    workflowTitle: 'Analysis flow',
    steps: [
      { title: 'Scan', text: 'The app reads local source and builds a graph of folders, files, declarations, and supported relationships.' },
      { title: 'Inspect', text: 'Search selects a file or declaration; its source and incoming and outgoing connections are displayed together.' },
      { title: 'Update', text: 'A rescan refreshes the map after code changes. The analysis report identifies unsupported files and unresolved relationships.' },
    ],
    result: 'Sourcefield combines source inspection, graph navigation, exportable maps, and an MCP interface in a local desktop app.',
    note: 'Maps reflect the most recent scan. Rescan after editing source, and check the analysis report for unsupported files or unresolved relationships.',
  },
];

export const sideQuestPages = [
  ...desktopQuests,
].map(quest => ({ slug: quest.slug, title: quest.title, path: `/side-quests/${quest.slug}`, cover: `/side-quests/${quest.slug}/cover.svg` }));

export const sideQuestForPath = (path: string) => sideQuestPages.find(quest => quest.path === path);

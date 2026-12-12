import type { Project } from './content';
import './case-study-context.css';

interface Context {
  problem: string;
  decisions: { title: string; text: string }[];
  result: string;
  limit?: string;
}

const contexts: Record<string, Context> = {
  overly: {
    problem: 'A short URL can outlive its first destination. Editing the target, deciding when a link should stop working, and interpreting redirect activity all need to happen without losing track of the link itself.',
    decisions: [
      { title: 'Separate the link from its destination', text: 'A short address remains stable while the destination can change. Titles, status, expiry, aliases, and QR downloads sit with the link in the workspace.' },
      { title: 'Define the analytics precisely', text: 'Aware reports eligible redirects, not confirmed page views. Filters and breakdowns use the data available at redirect time; exports carry their reporting period and metric definitions.' },
      { title: 'Split the application by responsibility', text: 'Angular handles the website and workspace. A TypeScript API on Cloudflare handles account and link operations, while redirect delivery runs separately.' },
    ],
    result: 'The result is a working link manager and reporting workspace with a public site explaining Connected and Aware. Fluent is identified as an upcoming API.',
    limit: 'Redirect counts cannot prove that a destination finished loading. Location and device breakdowns are approximate.',
  },
  sourcefield: {
    problem: 'A 3D code map is hard to judge from a screenshot. The companion website needed to show the actual interaction before asking someone to install the desktop app.',
    decisions: [
      { title: 'Use a real sample', text: 'The browser demo is built from analyzed source files and uses an adaptation of the desktop Three.js renderer, with selection and connection navigation.' },
      { title: 'Separate reading from downloading', text: 'Overview, documentation, and downloads are distinct static pages. The platform choices show availability instead of implying every build exists.' },
      { title: 'Keep the demo local', text: 'The analyzed sample is bundled with the site. Trying the graph does not upload a visitor’s repository or require Electron.' },
    ],
    result: 'The website lets visitors inspect an interactive sample, read the documentation, and find the relevant desktop build.',
    limit: 'The browser demo explores the included sample, not a visitor’s own codebase. The desktop app has its own Side Quest case study.',
  },
  derazee: {
    problem: 'Derazee needed one website that could explain its programs in Osogbo and give interested visitors a clear contact route across desktop and mobile.',
    decisions: [
      { title: 'Organize by purpose', text: 'The site puts the mission, health, nutrition, education, and empowerment programs into direct navigation, then links to donation, volunteer, and partnership inquiries.' },
      { title: 'Use local context', text: 'An Osogbo photograph anchors the opening. Forest green and sage carry the organization’s tree identity through the layout.' },
      { title: 'Keep contact transparent', text: 'The form prepares an email draft for the visitor to review and send. Core program links and contact details remain usable without JavaScript.' },
    ],
    result: 'A responsive public website presents the organization and its programs, with email based inquiries for people who want to contact it.',
    limit: 'The contact form opens the visitor’s email app; it does not submit data to a hosted form backend.',
  },
  lasgidi: {
    problem: 'A visual guide to Lagos needed room for film and place imagery while keeping destinations and their information easy to find.',
    decisions: [
      { title: 'Use the opening to establish location', text: 'An aerial film and a scroll transition introduce the city before the guide moves into destinations.' },
      { title: 'Give places distinct routes', text: 'Season views and expanding place cards lead to destination pages. Architecture has its own horizontal sequence.' },
      { title: 'Adapt the interaction', text: 'On mobile, the cards become a vertical flow. Keyboard navigation, film pause, and reduced motion alternatives prevent the animation from being the only path.' },
    ],
    result: 'The finished guide combines a visual introduction with browsable destinations, architecture, and mobile navigation.',
    limit: 'The opening film is optional to understanding the destination content.',
  },
  'disc-archive': {
    problem: 'The discography had to feel like a collection of physical records while still making seventeen releases, their stories, and the figures attached to them readable.',
    decisions: [
      { title: 'Make discs the navigation', text: 'The Three.js scene lets visitors select a release and turn its disc over. Album pages then carry artwork, songs, and context in a quieter editorial layout.' },
      { title: 'Control scene cost', text: 'Nearby records load as the selection changes. Geometry and textures are shared where possible; unused album resources are released and rendering pauses when hidden.' },
      { title: 'Keep another route through the archive', text: 'Keyboard controls, live selection announcements, reduced motion, and flat artwork fallback keep the collection accessible when 3D is unavailable.' },
    ],
    result: 'An independent archive links an interactive CD collection to individual release pages and contextual figures.',
    limit: 'Streaming and purchase figures are different measures. Unavailable totals are marked unverified, with source notes and reporting date.',
  },
  polaroid: {
    problem: 'A camera, editing tools, and a scrapbook can become several disconnected experiences. The project needed one path from capturing or importing a photograph to a finished image, with private drafts kept locally.',
    decisions: [
      { title: 'Keep the camera central', text: 'Capture, gallery, filter adjustments, and layout selection stay close to the viewfinder instead of splitting into separate apps.' },
      { title: 'Use different render paths', text: 'Live previews use GPU processing with a worker fallback; still photographs have a full-resolution path. A shared canvas renderer draws layouts for preview and export.' },
      { title: 'Store photos locally', text: 'IndexedDB holds images and drafts in the browser. PNG and JPEG export work without an account or a photo-upload backend.' },
    ],
    result: 'A browser app combines capture, 133 looks, editable scrapbook layouts, local drafts, and image export.',
    limit: 'Clearing browser data can remove stored photos and drafts. The film looks are creative interpretations, not calibrated stock simulations.',
  },
  'listening-shelf': {
    problem: 'A personal selection of 37 albums and EPs needed a browsing structure that showed their sequence and artwork without turning the page into a long list of covers.',
    decisions: [
      { title: 'Use a physical shelf model', text: 'Each album appears as a worn sleeve. The selected sleeve rotates forward; its title, artist, year, and full artwork remain available.' },
      { title: 'Reuse rendered objects', text: 'HTML and CSS 3D build the sleeves. A reusable pool concentrates rendering near the visible collection, with prepared textures on touch devices.' },
      { title: 'Respect device and input', text: 'The shelf stops rendering when settled or hidden. Keyboard navigation, focus handling, and reduced motion support the interaction beyond dragging.' },
    ],
    result: 'The site presents the 37 releases as a browsable shelf with album details, decade navigation, and listening links.',
    limit: 'The selection is personal rather than a complete discography. Album artwork is credited to its respective rights holders.',
  },
};

export function CaseStudyContext({ project }: { project: Project }) {
  const context = contexts[project.slug];
  if (!context) return null;
  return <div className="case-context">
    <section className="case-context-problem" aria-labelledby={`${project.slug}-case-problem`}>
      <span className="micro">Brief</span><h2 id={`${project.slug}-case-problem`}>Problem</h2><p>{context.problem}</p>
    </section>
    <section aria-labelledby={`${project.slug}-case-decisions`}>
      <span className="micro">Work</span><h2 id={`${project.slug}-case-decisions`}>Decisions</h2>
      <div className="case-context-grid">{context.decisions.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="case-context-result" aria-labelledby={`${project.slug}-case-result`}>
      <span className="micro">Result</span><h2 id={`${project.slug}-case-result`}>Result and scope</h2><p>{context.result}</p>{context.limit && <p>{context.limit}</p>}
    </section>
  </div>;
}

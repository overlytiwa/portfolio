import { useContext, useState } from 'react';
import { SceneContext } from './motion';
import './product-case-study.css';

const stories = {
  overly: {
    heading: 'A short link is only the beginning',
    intro: 'Overly brings link management and recorded traffic into one workspace. Connected handles the link itself; Aware helps explain the activity it receives. The public website introduces both through clear product stories and staged views of the workspace.',
    imageAlt: 'Overly Connected demo workspace showing short links, statuses, expiry dates and management actions',
    caption: 'Connected workspace with staged example data',
    sections: [
      { title: 'One link, a longer life', body: 'Connected lets a link keep its short address while its destination changes. Custom aliases, editable titles, pause and expiry controls support the work after publication. Downloadable QR codes point to the short URL, so a destination update can keep the printed code useful.' },
      { title: 'Give the numbers their meaning', body: 'Aware reports eligible redirects rather than claiming that a destination page loaded. Date and link filters narrow the view, with available referrer, approximate location and device breakdowns adding context. CSV exports carry the reporting period and metric definitions with them.' },
      { title: 'Explain the product before the account', body: 'The website moves from a simple promise into dedicated Connected and Aware sections. Workspace screenshots make the product concrete, while a restrained palette and consistent layouts keep the two parts recognisably related. Fluent is presented as an upcoming public API rather than an available capability.' },
      { title: 'A shared system behind the interface', body: 'An Angular frontend connects the product website and workspace. A TypeScript backend handles link management and reporting on Cloudflare, with redirect delivery served separately. The division lets the public story, account interface and short-link behaviour each have a focused role.' },
    ],
  },
  sourcefield: {
    heading: 'Show the structure, then explain it',
    intro: 'Sourcefield’s website introduces a desktop tool for exploring codebases. Its central idea is visible immediately: files and symbols become a navigable map. An interactive sample lets visitors investigate that idea before moving into documentation or downloads.',
    imageAlt: 'Sourcefield desktop application showing an orange code graph beside a source-node inspector',
    caption: 'The desktop interface, shown on the product website',
    sections: [
      { title: 'A real map in the hero', body: 'The Field Notes sample is analysed from actual source files. Its nodes and relationships feed the app’s own Three.js renderer, adapted for the browser with selection previews, connection navigation, zoom and fit controls. The demo shows the product’s interaction language rather than substituting a decorative animation.' },
      { title: 'Turn exploration into understanding', body: 'The overview connects the map to practical tasks: exploring project structure, tracing imports and calls, reviewing potential impact around Git changes, and saving investigations. Language coverage is qualified, and the local MCP integration has its own explanation instead of being treated as an unexplained badge.' },
      { title: 'Keep the next step clear', body: 'Three static pages separate the overview, documentation and downloads. Documentation offers searchable sections and code copying. The download page lets visitors choose a platform and package, while unavailable builds are shown as coming soon. A full-size screenshot provides another way to inspect the desktop interface.' },
      { title: 'Bring the app’s visual language to the web', body: 'A black background, system typography and the original app icon connect the website to Sourcefield itself. The renderer and analysed sample are bundled locally. The website demo does not upload a visitor’s project or depend on Electron APIs; it explores the included sample.' },
    ],
  },
};

export function ProductCaseStudy({ kind, website }: { kind: keyof typeof stories; website: string }) {
  const story = stories[kind];
  const { active } = useContext(SceneContext);
  const [loaded, setLoaded] = useState(false);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  return <div className="product-case">
    <section className="product-case-section"><h2>{story.heading}</h2><p className="product-case-intro">{story.intro}</p></section>
    <figure className="product-case-image"><img src={`/projects/${kind}/interface.webp`} alt={story.imageAlt} loading="lazy" decoding="async" /><figcaption>{story.caption}</figcaption></figure>
    <div className="product-case-sections">{story.sections.map(section => <section className="product-case-section" key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}</div>
    <section className="product-case-section" id={`${kind}-preview`}><h2>Explore the website</h2><div className="product-case-preview-controls"><div role="group" aria-label="Website preview size"><button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>Desktop</button><button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>Mobile</button></div><a href={website} target="_blank" rel="noopener noreferrer">Open website</a></div><div className={`product-case-stage product-case-stage--${kind}`} data-lenis-prevent><div className="product-case-window" data-device={device}>{loaded && active ? <iframe src={website} title={`${kind === 'overly' ? 'Overly' : 'Sourcefield'} — live product website`} sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" referrerPolicy="strict-origin-when-cross-origin" /> : <button type="button" className="product-case-load" onClick={() => setLoaded(true)}>Load live preview</button>}</div></div><p className="product-case-note">You can also open the full website above if your browser prevents the embedded preview.</p></section>
  </div>;
}

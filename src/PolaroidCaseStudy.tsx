import { useContext, useState } from 'react';
import { SceneContext } from './motion';
import './polaroid-case-study.css';

export function PolaroidCaseStudy({ website }: { website: string }) {
  const { active } = useContext(SceneContext);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  return <div className="polaroid-case">
    <section className="polaroid-section polaroid-overview" aria-labelledby="polaroid-overview">
      <h2 id="polaroid-overview">The camera and editor</h2>
      <div className="polaroid-copy"><p>The interface places the viewfinder first and groups filters, adjustments, layouts, and the gallery into compact controls. Capturing or importing a photograph leads directly into editing and export.</p><p>Warm paper and olive accents separate the app controls from the photograph. Handwriting and print edges appear in the exported compositions rather than across the whole editor.</p></div>
    </section>

    <section className="polaroid-section" aria-labelledby="polaroid-workflow">
      <h2 id="polaroid-workflow">Capture, treatment, and layout</h2>
      <div className="polaroid-columns"><article><h3>Camera and import</h3><p>The app accepts front and rear camera input or an imported image. Captures are stored in the local gallery without leaving the viewfinder.</p></article><article><h3>Filter controls</h3><p>The editor contains 133 searchable looks with categories and favourites. Intensity, light, colour, and texture controls preserve the source image.</p></article><article><h3>Scrapbook export</h3><p>The export path covers individual photos, instant-print frames, and scrapbook layouts with crops, arranged images, text, and typography.</p></article></div>
    </section>

    <section className="polaroid-section" id="polaroid-preview" aria-labelledby="polaroid-preview-heading">
      <div className="polaroid-preview-heading"><h2 id="polaroid-preview-heading">Live app preview</h2><a href={website} target="_blank" rel="noopener noreferrer">Open the full app</a></div>
      <p className="polaroid-preview-intro">The embedded app shows the filter and layout implementation. Camera access and saved photographs are available in the full app.</p>
      <div className="polaroid-preview-controls" role="group" aria-label="Polaroid preview size"><button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>Desktop</button><button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>Mobile</button></div>
      <div className="polaroid-preview-stage" data-lenis-prevent><div className="polaroid-preview-window" data-device={device}>{previewOpen && active ? <iframe src={website} title="Polaroid: live camera and photographic scrapbook app" sandbox="allow-scripts allow-same-origin allow-downloads allow-popups allow-popups-to-escape-sandbox" referrerPolicy="strict-origin-when-cross-origin" /> : <div className="polaroid-preview-placeholder"><p>Camera and scrapbook editor</p><button type="button" onClick={() => setPreviewOpen(true)}>Load live preview</button></div>}</div></div>
    </section>

    <section className="polaroid-section" aria-labelledby="polaroid-layouts"><h2 id="polaroid-layouts">Scrapbook layouts</h2><div className="polaroid-layouts"><article><h3>Bali Postcards</h3><p>Five overlapping travel photographs and a typewritten note.</p></article><article><h3>Mixtape Memories</h3><p>Three instant prints, a cassette label and handwritten details.</p></article><article><h3>Joyride Journal</h3><p>Two photographs in a portrait journal with room for a heading and caption.</p></article><article><h3>Handwritten Moment</h3><p>A single landscape photograph paired with a personal message.</p></article></div><p className="polaroid-layout-note">Each layout is editable. Saved drafts retain the photographs, crops, treatments and text, so an unfinished composition can wait until later.</p></section>

    <section className="polaroid-section polaroid-build" aria-labelledby="polaroid-build"><h2 id="polaroid-build">Rendering and local storage</h2><div className="polaroid-copy"><p>React and TypeScript connect the camera, gallery and editor. Live previews use a GPU rendering path with a worker fallback; still photographs follow a separate, full-resolution processing path. The same canvas renderer draws the scrapbook preview and its exported image.</p><p>Photos and drafts are stored in the browser with IndexedDB. The app adds no account or photo-upload backend. PNG and JPEG downloads let the work leave the browser; keeping a backup matters because clearing browser data can remove the local collection.</p><p className="polaroid-small">The film and camera looks are creative interpretations rather than calibrated stock simulations.</p><a href="https://github.com/overlytiwa/Polaroid" target="_blank" rel="noopener noreferrer">View the source on GitHub</a></div></section>
  </div>;
}

import { ImageSlot } from './components';
import type { Project } from './content';

export function CottonCopyCaseStudy({ project }: { project: Project }) {
  return <div className="product-case">
    <section className="product-case-section" aria-labelledby="cottoncopy-problem">
      <h2 id="cottoncopy-problem">Getting a closet into the app</h2>
      <p>A digital closet is useful when it helps you remember what you already own. Photographing each garment, cleaning up the image and filing it one at a time makes that first setup a chore. I built CottonCopy around shortening that work and making the saved clothes useful when putting together an outfit.</p>
    </section>

    <section className="product-case-section" aria-labelledby="cottoncopy-design">
      <h2 id="cottoncopy-design">From camera to outfit</h2>
      <div className="case-context-grid cottoncopy-decisions">
        <article>
          <h3>Review before filing</h3>
          <p>The camera lets you retake a photo before processing. Photos also accepts a batch. You can review the cutouts together and file the good ones, then fix or retry an individual piece. Categories are optional, so choosing where a garment belongs never blocks saving it.</p>
        </article>
        <article>
          <h3>Snap in the closet, move freely in an outfit</h3>
          <p>In a category, each garment snaps to the centre so its colour and actions are easy to find. On the outfit canvas, garments stay where you place them. You can rotate, resize and overlap pieces to see how they sit together.</p>
        </article>
        <article>
          <h3>Record what you wore</h3>
          <p>A saved outfit can be marked as worn once per local calendar day. The last-worn date sits with the outfit, earlier dates sit in History, and Undo removes today’s entry if you tapped by mistake.</p>
        </article>
      </div>
      <div className="project-detail-images" role="group" aria-label="CottonCopy screens with sample data">
        {project.images.map((image, index) => <figure className="product-case-image" key={image}>
          <ImageSlot src={image} label={project.imageLabels?.[index] ?? `CottonCopy screen ${index + 1}`} tone={index === 0 ? 'stone' : 'sand'} />
          <figcaption>{index === 0 ? 'A sample closet grouped by category' : 'A saved outfit with its wear history controls'}</figcaption>
        </figure>)}
      </div>
      <p className="project-photo-credits">
        Sample photos by Elkágyé (<a href="https://commons.wikimedia.org/wiki/File:Sweater_knitted_on_V-bed_flat_machine.jpg">sweater</a>) and Manda.L.Isch (<a href="https://commons.wikimedia.org/wiki/File:Denimjeans2.JPG">jeans</a>).
        {' '}The photos were cut out, resized, and outlined. The adaptations are licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </p>
    </section>

    <section className="product-case-section" aria-labelledby="cottoncopy-processing">
      <h2 id="cottoncopy-processing">Processing and storage on the phone</h2>
      <p>I built the app in React Native with Expo and TypeScript. A bundled U²-NetP model runs in ONNX Runtime inside a local WebView. It removes the background on the phone, with erase and restore brushes for areas the model gets wrong. The reviewed cutout is saved as a transparent PNG. Garment photos stay on the device during processing and storage.</p>
      <p>The import queue saves its progress as it processes one photo at a time. You can keep browsing during an import. If the phone suspends the app, pending work can resume from saved drafts when it reopens. Saved PNGs live in the app’s documents directory. Closet records use stable filenames so they can still find the photos after reopening.</p>
    </section>

    <section className="product-case-section" aria-labelledby="cottoncopy-backup">
      <h2 id="cottoncopy-backup">Back up and restore the closet</h2>
      <p>To move the closet to another device, you can export the PNGs, categories, outfit placements and wear history in one file. You choose where to save it. On restore, the app validates the contents and shows what the backup would replace. It stages the new photos before changing the closet, so a bad file or failed write leaves the current collection in place.</p>
    </section>

    <section className="product-case-section" aria-labelledby="cottoncopy-iteration">
      <h2 id="cottoncopy-iteration">Rebuilding the category swipe</h2>
      <p>During iPhone testing, swiping between clothes could fail. Adjusting the gesture math didn’t resolve it in a follow-up. I replaced the custom pan handler with React Native’s horizontal list and scroll snapping. The centred item now follows the scroll position, so its count, colour and actions stay together.</p>
      <p>I checked repeated drags and flicks starting on the garment in Chromium and built the iOS and Android bundles. The new gesture still needs a retest on an iPhone.</p>
    </section>
  </div>;
}

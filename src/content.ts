/** Edit this file to update the portfolio. Image paths may be local (/images/...) or HTTPS URLs. */
export const profile = {
  name: 'Ogundiji Tiwalope',
  firstLine: 'Ogundiji',
  secondLine: 'Tiwalope',
  brand: 'Overly',
  role: 'Front End Developer',
  email: 'tiwaogundiji@gmail.com',
  githubUrl: 'https://github.com/overlytiwa',
  location: 'Lagos, Nigeria',
  timeZone: 'Africa/Lagos',
  bio: 'I’m a Nigerian front end developer and creative based in Lagos, working globally. With a background in computer science, I approach design beyond aesthetics. Form follows meaning.',
  philosophy: 'My work centers on minimalism because clarity produces stronger experiences. I remove what distracts so the core message is felt, not just seen.',
  network: 'When projects need to scale, I draw on a trusted network I’ve built over 5 years.',
  portrait: '/images/tiwalope-portrait.jpg',
  services: ['Creative Direction', 'Brand design', 'Digital and UI design', 'Campaign and AI content'],
  signature: [
    { title: 'Projection', image: '/images/projection.jpg', labelTone: 'light' },
    { title: 'Semantics', image: '/images/semantics.jpg', labelTone: 'dark' },
    { title: 'Perfectionism', image: '/images/perfectionism.jpg', labelTone: 'light' },
  ],
};

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  coverImage: string;
  images: [string, string];
  imageLabels?: [string, string];
  featured?: boolean;
  tone: 'sand' | 'stone' | 'sage';
  caseStudy?: 'adune-home' | 'miolad-hotels' | 'lasgidi' | 'disc-archive' | 'polaroid' | 'listening-shelf' | 'derazee' | 'overly' | 'sourcefield';
  websiteUrl?: string;
  previewAnchor?: string;
}

export const projects: Project[] = [
  { slug: 'overly', title: 'Overly', featured: true, category: 'Product design / Web development', year: '2026', description: 'A short-link workspace with editable destinations, link controls, and redirect reporting. Built with Angular and Cloudflare.', coverImage: '/projects/overly/cover.svg', images: ['', ''], tone: 'sand', caseStudy: 'overly', websiteUrl: 'https://overly.cc/', previewAnchor: 'overly-preview' },
  {
    slug: 'cottoncopy',
    title: 'CottonCopy',
    featured: true,
    category: 'Mobile app / Product design',
    year: '2026',
    description: 'A mobile closet for photographing clothes, building outfits, and tracking what you wear. Photo cutouts run on your device.',
    coverImage: '/projects/cottoncopy/cover.webp',
    images: ['/projects/cottoncopy/closet.webp', '/projects/cottoncopy/outfit.webp'],
    imageLabels: ['CottonCopy closet with a sweater and jeans filed by category', 'A saved outfit with its wear history and Wear today button'],
    tone: 'sand',
  },
  { slug: 'sourcefield', title: 'Sourcefield', category: 'Desktop app / Interactive development', year: '2026', description: 'A desktop code-map tool and companion website with an interactive sample, documentation, and platform-specific downloads.', coverImage: '/projects/sourcefield/cover.svg', images: ['', ''], tone: 'stone', caseStudy: 'sourcefield', websiteUrl: 'https://sourcefield-web.vercel.app/', previewAnchor: 'sourcefield-preview' },
  { slug: 'derazee', title: 'Derazee', category: 'Web design / Front-end development', year: '2026', description: 'A responsive website for an Osogbo nonprofit, presenting its programs and contact routes for donations, volunteering, and partnerships.', coverImage: '/projects/derazee/cover.svg', images: ['', ''], tone: 'sage', caseStudy: 'derazee', websiteUrl: 'https://www.derazee.com.ng/', previewAnchor: 'derazee-preview' },
  { slug: 'lasgidi', title: 'Lasgidi', category: 'Web design / Front-end development', year: '2026', description: 'A visual Lagos guide with destination pages, season views, architecture, and responsive navigation.', coverImage: '/projects/lasgidi/cover.svg', images: ['', ''], tone: 'stone', caseStudy: 'lasgidi', websiteUrl: 'https://lasgidi-blush.vercel.app/', previewAnchor: 'lasgidi-preview' },
  { slug: 'disc-archive', title: 'The Disc Archive', category: 'Creative development / 3D web', year: '2026', description: 'An independent archive of seventeen Kanye West releases, navigated through 3D discs and individual album pages.', coverImage: '/projects/disc-archive/cover.svg', images: ['', ''], tone: 'sand', caseStudy: 'disc-archive', websiteUrl: 'https://kw-seven.vercel.app/', previewAnchor: 'disc-archive-preview' },
  { slug: 'polaroid', title: 'Polaroid', category: 'Web app / Creative development', year: '2026', description: 'A browser camera and scrapbook editor with local photo storage, live treatments, editable layouts, and image export.', coverImage: '/projects/polaroid/cover.svg', images: ['', ''], tone: 'sand', caseStudy: 'polaroid', websiteUrl: 'https://polaroid.overly.cc/', previewAnchor: 'polaroid-preview' },
  { slug: 'listening-shelf', title: 'The Listening Shelf', category: 'Creative development / Interactive web', year: '2026', description: 'A personal collection of 37 albums and EPs presented as an interactive shelf of sleeves with album details and listening links.', coverImage: '/projects/listening-shelf/cover.webp', images: ['', ''], tone: 'sand', caseStudy: 'listening-shelf', websiteUrl: 'https://the-listening-shelf.vercel.app/', previewAnchor: 'listening-shelf-preview' },
];

export const featuredProjects = projects.filter(project => project.featured);
export const archivedProjects = projects.filter(project => !project.featured);

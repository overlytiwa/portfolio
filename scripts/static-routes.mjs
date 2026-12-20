import { mkdir, readFile, writeFile } from 'node:fs/promises';
const html = await readFile('dist/index.html', 'utf8');
const titles = JSON.parse(await readFile('src/page-titles.json', 'utf8'));
for (const route of ['archive', 'about', 'work/overly', 'work/cottoncopy', 'work/sourcefield', 'work/derazee', 'work/lasgidi', 'work/disc-archive', 'work/polaroid', 'work/listening-shelf', 'research', 'research/001', 'side-quests', 'side-quests/s-remote', 'side-quests/ciao', 'side-quests/packrat', 'side-quests/sourcefield']) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, html.replace(/<title>.*?<\/title>/, `<title>${titles[`/${route}`] ?? 'Tiwa'}</title>`));
}
await writeFile('dist/404.html', html);

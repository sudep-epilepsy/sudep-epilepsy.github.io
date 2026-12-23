import { copyFile, mkdir, writeFile } from 'node:fs/promises';
const routes = ['', 'news', 'about', 'research', 'work', 'organizations', 'pi', ...['risk','mechanism','monitoring','prevention'].map(x => `research/${x}`)];
for (const prefix of ['', 'en']) for (const route of routes) {
  const path = [prefix, route].filter(Boolean).join('/');
  if (!path) continue;
  await mkdir(`dist/${path}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${path}/index.html`);
}
await writeFile('dist/.nojekyll', '');
await copyFile('dist/index.html', 'dist/404.html');

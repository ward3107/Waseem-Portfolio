import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import { relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const outputDirectory = fileURLToPath(new URL('../dist/', import.meta.url));
const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const entries = await readdir(outputDirectory, { recursive: true, withFileTypes: true });
const rewrites = new Map();

function cloudflarePath(source) {
  return source.replaceAll('(.*)', '*').replace(/:\w+\*/g, '*');
}

// Map directory indexes explicitly so both URL forms retain their existing behavior.
for (const entry of entries) {
  if (!entry.isFile() || entry.name !== 'index.html') continue;

  const directory = relative(outputDirectory, entry.parentPath).split(sep).join('/');
  const route = directory ? `/${directory}` : '';
  const index = `${route}/index.html`;
  rewrites.set(`${route}/`, index);
  if (route) rewrites.set(route, index);
}

for (const { source, destination } of vercel.rewrites) {
  if (source === '/admin/:path*') {
    // Workers Assets rejects wildcard rewrites to index.html.
    const adminShell = '/admin-shell.html';
    await copyFile(outputDirectory + destination.slice(1), outputDirectory + adminShell.slice(1));
    rewrites.set(cloudflarePath(source), adminShell);
  } else {
    rewrites.set(cloudflarePath(source), destination);
  }
}

const redirects = [...rewrites].map(([source, destination]) => `${source} ${destination} 200`);
const headers = vercel.headers.map(({ source, headers: rules }) => [
  cloudflarePath(source),
  ...rules.map(({ key, value }) => `  ${key}: ${value}`),
].join('\n'));

await Promise.all([
  writeFile(new URL('../dist/_redirects', import.meta.url), redirects.join('\n') + '\n'),
  writeFile(new URL('../dist/_headers', import.meta.url), headers.join('\n\n') + '\n'),
]);

import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distHtmlPath = resolve(root, 'dist/index.html');
const ssrEntryPath = resolve(root, 'dist-server/entry-server.js');

const template = await readFile(distHtmlPath, 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

const finalHtml = template.replace('<!--app-html-->', appHtml);
await writeFile(distHtmlPath, finalHtml, 'utf-8');
await rm(resolve(root, 'dist-server'), { recursive: true, force: true });

console.log(`Pre-rendered dist/index.html (${appHtml.length} chars of semantic HTML).`);

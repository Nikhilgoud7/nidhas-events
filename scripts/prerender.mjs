import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = resolve(root, 'dist');
const distHtmlPath = resolve(distDir, 'index.html');
const ssrEntryPath = resolve(root, 'dist-server/entry-server.js');
const legalDataPath = resolve(root, 'dist-server/entry-server.js');

const SITE_URL = 'https://nidhas-events.vercel.app';

const ROUTES = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'NIDHAS Events — Hyderabad | Your Moments, Our Magic.',
    description:
      'NIDHAS Events is a Hyderabad-based event management and staffing team supporting organizers, brands, and businesses with trained volunteers, manpower coordination, and practical on-ground support.',
  },
  {
    path: '/privacy-policy',
    outFile: 'privacy-policy/index.html',
    title: 'Privacy Policy | NIDHAS Events — Hyderabad',
    description:
      'Privacy notice for NIDHAS Events explaining how enquiry data is handled under India’s Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.',
  },
  {
    path: '/terms',
    outFile: 'terms/index.html',
    title: 'Terms & Conditions | NIDHAS Events — Hyderabad',
    description:
      'Service terms covering quotes, bookings, payment schedule, overtime, staff welfare, safe workplace rules, liability limits, and Hyderabad jurisdiction.',
  },
  {
    path: '/cancellation-refund',
    outFile: 'cancellation-refund/index.html',
    title: 'Cancellation & Refund Policy | NIDHAS Events — Hyderabad',
    description:
      'Clear 48-hour cancellation notice, advance refund rules, and written cancellation process for NIDHAS Events bookings.',
  },
  {
    path: '/copyright-trademark',
    outFile: 'copyright-trademark/index.html',
    title: 'Copyright & Trademark | NIDHAS Events — Hyderabad',
    description:
      'Ownership notice covering NIDHAS Events original website copy, lotus emblem, design, and third-party client names and logos.',
  },
  {
    path: '/disclaimer',
    outFile: 'disclaimer/index.html',
    title: 'Disclaimer | NIDHAS Events — Hyderabad',
    description:
      'Important disclaimer clarifying that past events listed do not imply endorsement by any client or government body, plus service notes.',
  },
  {
    path: '/cookie-policy',
    outFile: 'cookie-policy/index.html',
    title: 'Cookie Policy | NIDHAS Events — Hyderabad',
    description:
      'Honest audit of cookies, browser storage, and third-party requests used on the NIDHAS Events website.',
  },
  {
    path: '/grievance',
    outFile: 'grievance/index.html',
    title: 'Grievance & Data Requests | NIDHAS Events — Hyderabad',
    description:
      'Contact Siddharth for privacy, DPDP data access/correction/erasure requests, consent withdrawal, or service grievances.',
  },
];

void legalDataPath;

function escapeAttr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

const template = await readFile(distHtmlPath, 'utf-8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

const { render } = await import(pathToFileURL(ssrEntryPath).href);

for (const route of ROUTES) {
  const appHtml = render(route.path);
  const canonicalUrl = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const safeTitle = escapeAttr(route.title);
  const safeDesc = escapeAttr(route.description);

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    )
    .replace('<!--app-html-->', appHtml);

  const outPath = resolve(distDir, route.outFile);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, html, 'utf-8');
  console.log(`Pre-rendered ${route.outFile} (${appHtml.length} chars).`);
}

await rm(resolve(root, 'dist-server'), { recursive: true, force: true });

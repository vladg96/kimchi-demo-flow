import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(repo, 'site');
const documents = [
  'index.html',
  'se-onboarding-v1.html',
  'se-certification-v1.html',
  'demo-flow-v1.html',
  'kimchi-pitch-short-long.html',
];
const required = [
  ...documents,
  'kimchi-feature-map-sales.md',
  'kimchi-demo-facilitator.md',
  'se-discovery-questions.md',
];
const failures = [];
let checkedLinks = 0;
let checkedScripts = 0;

for (const name of required) {
  if (!existsSync(resolve(site, name))) failures.push(`Missing required file: ${name}`);
}

for (const name of documents) {
  const file = resolve(site, name);
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');

  if (!html.includes('src="data:image/png;base64,')) {
    failures.push(`${name}: Kimchi logo must be embedded for standalone hosting`);
  }
  if (html.includes('src="kimchi-logo-primary.png"')) {
    failures.push(`${name}: external logo reference still present`);
  }

  for (const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    try {
      new Function(match[1]);
      checkedScripts += 1;
    } catch (error) {
      failures.push(`${name}: inline JavaScript does not parse (${error.message})`);
    }
  }

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = match[1];
    if (!raw || /^(?:https?:|data:|mailto:|tel:|javascript:|#)/.test(raw)) continue;
    const localPath = raw.split(/[?#]/)[0];
    if (!localPath) continue;
    const target = resolve(dirname(file), localPath);
    const insideSite = target === site || target.startsWith(site + sep);
    checkedLinks += 1;
    if (!insideSite) {
      failures.push(`${name}: local reference escapes published site: ${raw}`);
    } else if (!existsSync(target) || !statSync(target).isFile()) {
      failures.push(`${name}: missing local reference: ${raw}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`Verified ${documents.length} HTML documents, ${checkedScripts} inline scripts and ${checkedLinks} local references in ${relative(repo, site)}.`);

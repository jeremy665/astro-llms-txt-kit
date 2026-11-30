import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import astroLlmsTxtKit, { renderLlmsTxt } from './index.js';

test('renderLlmsTxt outputs spec-compliant markdown with resolved URLs', () => {
  const md = renderLlmsTxt({
    title: 'Example Docs',
    summary: 'Fast static web tools.',
    siteUrl: 'https://example.com/',
    sections: [
      { heading: 'Core Pages', links: [{ title: 'Pricing', url: '/pricing', description: 'Transparent plans' }] },
    ],
  });
  assert.match(md, /^# Example Docs\n/);
  assert.match(md, /> Fast static web tools\./);
  assert.match(md, /- \[Pricing\]\(https:\/\/example\.com\/pricing\): Transparent plans/);
});

test('Astro integration hook writes llms.txt to build output directory', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'astro-llms-'));
  const integration = astroLlmsTxtKit({ title: 'Demo Site', sections: [{ heading: 'Docs', links: [{ title: 'Home', url: '/' }] }] });
  integration.hooks['astro:config:done']({ config: { site: 'https://demo.example' } });
  integration.hooks['astro:build:done']({ dir: pathToFileURL(tmp) });
  const written = fs.readFileSync(path.join(tmp, 'llms.txt'), 'utf8');
  assert.match(written, /https:\/\/demo\.example\//);
  fs.rmSync(tmp, { recursive: true, force: true });
});

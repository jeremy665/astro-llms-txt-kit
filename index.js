import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Format an llms.txt document per the llmstxt.org specification.
 * @param {object} config
 * @param {string} config.title - Site or product title
 * @param {string} [config.summary] - One-paragraph factual description
 * @param {string} [config.siteUrl] - Canonical base URL (e.g. "https://example.com")
 * @param {Array<{heading: string, links: Array<{title: string, url: string, description?: string}>}>} [config.sections]
 * @returns {string}
 */
export function renderLlmsTxt({ title, summary = '', siteUrl = '', sections = [] }) {
  if (!title || typeof title !== 'string') {
    throw new Error('astro-llms-txt-kit: title is required');
  }
  const base = siteUrl ? siteUrl.replace(/\/+$/, '') : '';
  const resolveUrl = (u) => (/^https?:\/\//i.test(u) ? u : `${base}${u.startsWith('/') ? u : '/' + u}`);
  const lines = [`# ${title.trim()}`, ''];
  if (summary && summary.trim()) {
    lines.push(`> ${summary.trim().replace(/\s+/g, ' ')}`, '');
  }
  for (const sec of sections) {
    if (!sec || !sec.heading || !Array.isArray(sec.links) || sec.links.length === 0) continue;
    lines.push(`## ${sec.heading.trim()}`, '');
    for (const item of sec.links) {
      if (!item || !item.title || !item.url) continue;
      const fullUrl = resolveUrl(item.url);
      const desc = item.description ? `: ${item.description.trim()}` : '';
      lines.push(`- [${item.title.trim()}](${fullUrl})${desc}`);
    }
    lines.push('');
  }
  return lines.join('\n').trimEnd() + '\n';
}

/**
 * Astro integration that emits /llms.txt into dist/ on astro:build:done.
 * @param {object} options
 * @param {string} options.title
 * @param {string} [options.summary]
 * @param {string} [options.siteUrl]
 * @param {string} [options.filename="llms.txt"]
 * @param {Array<{heading: string, links: Array<{title: string, url: string, description?: string}>}>} [options.sections]
 */
export default function astroLlmsTxtKit(options) {
  const filename = options?.filename || 'llms.txt';
  let resolvedSite = options?.siteUrl || '';
  return {
    name: 'astro-llms-txt-kit',
    hooks: {
      'astro:config:done': ({ config }) => {
        if (!resolvedSite && config?.site) {
          resolvedSite = String(config.site);
        }
      },
      'astro:build:done': ({ dir, logger }) => {
        const outDir = typeof dir === 'string' ? dir : fileURLToPath(dir);
        const content = renderLlmsTxt({ ...options, siteUrl: resolvedSite });
        const outFile = path.join(outDir, filename);
        fs.mkdirSync(path.dirname(outFile), { recursive: true });
        fs.writeFileSync(outFile, content, 'utf8');
        logger?.info?.(`Generated /${filename} (${content.length} bytes)`);
      },
    },
  };
}

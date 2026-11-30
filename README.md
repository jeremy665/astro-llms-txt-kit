# astro-llms-txt-kit

Zero-dependency [Astro](https://astro.build) integration that generates a clean, spec-compliant `/llms.txt` file during `astro build` so AI search engines and coding agents can read your site architecture cleanly.

Maintained by the team behind [The SEO Agent](https://www.theseoagent.ai).

## Install

```bash
npm install astro-llms-txt-kit
```

## Usage

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import astroLlmsTxtKit from 'astro-llms-txt-kit';

export default defineConfig({
  site: 'https://example.com',
  integrations: [
    astroLlmsTxtKit({
      title: 'Example Site',
      summary: 'Concise factual summary of what your site does.',
      sections: [
        {
          heading: 'Core Pages',
          links: [
            { title: 'Home', url: '/', description: 'Product overview' },
            { title: 'Docs', url: '/docs', description: 'API and setup guides' },
          ],
        },
      ],
    }),
  ],
});
```

You can also call `renderLlmsTxt(config)` directly outside Astro (Workers, Next.js, build scripts).

## License

MIT

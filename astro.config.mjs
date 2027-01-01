// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import { externalLinks } from './src/lib/external-links';
import { calloutDirective } from './src/lib/callout';
import { modifiedTime } from './src/lib/modified-time';

import { satteri } from '@astrojs/markdown-satteri';
import expressiveCode from 'satteri-expressive-code';
import { satteriKatex } from 'satteri-katex';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';

// https://astro.build/config
export default defineConfig({

  // site config for CI/CD
  site: "https://fermicus.github.io",

  // google fonts
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Geist",
      cssVariable: "--font-geist",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      fallbacks: ["monospace"],
    },
  ],

  // satteri and markdown settings
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true },
      mdastPlugins: [modifiedTime, externalLinks, calloutDirective, satteriKatex()],
      hastPlugins: [
        expressiveCode({
          themes: ["vitesse-dark"],
          plugins: [pluginLineNumbers(), pluginCollapsibleSections()],
          defaultProps: {
            showLineNumbers: true,
            overridesByLang: {
              "bash,sh,shell,zsh,text": { showLineNumbers: false },
            },
          },
          styleOverrides: {
            borderRadius: "0",
            borderColor: "rgba(255, 255, 255, 0.15)",
            codeFontSize: "0.86rem",
            codeFontFamily: "var(--font-geist-mono), monospace",
          },
        }),
      ],
    }),
  },
});

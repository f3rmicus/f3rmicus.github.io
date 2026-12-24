// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

import { externalLinks } from './src/lib/external-links';

// https://astro.build/config
export default defineConfig({

    // site config for CI/CD
    site: "https://f3rmicus.github.io",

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
        processor: satteri({
            mdastPlugins: [externalLinks],
        })
    }
});

// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import { externalLinks } from './src/lib/external-links';

import { satteri } from '@astrojs/markdown-satteri';
import expressiveCode from 'satteri-expressive-code';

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
        syntaxHighlight: false,
        processor: satteri({
            mdastPlugins: [externalLinks],
            hastPlugins: [
                expressiveCode({
                    themes: ["vitesse-dark"],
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

import { fileURLToPath, URL } from 'node:url';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify';
const MDI_ICONSET = 'vuetify/iconsets/mdi';
export default defineConfig({
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    plugins: [
        vue({
            template: { transformAssetUrls },
        }),
        vuetify({ autoImport: true }),
        dts({
            outDirs: 'dist',
            processor: 'vue',
            insertTypesEntry: true,
            tsconfigPath: './tsconfig.app.json',
            // helpers: index.d.ts and the components' typings import RulesMixin, interfaces and Rule.
            include: [
                'src/components/*.vue',
                'src/components/**/*.vue',
                'src/*.ts',
                'src/plugins/*.ts',
                'src/helpers/*.ts',
            ],
        }),
    ],
    build: {
        minify: 'esbuild',
        lib: {
            entry: resolve(__dirname, 'src/index.ts'),
            name: 'GsComponents',
            fileName: (format) => `gs-components.${format}.js`,
        },
        rollupOptions: {
            treeshake: true,
            // Every vuetify import, not only the bare package: auto-import pulls components from
            // vuetify/components and their styles from vuetify/lib. Bundling them gives the library its
            // own overlay stack, so its menus open behind the app's dialogs. The mdi icon set stays
            // bundled: Vuetify's browser build has no global for it, so the UMD build could not load it.
            external: (id) => id === 'vue' || id === '@mdi/font' || (/^vuetify(\/|$)/.test(id) && id !== MDI_ICONSET),
            output: {
                // Vuetify's browser build puts its components and directives on the Vuetify global.
                // Rollup also passes the bundle's own name through here: anything else keeps its name.
                // Rollup handles `undefined` that way, though its type asks for a string.
                globals: ((id) => {
                    if (id === 'vue')
                        return 'Vue';
                    if (id.startsWith('vuetify/components'))
                        return 'Vuetify.components';
                    if (id === 'vuetify/directives')
                        return 'Vuetify.directives';
                    if (/^vuetify(\/|$)/.test(id))
                        return 'Vuetify';
                    return undefined;
                }),
            },
        },
    },
});

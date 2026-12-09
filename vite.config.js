import { fileURLToPath, URL } from 'node:url';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify';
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
            include: ['src/components/*.vue', 'src/components/**/*.vue', 'src/*.ts', 'src/plugins/*.ts'],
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
            // Every vuetify subpath too, or `vuetify/components` is bundled with its own overlay stack, and menus
            // and dialogs of the app then no longer stack with a GsSideSheet.
            external: [/^vuetify(\/.*)?$/, 'vue', '@mdi/font'],
            output: {
                // The UMD build reads Vuetify from its `Vuetify` global, where every component subpath is `components`.
                globals: (id) => {
                    if (id.startsWith('vuetify/components'))
                        return 'Vuetify.components';
                    if (id === 'vuetify/directives')
                        return 'Vuetify.directives';
                    return id === 'vue' ? 'Vue' : 'Vuetify';
                },
            },
        },
    },
});

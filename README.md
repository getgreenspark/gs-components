# gs-components

A reusable component library for Vue 3, built with TypeScript. Designed to provide a consistent UI/UX for Greenspark
projects.

## Installation

```sh
npm install @getgreenspark/gs-components
```

or using yarn:

```sh
yarn add @getgreenspark/gs-components
```

## Usage

### Global Registration

You can register all components globally in your Vue app:

```ts
import { createApp } from 'vue'
import App from './App.vue'

import gsComponents from '@getgreenspark/gs-components'
import '@getgreenspark/gs-components/gs-components.css'

const app = createApp(App)
app.use(gsComponents)
app.mount('#app')
```

### Importing Individual Components

To reduce bundle size, import only the components you need:

```vue
<script lang="ts">
import { GsButton } from '@getgreenspark/gs-components'
</script>

<template>
  <GsButton>Click Me</GsButton>
</template>
```

## Components

| Component        | Description                                                   |
| ---------------- | ------------------------------------------------------------- |
| `GsButton`       | A customizable button component                               |
| `GsCopyButton`   | Copies text to the clipboard and confirms with a check        |
| `GsCodeBlock`    | Read-only code snippet with a title and a copy button         |
| `GsColorPicker`  | Colour field that opens a picker menu, with `v-model`         |
| `GsSelect`       | Compact 40px select for filter rows (wraps v-select)          |
| `GsFilter`       | Segmented filter bar with icons and variants                  |
| `GsMediaCard`    | Card with an image band, title, body and footer slots         |
| `GsAmountPicker` | Segmented preset amounts with an "Other" number field         |
| `GsSideSheet`    | Right-hand modal panel with a scrim, focus trap and `v-model` |
| `GsEmptyState`   | Centred title, text and actions for a list with nothing in it |

`GsSideSheet` is a right-anchored Vuetify `v-dialog`, so Vuetify handles its focus trap, Escape, page scroll lock and stacking. It can be opened from a dialog, and menus and dialogs opened from it render above it. The sheet emits `update:modelValue`, `close`, `after-enter` and `after-leave` (once the slide-in or slide-out has ended). The footer wrapper (and `GsEmptyState`'s illustration and actions wrappers) is left out when its slot renders nothing, such as a `v-if="false"` child; a slot whose content is a component always counts as present, so put the `v-if` on the `<template #footer>` to hide it. `role` and `aria-*` attributes go to the dialog root, the element with the dialog role, and override the sheet's own name. All other extra attributes (`data-testid`, `id`, `style`, listeners) go on the visible panel, and `class` and `content-class` are added to the panel's own class.

Every `vuetify/*` import is external, so the library uses the app's own Vuetify: the app must install `vuetify` (peer `^3.8.9`) and import `vuetify/styles`, and the library's CSS carries only its own `gs-*` styles.

The plugin does not install Vuetify: install your own with `app.use(vuetify)`, before or after `app.use(GsComponents)`.

Known limits of `GsSideSheet`:

- It takes only its own props: `v-dialog` props such as `persistent` are passed through as attributes onto the panel and have no effect.
- When one sheet closes and another opens in the same tick, focus returns to the first sheet's opener, not into the new sheet.
- The close button's default label is the `close` translation key, which the app's translations must define, or pass `close-label`.
- It reads `document` during setup, so it does not render on the server.
- In the UMD build loaded from a `<script>` tag, `vuetify/iconsets/mdi` maps to the `Vuetify` global, which has no icon set, so alias and `mdi-*` icons do not render. The ES build is not affected.

More components and documentation coming soon.

## Development

```sh
git clone https://github.com/getgreenspark/gs-components.git
cd gs-components
npm install
npm run dev
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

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

The app installs its own Vuetify (peer `^3.8.9`) and imports `vuetify/styles`; see [Global Registration](#global-registration).

**Breaking change in 2.0.0:** the plugin no longer installs Vuetify. An app that relied on `app.use(gsComponents)` to set
Vuetify up must now create its own instance with `createVuetify()` and install it with `app.use(vuetify)`, before or after `app.use(gsComponents)`.
That Vuetify must also provide what the library's components use: the class-based `mdi` icon set (`vuetify/iconsets/mdi`,
not `mdi-svg`) with the `@mdi/font` CSS, for icon names such as `mdi-close`, and a theme colour `green` (`#3B755F`).

Other changes in 2.0.0 that can affect an app:

- The plugin no longer installs `VueTolgee` either. The components translate their own strings with the library's
  own Tolgee instance, so an app's own `app.use(VueTolgee, …)` keeps its instance whatever the install order. An app
  that used the Tolgee the plugin installed (`useTranslate`, `$t`, `<T>`) must install its own.
- `GsTooltip` with an `activator` slot no longer opens on a mouse click, and the click reaches the activator and the
  elements around it. Hover and focus open it as before; a touch or pen tap on an activator that is not a button, link
  or form control shows and hides it.
- Every `GsActionCard` that is not `disabled` is in the tab order, and Enter and Space click it, as for a button. The
  `click` event still carries a `MouseEvent`.
- `GsPresetInput`'s cards are one radio group: Tab reaches the checked card, arrow keys move between the cards, and
  Space or Enter checks one. Its "Set your own" card has the `radio` role, no longer `button`.

## Usage

### Global Registration

You can register all components globally in your Vue app:

```ts
import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import App from './App.vue'

import gsComponents from '@getgreenspark/gs-components'
import '@getgreenspark/gs-components/gs-components.css'

const app = createApp(App)
// The app's own Vuetify; the plugin does not install it. The library needs the class-based mdi icons
// and a `green` theme colour.
app.use(
  createVuetify({
    icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
    theme: {
      defaultTheme: 'greenspark',
      themes: { greenspark: { dark: false, colors: { green: '#3B755F' } } },
    },
  }),
)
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
| `GsOverflowMenu` | "More actions" dots button with a keyboard-accessible menu    |
| `GsListItem`     | Bordered row: icon, title with a tag, meta lines, trailing    |
| `GsActionCard`   | Clickable card shell, `outlined` or `tile`, keyboard-operable |
| `GsLayoutCard`   | Page panel with a title, description, actions and footer      |
| `GsTag`          | Small label; status pills use the status colours below        |

`GsSideSheet` is a right-anchored Vuetify `v-dialog`, so Vuetify handles its focus trap, Escape, page scroll lock and stacking. It can be opened from a dialog, and menus and dialogs opened from it render above it. The sheet emits `update:modelValue` and `after-leave` (once the slide-out has ended). Its body unmounts once the sheet has closed, so work that must outlive the sheet, such as a pop-up a control in it opened, belongs in the app's own state, outside the sheet. The library does not hide anything the app draws over its overlays, such as a chat launcher: the app hides it while a sheet is open. The footer wrapper (and `GsEmptyState`'s illustration and actions wrappers) is left out when its slot renders nothing, such as a `v-if="false"` child; a slot whose content is a component always counts as present, so put the `v-if` on the `<template #footer>` to hide it. `role` and `aria-*` attributes go to the dialog root, the element with the dialog role, and override the sheet's own name. All other extra attributes (`data-testid`, `id`, `style`, listeners) go on the visible panel, and `class` and `content-class` are added to the panel's own class.

Every `vuetify/*` import is external, so the library uses the app's own Vuetify: the app must install `vuetify` (peer `^3.8.9`) and import `vuetify/styles`, and the library's CSS carries only its own `gs-*` styles.

Known limits of `GsSideSheet`:

- It takes only its own props: `v-dialog` props such as `persistent` are passed through as attributes onto the panel and have no effect.
- Keep the sheet in the page and open it with `v-model`. Safari does not focus a clicked button, so a sheet mounted already open (`v-if`) some time after the click, such as once data has loaded, cannot give focus back to that button.
- The close button's default label is the library's own `close` string; pass `close-label` for another.
- It reads `document` during setup, so it does not render on the server.

`GsTag` status pills: pass `status` `active` (running), `error` (an error the user must act on, such as Re-authenticate) or `inactive` (paused, disabled, ended). It sets the colour, the pill shape and bold text together, so a status looks the same everywhere, and it takes the place of `background-color`. `size="small"` draws a 12px tag for a note inside a tile, such as "1 connected".

`GsOverflowMenu` takes `items` (`GsOverflowMenuItem`: `{ key, label, description?, icon?, danger?, copyText? }`) and a required `label`, the accessible name of the button and the menu. Choosing an item closes the menu, returns focus to the button and emits `select(key)`. An item with `copyText` copies that text instead: it says Copied (or Copy failed) in place for two seconds, the menu stays open, and it emits `copied(key)` or `copy-error(key, reason)`. A line goes above each run of `danger` items that follows other items. Enter and Space click the focused item; arrow keys, Home and End move between items, as in `GsActionButton`'s list; Escape closes. `variant` is `plain` (36px, for rows) or `outlined` (48px, beside other buttons). Extra attributes such as `data-testid` go on the button, and each item carries `data-key`.

`GsListItem` holds no logic: an `icon` in a soft green circle (or the `leading` slot), the `title` (or the `title` slot), a `tag` slot beside it, meta lines in the default slot, and a `trailing` slot for pills, switches and a menu. The leading, meta and trailing wrappers are left out when their slot renders nothing, as for `GsSideSheet`'s footer. The root is `position: relative`, so a button in the `title` slot can stretch its click area over the row with `::after`. The tag and trailing slots, and links, buttons and tooltips in the meta lines, sit above that area and keep their own clicks. `interactive` turns the border green on hover.

`GsActionCard` is a `role="button"` card that is in the tab order and acts on Enter and Space. `variant="tile"` draws an off-white tile with the app's 8px corners whose border alone turns green on hover; `tone="danger"` draws its border red.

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

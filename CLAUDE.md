# gs-components agent guide

`@getgreenspark/gs-components` is Greenspark's shared Vue 3 + Vuetify 3 component library. It is published
from `dist/`, which is committed, so a change to `src/` ships only after `npm run build-only` has rebuilt it.

The library has more than one consumer. Today these are the merchant dashboard (`getgreenspark/frontend`)
and `getgreenspark/public-page-editor`. Find each checkout by its `origin` remote, not by its folder name.
A component must work for any app that installs the package, not only for the app whose screen it was
built for.

## Commands

- Unit tests: `npx vitest run --project unit` (specs live in `src/components/__tests__/`).
- Type-check: `npm run type-check`. Lint: `npm run lint`. Format: `npm run format`.
- Build `dist/`: `npm run build-only`. Storybook: `npm run storybook`, or `npm run build-storybook`.

## Library boundary rules

These rules apply to new and changed code. Code that already breaks one is not a reason to break it again.

1. **No knowledge of a host app or a third-party widget.** Do not select, style, hide, or script elements
   that belong to an app or to a widget an app loads: its classes, ids, or globals (for example a chat
   launcher's `.crisp-client`, or `window.$crisp`). That style or script belongs in the app.
2. **No props or behaviour built for one consumer's workflow.** A prop, slot, or default behaviour must
   describe a need any consumer could have, in UI terms. When one app's flow needs something the
   component cannot express that way (a pop-up whose work outlives the component, a third-party
   integration), the app solves it in its own code: a store, a composable, or a component mounted
   elsewhere. A comment or README line that names one app's screen or integration as the reason for a
   prop is a sign that this rule is broken.
3. **No global side effects.** Do not add listeners on `document` or `window` at module load. Add them
   while a component instance needs them (for example while a menu is open) and remove them in the same
   instance. Do not install a plugin, a second instance of a framework, or global state from the library.
   Unscoped CSS is allowed only for markup Vuetify teleports out of the component; prefix every such
   selector with the component's own class, and use `!important` only to beat a Vuetify inline style.
4. **No reliance on Vuetify internals.** Use Vuetify's documented props, slots, events, and exposed
   methods. Do not select Vuetify's internal classes (`.v-overlay--active`, `.v-menu`, `.v-overlay__content`),
   read its private fields, or wait on its internal timers with chained `setTimeout`s. When a component
   needs one of these, the comment says which documented API is missing, and a spec covers the behaviour.
5. **Reuse what the library already has.** Before adding behaviour, grep `src/components/` for a
   component that already does it: `GsCopyButton` copies to the clipboard, and `GsActionButton` is a
   `v-menu` with a `v-list`. Share that logic (a composable in `src/helpers/`, or the component itself)
   instead of writing a second copy. The same holds for keyboard models: two menus in the library
   behave the same from the keyboard.
6. **Colours and sizes come from `src/assets/style/variables.css`.** New or changed CSS and inline styles
   use a `var(--…)` token. When the design needs a colour that has no token, add the token to
   `variables.css` in the same change, and use one token for one meaning (one danger red, one success
   green) across components.
7. **One prop per meaning.** A variant that consumers must spell by combining several props (for
   example colour, shape, and weight for a status) gets a single prop that sets them together. A union
   type does not mix axes: colour names and status names are separate props.
8. **Native elements first.** An interactive element is a native `<button>`, `<a href>`, or `<input>`
   unless its content cannot live inside one. Do not rebuild keyboard handling a native element gives
   for free.
9. **Magic numbers that depend on another component are shared constants.** A z-index, delay, or size
   chosen to fit another component or Vuetify's overlay stack is named once and imported, not copied.

## Public API and versioning

- Every component in `src/components/` is registered and exported in `src/index.ts`, with its entry in
  the `GlobalComponents` declaration. Exported types use the `Gs` prefix and live in
  `src/helpers/interfaces.ts`.
- A change that can break a consumer is a major version: a removed or renamed prop, slot, event, or
  export; a narrower or wider event payload type; a changed default behaviour (what a click, a key, or
  a default prop does); a changed z-index or stacking order; or a new requirement on the app (a plugin,
  an icon set, a theme colour, a translation key). Each such change is listed in the README migration
  note for that version.
- Before you change a default behaviour, grep every consumer checkout for uses of the component and
  name the call sites that change in the PR description.
- New user-visible strings get a key in `src/i18n/en.json`, and the README names every key an app must
  define.

## Components, stories and tests

- New components use `<script setup lang="ts">`, typed props, emits, and slots, and the `Gs` prefix.
- Every new component, and every new variant, size, or tone of an existing one, has a story in
  `src/stories/`.
- Behaviour changes come with a spec in `src/components/__tests__/` that fails without the change.

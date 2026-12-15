# gs-components agent guide

`@getgreenspark/gs-components` is a shared Vue 3 + Vuetify 3 component library. Several apps install it,
so every change is a change for all of them. It is published from the committed `dist/`: a change to
`src/` ships only after `npm run build-only` has rebuilt it.

## Commands

- Unit tests: `npx vitest run --project unit`. Type-check: `npm run type-check`. Lint: `npm run lint`.
  Format: `npm run format`.
- Build `dist/`: `npm run build-only`. Storybook: `npm run storybook`.

## Principles

These apply to new and changed code. Existing code that breaks one is not a reason to break it again.

1. **The library knows nothing about the apps that use it.** No selectors, styles, globals, names or
   comments that refer to an app, its screens, or a third-party tool an app loads. If a change is only
   needed because of one app's flow, it belongs in that app.
2. **Every prop, slot, event and default describes a general UI need.** Prefer slots and composition to
   new flags. One prop per meaning: a variant should not need several props combined correctly, and one
   prop does not mix two axes.
3. **No global side effects.** Importing or installing the library does not add listeners, plugins,
   framework instances or global state. A component acquires what it needs only while it needs it, and
   releases it. Cost must not grow with the number of instances on a page.
4. **Depend only on documented APIs.** Use Vuetify's and the browser's documented props, slots, events and
   methods, not internal classes, private fields or timing. Where no documented API exists, say which
   one is missing in a comment and cover the behaviour with a spec.
5. **One behaviour, one implementation.** Before adding behaviour, look for a component or helper that
   already does it and share it. Similar components behave the same (keyboard, focus, feedback). Extract
   a repeated pattern on its third use.
6. **Native and accessible by default.** Use native interactive elements where the content allows. The
   component, not the app, owns keyboard, focus and ARIA behaviour, and it matches the native element it
   stands in for.
7. **Styling comes from tokens.** Colours, sizes and stacking values come from `variables.css` or from
   one shared constant. A missing token is added there, with one token per meaning. Styles are scoped to
   the component's own classes.
8. **Overlays work inside other overlays.** A menu, tooltip or dialog opened from inside a dialog or
   sheet must appear above it and behave the same as on the page.

## Public API

- Everything public is exported from `src/index.ts`. Exported types carry the `Gs` prefix and live in
  `src/helpers/interfaces.ts`.
- A change that can break an app is a major version and is listed in the README migration note: a
  removed or renamed export, prop, slot or event; a changed payload type; a changed default behaviour or
  stacking; or a new requirement on the app.
- Before changing a default, check how the consuming apps use it, and name the affected call sites in the
  PR.
- The README describes what the code does. Update it in the same change.

## Done means

- A spec that fails without the change covers each behaviour change.
- Every new component or variant has a story.
- Type-check, lint and unit tests pass, and `dist/` is rebuilt.

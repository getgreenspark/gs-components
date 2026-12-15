import en from '@/i18n/en.json'

/**
 * The library's own strings. They are English only, so they are looked up directly: a translation
 * library would ship to every app that installs this one. `{name}` in a string takes the param `name`.
 */
export const t = (key: keyof typeof en, params: Record<string, string | number> = {}): string =>
  en[key].replace(/\{(\w+)\}/g, (placeholder, name: string) => String(params[name] ?? placeholder))

export const LANGUAGES = ['en'] as const
export type LanguageType = (typeof LANGUAGES)[number]
export const LOCALES = [...LANGUAGES, 'en-US'] as const
export type LocaleType = (typeof LOCALES)[number]

export interface SimpleTableColumn {
  id: string
  label: string
  ariaHidden?: boolean
}

export interface SimpleTableItem {
  key: string
}

/** `soft`: a white panel with 16px corners and a soft, wide shadow, the page panel of the redesigned pages. */
export type GsLayoutCardVariant = 'card' | 'elevated' | 'flat' | 'soft'
export type GsLayoutCardTitleTag = 'h2' | 'h3'
export type GsLayoutCardTitleSize = 'sm' | 'lg'
export type GsLayoutCardContentGap = 'sm' | 'md'
export type GsLayoutCardPadding = 'default' | 'compact' | 'spacious'

export type GsEmptyStateTitleTag = 'h2' | 'h3' | 'h4'

export declare const LANGUAGES: readonly ["en"];
export type LanguageType = (typeof LANGUAGES)[number];
export declare const LOCALES: readonly ["en", "en-US"];
export type LocaleType = (typeof LOCALES)[number];
export interface SimpleTableColumn {
    id: string;
    label: string;
    ariaHidden?: boolean;
}
export interface SimpleTableItem {
    key: string;
}
export type GsLayoutCardVariant = 'card' | 'elevated' | 'flat';
export type GsLayoutCardTitleTag = 'h2' | 'h3';
export type GsLayoutCardTitleSize = 'sm' | 'lg';
export type GsLayoutCardContentGap = 'sm' | 'md';
export type GsLayoutCardPadding = 'default' | 'compact' | 'spacious';
export type GsEmptyStateTitleTag = 'h2' | 'h3' | 'h4';
//# sourceMappingURL=interfaces.d.ts.map
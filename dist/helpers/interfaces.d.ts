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
export interface GsOverflowMenuItem {
    key: string;
    label: string;
    /** A second, smaller line under the label, e.g. the ID a Copy item copies. */
    description?: string;
    icon?: string;
    /** A destructive action: drawn in red and set apart from the items above it by a line. */
    danger?: boolean;
    /** Copies this text instead of emitting `select`: the item confirms in place and the menu stays open. */
    copyText?: string;
}
/** A status pill's meaning: `active` (running), `error` (the user must act) or `inactive` (paused, ended). */
export type GsTagStatus = 'active' | 'error' | 'inactive';
//# sourceMappingURL=interfaces.d.ts.map
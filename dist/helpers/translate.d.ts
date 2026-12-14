import { ComputedRef } from 'vue';
import { TranslateParams } from '@tolgee/core';
type Translate = (key: string, params?: TranslateParams) => string;
/**
 * The library's own strings, from the library's own Tolgee instance. Not `useTranslate` from
 * `@tolgee/vue`: that reads the instance installed on the app with `VueTolgee`, and installing the
 * library's there would replace an app's own Tolgee. `t` updates when the instance's language or
 * translations change.
 */
export declare function useLibraryTranslate(): {
    t: ComputedRef<Translate>;
};
export {};
//# sourceMappingURL=translate.d.ts.map
import { Ref } from 'vue';
export type CopyResult = 'copied' | 'failed';
/** How long a copy result shows before the control goes back to its idle look. */
export declare const COPY_RESULT_MS = 2000;
/**
 * Copies text to the clipboard and keeps each copy's result for `COPY_RESULT_MS`, keyed so one
 * component can track several controls (a menu's items). `copy` resolves to the result, or to `null`
 * when the component unmounted before the clipboard answered.
 */
export declare function useCopy(): {
    results: Ref<Record<string, CopyResult>>;
    copy: (key: string, text: string) => Promise<{
        result: CopyResult;
        reason?: unknown;
    } | null>;
};
//# sourceMappingURL=useCopy.d.ts.map
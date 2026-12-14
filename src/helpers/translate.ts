import { computed, getCurrentScope, onScopeDispose, shallowRef, type ComputedRef } from 'vue'
import type { TranslateParams } from '@tolgee/core'
import tolgee from '@/plugins/tolgee'

type Translate = (key: string, params?: TranslateParams) => string

/**
 * The library's own strings, from the library's own Tolgee instance. Not `useTranslate` from
 * `@tolgee/vue`: that reads the instance installed on the app with `VueTolgee`, and installing the
 * library's there would replace an app's own Tolgee. `t` updates when the instance's language or
 * translations change.
 */
export function useLibraryTranslate(): { t: ComputedRef<Translate> } {
  const version = shallowRef(0)
  const subscription = tolgee.on('update', () => version.value++)
  if (getCurrentScope()) onScopeDispose(() => subscription.unsubscribe())
  const t = computed<Translate>(() => {
    void version.value
    return (key, params) => tolgee.t(key, params)
  })
  return { t }
}

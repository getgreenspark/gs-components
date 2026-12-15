import { onBeforeUnmount, ref, type Ref } from 'vue'

export type CopyResult = 'copied' | 'failed'

/** How long a copy result shows before the control goes back to its idle look. */
export const COPY_RESULT_MS = 2000

/**
 * Copies text to the clipboard and keeps each copy's result for `COPY_RESULT_MS`, keyed so one
 * component can track several controls (a menu's items). `copy` resolves to the result, or to `null`
 * when the component unmounted before the clipboard answered.
 */
export function useCopy(): {
  results: Ref<Record<string, CopyResult>>
  copy: (key: string, text: string) => Promise<{ result: CopyResult; reason?: unknown } | null>
} {
  const results = ref<Record<string, CopyResult>>({})
  const timers = new Map<string, ReturnType<typeof setTimeout>>()
  let unmounted = false

  function show(key: string, result: CopyResult): void {
    results.value = { ...results.value, [key]: result }
    clearTimeout(timers.get(key))
    timers.set(
      key,
      setTimeout(() => {
        results.value = Object.fromEntries(
          Object.entries(results.value).filter(([resultKey]) => resultKey !== key),
        )
        timers.delete(key)
      }, COPY_RESULT_MS),
    )
  }

  async function copy(key: string, text: string) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API is not available')
      await navigator.clipboard.writeText(text)
    } catch (reason) {
      if (unmounted) return null
      show(key, 'failed')
      return { result: 'failed' as const, reason }
    }
    if (unmounted) return null
    show(key, 'copied')
    return { result: 'copied' as const }
  }

  onBeforeUnmount(() => {
    unmounted = true
    for (const timer of timers.values()) clearTimeout(timer)
  })

  return { results, copy }
}

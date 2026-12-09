import { Comment, Fragment, Text, type VNode } from 'vue'

/**
 * Whether the vnodes a slot rendered show anything. A slot whose content is all `v-if="false"` still
 * exists as a function, but renders only comments; empty or whitespace-only text does not count either.
 */
export function slotHasContent(nodes: VNode[] | undefined): boolean {
  return (nodes ?? []).some((node) => {
    if (node.type === Comment) return false
    if (node.type === Text) return typeof node.children === 'string' && node.children.trim() !== ''
    if (node.type === Fragment) return slotHasContent(node.children as VNode[])
    return true
  })
}

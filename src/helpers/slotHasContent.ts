import { Comment, Fragment, Text, type FunctionalComponent, type VNode } from 'vue'

/**
 * Whether the vnodes a slot rendered show anything. A slot whose content is all `v-if="false"` still
 * exists as a function, but renders only comments; empty or whitespace-only text does not count either.
 * A component always counts as content, even one that renders nothing: to hide a wrapper around such a
 * slot, put the `v-if` on the `<template #slot>`.
 */
export function slotHasContent(nodes: VNode[] | undefined): boolean {
  return (nodes ?? []).some((node) => {
    if (node.type === Comment) return false
    if (node.type === Text) return typeof node.children === 'string' && node.children.trim() !== ''
    if (node.type === Fragment) return slotHasContent(node.children as VNode[])
    return true
  })
}

/** Renders vnodes a slot already produced, so that the slot is called once per render, not twice. */
export const SlotNodes: FunctionalComponent<{ nodes?: VNode[] }> = (props) => props.nodes ?? []
SlotNodes.props = ['nodes']

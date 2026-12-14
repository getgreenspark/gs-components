import { Comment, Fragment, Text, h, type FunctionalComponent, type VNode } from 'vue'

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

/**
 * A wrapper `div` around vnodes a slot already rendered, left out when they show nothing (see
 * `slotHasContent`), so the slot is called once per render. Its own default slot is the fallback,
 * shown in the wrapper when `nodes` show nothing. Classes and other attributes go on the `div`.
 */
export const SlotBox: FunctionalComponent<{ nodes?: VNode[] }> = (props, { slots }) => {
  const nodes = slotHasContent(props.nodes) ? props.nodes : slots.default?.()
  return slotHasContent(nodes) ? h('div', null, nodes) : null
}
SlotBox.props = ['nodes']

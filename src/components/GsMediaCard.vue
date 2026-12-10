<script setup lang="ts">
defineOptions({ name: 'GsMediaCard' })

withDefaults(
  defineProps<{
    title: string
    imageSrc?: string
    imageAlt?: string
    /** Background of the band that holds the image and the title. */
    bandColor?: string
    /** Draws a green ring around the card. */
    selected?: boolean
    titleTag?: 'h2' | 'h3' | 'h4'
  }>(),
  {
    imageSrc: undefined,
    imageAlt: '',
    bandColor: 'var(--ui-white)',
    selected: false,
    titleTag: 'h3',
  },
)

defineSlots<{
  /** Sits at the end of the title row, e.g. a link. */
  'title-action'?(): unknown
  /** Sits in the band under the title row, e.g. an expandable description. */
  'media-extra'?(): unknown
  /** The body of the card. */
  default?(): unknown
  /** Sits at the bottom of the body, e.g. a row of tags. */
  footer?(): unknown
}>()
</script>

<template>
  <article :class="['gs-media-card', { 'gs-media-card--selected': selected }]">
    <div class="gs-media-card__band" :style="{ backgroundColor: bandColor }">
      <img
        v-if="imageSrc"
        class="gs-media-card__image"
        :src="imageSrc"
        :alt="imageAlt"
        loading="lazy"
        decoding="async"
      />
      <div class="gs-media-card__title-row">
        <component :is="titleTag" class="gs-media-card__title">{{ title }}</component>
        <div v-if="$slots['title-action']" class="gs-media-card__title-action">
          <slot name="title-action" />
        </div>
      </div>
      <div v-if="$slots['media-extra']" class="gs-media-card__media-extra">
        <slot name="media-extra" />
      </div>
    </div>
    <div v-if="$slots.default || $slots.footer" class="gs-media-card__body">
      <slot />
      <div v-if="$slots.footer" class="gs-media-card__footer">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.gs-media-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border-radius: 16px;
  background: #fff;
  color: var(--ui-black);
  font-family: 'Cabin', sans-serif;
  position: relative;
  isolation: isolate;
  box-shadow: 0 2px 10px rgb(26 37 46 / 12%);

  // Drawn inside the card edge, over the band, so a scrolling parent never clips it.
  &--selected::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    border: 2px solid var(--ui-green);
    border-radius: inherit;
    pointer-events: none;
  }
}

.gs-media-card__band {
  padding: 12px 12px 0;
}

.gs-media-card__image {
  display: block;
  width: 100%;
  height: 120px;
  border-radius: 8px;
  background: #c7d3cd;
  object-fit: cover;
}

.gs-media-card__title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 2px 10px;
}

.gs-media-card__title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.gs-media-card__title-action {
  flex-shrink: 0;
}

.gs-media-card__media-extra {
  padding: 0 2px 12px;
}

.gs-media-card__body {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
}

.gs-media-card__footer {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
}
</style>

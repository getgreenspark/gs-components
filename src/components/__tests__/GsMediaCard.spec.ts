// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsMediaCard from '../GsMediaCard.vue'
import vuetify from '@/plugins/vuetify'

function mountCard(
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
  attrs: Record<string, unknown> = {},
) {
  return mount(GsMediaCard, {
    props: { title: 'Plant trees', ...props },
    attrs,
    slots,
    global: { plugins: [vuetify] },
  })
}

describe('GsMediaCard', () => {
  it('renders an article with the title as an h3 by default', () => {
    const wrapper = mountCard()

    expect(wrapper.element.tagName).toBe('ARTICLE')
    expect(wrapper.get('h3').text()).toBe('Plant trees')
  })

  it('renders the title in the requested tag', () => {
    const wrapper = mountCard({ titleTag: 'h2' })

    expect(wrapper.find('h3').exists()).toBe(false)
    expect(wrapper.get('h2').text()).toBe('Plant trees')
  })

  it('renders the image with its alt text, and no image without a source', () => {
    const withImage = mountCard({ imageSrc: '/tree.jpg', imageAlt: 'A tree' })
    const img = withImage.get('img')

    expect(img.attributes('src')).toBe('/tree.jpg')
    expect(img.attributes('alt')).toBe('A tree')
    expect(mountCard().find('img').exists()).toBe(false)
  })

  it('colours the band', () => {
    const wrapper = mountCard({ bandColor: 'rgb(210, 236, 226)' })

    expect(wrapper.get<HTMLElement>('.gs-media-card__band').element.style.backgroundColor).toBe(
      'rgb(210, 236, 226)',
    )
  })

  it('renders every slot in its place', () => {
    const wrapper = mountCard(
      {},
      {
        'title-action': '<a id="action">Read more</a>',
        'media-extra': '<p id="extra">Extra</p>',
        default: '<p id="body">Body</p>',
        footer: '<span id="footer">Footer</span>',
      },
    )

    expect(wrapper.get('.gs-media-card__title-row #action').text()).toBe('Read more')
    expect(wrapper.get('.gs-media-card__band #extra').text()).toBe('Extra')
    expect(wrapper.get('.gs-media-card__body #body').text()).toBe('Body')
    expect(wrapper.get('.gs-media-card__body .gs-media-card__footer #footer').text()).toBe('Footer')
  })

  it('renders no body, footer, action or extra wrappers without slots', () => {
    const wrapper = mountCard()

    expect(wrapper.find('.gs-media-card__body').exists()).toBe(false)
    expect(wrapper.find('.gs-media-card__footer').exists()).toBe(false)
    expect(wrapper.find('.gs-media-card__title-action').exists()).toBe(false)
    expect(wrapper.find('.gs-media-card__media-extra').exists()).toBe(false)
  })

  it('renders the body without a footer wrapper when only the default slot is used', () => {
    const wrapper = mountCard({}, { default: '<p>Body</p>' })

    expect(wrapper.find('.gs-media-card__body').exists()).toBe(true)
    expect(wrapper.find('.gs-media-card__footer').exists()).toBe(false)
  })

  it('marks the selected card', () => {
    expect(mountCard().classes()).not.toContain('gs-media-card--selected')
    expect(mountCard({ selected: true }).classes()).toContain('gs-media-card--selected')
  })

  it('passes attributes to the article', () => {
    const wrapper = mountCard({}, {}, { id: 'card-1', class: 'extra', 'data-testid': 'card' })

    expect(wrapper.attributes('id')).toBe('card-1')
    expect(wrapper.attributes('data-testid')).toBe('card')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['gs-media-card', 'extra']))
  })
})

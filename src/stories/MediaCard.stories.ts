import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsMediaCard from '@/components/GsMediaCard.vue'
import GsTag from '@/components/GsTag.vue'

const meta: Meta<typeof GsMediaCard> = {
  title: 'Components/MediaCard',
  component: GsMediaCard,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Heading of the card.' },
    imageSrc: { control: 'text', description: 'Image at the top of the band.' },
    imageAlt: { control: 'text', description: 'Alternative text of the image.' },
    bandColor: { control: 'color', description: 'Background of the band behind the image.' },
    selected: { control: 'boolean', description: 'Draws a green ring around the card.' },
    titleTag: { control: 'select', options: ['h2', 'h3', 'h4'] },
  },
  args: {
    title: 'Plant trees in Oregon',
    imageSrc:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="120"><rect width="400" height="120" fill="#9fc4b3"/><circle cx="320" cy="40" r="22" fill="#f5d98a"/><path d="M0 120 L90 40 L170 120Z M120 120 L220 30 L320 120Z" fill="#3b755f"/></svg>',
      ),
    imageAlt: 'Forest in the mountains',
    bandColor: '#d2ece2',
  },
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="width: 360px; height: 460px"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof GsMediaCard>

export const Default: Story = {
  render: (args) => ({
    components: { GsMediaCard },
    setup: () => ({ args }),
    template: `
      <GsMediaCard v-bind="args">
        <p style="margin: 0">Restore burnt forest with native species.</p>
      </GsMediaCard>
    `,
  }),
}

export const Selected: Story = {
  args: { selected: true },
  render: Default.render,
}

export const WithTitleActionAndFooter: Story = {
  render: (args) => ({
    components: { GsMediaCard, GsTag },
    setup: () => ({ args }),
    template: `
      <GsMediaCard v-bind="args">
        <template #title-action><a href="#">Read more</a></template>
        <p style="margin: 0">Restore burnt forest with native species.</p>
        <template #footer>
          <GsTag pill background-color="soft-green" icon="mdi-heart-outline" label="American Forests" />
          <GsTag pill background-color="soft-green" icon="mdi-tag-outline" label="EUR 2.50 per tree" />
        </template>
      </GsMediaCard>
    `,
  }),
}

export const WithMediaExtra: Story = {
  render: (args) => ({
    components: { GsMediaCard },
    setup: () => ({ args }),
    template: `
      <GsMediaCard v-bind="args">
        <template #title-action><a href="#">Hide</a></template>
        <template #media-extra>
          <p style="margin: 0; font-size: 14px">
            Wildfires have burnt the forests of Oregon. Every tree funded here is planted by local
            crews on land that cannot regrow on its own.
          </p>
        </template>
        <p style="margin: 0">Restore burnt forest with native species.</p>
      </GsMediaCard>
    `,
  }),
}

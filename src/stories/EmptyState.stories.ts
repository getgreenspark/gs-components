import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { VIcon } from 'vuetify/components'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsEmptyState from '@/components/GsEmptyState.vue'
import GsButton from '@/components/GsButton.vue'

const meta: Meta<typeof GsEmptyState> = {
  title: 'Components/EmptyState',
  component: GsEmptyState,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Heading of the empty state.' },
    text: { control: 'text', description: 'Explanation under the heading.' },
    titleTag: { control: 'select', options: ['h2', 'h3', 'h4'] },
  },
  args: {
    title: 'No automations yet',
    text: 'Create an automation to turn orders from this store into impact.',
  },
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="width: 560px"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof GsEmptyState>

export const Default: Story = {}

export const WithIllustrationAndActions: Story = {
  render: (args) => ({
    components: { GsEmptyState, GsButton, VIcon },
    setup: () => ({ args }),
    template: `
      <GsEmptyState v-bind="args">
        <template #illustration>
          <v-icon size="48" color="primary">mdi-sprout-outline</v-icon>
        </template>
        <template #actions>
          <GsButton>Create automation</GsButton>
          <a href="#">Learn more</a>
        </template>
      </GsEmptyState>
    `,
  }),
}

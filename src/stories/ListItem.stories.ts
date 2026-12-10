import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsListItem from '@/components/GsListItem.vue'
import GsTag from '@/components/GsTag.vue'
import GsOverflowMenu from '@/components/GsOverflowMenu.vue'

const meta: Meta<typeof GsListItem> = {
  title: 'Components/ListItem',
  component: GsListItem,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    icon: { control: 'text', description: 'An mdi icon in a soft green circle.' },
    interactive: { control: 'boolean', description: 'A green border on hover.' },
  },
  args: { title: 'Per order impact', icon: 'mdi-cart-outline', interactive: true },
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="width: 680px"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof GsListItem>

export const Default: Story = {
  render: (args) => ({
    components: { GsListItem, GsTag, GsOverflowMenu },
    setup: () => ({ args }),
    template: `
      <GsListItem v-bind="args">
        <template #tag>
          <GsTag label="Active" background-color="status-green" pill bold />
        </template>
        <span>Per order · All orders</span>
        <span>From 9 Dec 2026 · No end date</span>
        <template #trailing>
          <GsTag label="+2" background-color="black" />
          <GsOverflowMenu
            label="More actions for Per order impact"
            :items="[{ key: 'edit', label: 'Edit automation' }, { key: 'delete', label: 'Delete automation', danger: true }]"
          />
        </template>
      </GsListItem>
    `,
  }),
}

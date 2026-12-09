import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsOverflowMenu from '@/components/GsOverflowMenu.vue'

const meta: Meta<typeof GsOverflowMenu> = {
  title: 'Components/OverflowMenu',
  component: GsOverflowMenu,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Accessible name of the button and the menu.' },
    variant: { control: 'select', options: ['plain', 'outlined'] },
    disabled: { control: 'boolean' },
    onSelect: { action: 'select' },
    onCopied: { action: 'copied' },
  },
  args: {
    label: 'More actions for Fern & Field',
    items: [
      {
        key: 'copy_id',
        label: 'Copy integration ID',
        description: 'int_a3f9c21d',
        icon: 'mdi-content-copy',
        copyText: 'int_a3f9c21d',
      },
      { key: 'rename', label: 'Rename', icon: 'mdi-pencil-outline' },
      { key: 'delete', label: 'Delete integration', icon: 'mdi-trash-can-outline', danger: true },
    ],
  },
  decorators: [
    (story) => ({
      components: { story },
      template:
        '<div style="display: flex; justify-content: center; padding: 24px"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof GsOverflowMenu>

export const Plain: Story = {}

export const Outlined: Story = { args: { variant: 'outlined' } }

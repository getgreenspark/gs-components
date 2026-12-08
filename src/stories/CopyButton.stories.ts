import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsCopyButton from '@/components/GsCopyButton.vue'

const meta: Meta<typeof GsCopyButton> = {
  title: 'Components/CopyButton',
  component: GsCopyButton,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', description: 'Text written to the clipboard.' },
    label: {
      control: 'text',
      description: 'Visible label. Without it the button is icon-only with an aria-label.',
    },
    size: { control: 'select', options: [undefined, 'small', 'large'] },
    disabled: { control: 'boolean', description: 'Also disabled when `text` is empty.' },
    onCopied: { action: 'copied' },
    onError: { action: 'error' },
  },
  args: { text: 'npm install @getgreenspark/gs-components' },
}

export default meta

type Story = StoryObj<typeof GsCopyButton>

export const IconOnly: Story = {}

export const WithLabel: Story = { args: { label: 'Copy' } }

export const Small: Story = { args: { label: 'Copy', size: 'small' } }

export const Large: Story = { args: { label: 'Copy', size: 'large' } }

export const Disabled: Story = { args: { label: 'Copy', disabled: true } }

export const EmptyText: Story = { args: { label: 'Copy', text: '' } }

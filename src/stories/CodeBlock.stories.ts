import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsCodeBlock from '@/components/GsCodeBlock.vue'

const meta: Meta<typeof GsCodeBlock> = {
  title: 'Components/CodeBlock',
  component: GsCodeBlock,
  tags: ['autodocs'],
  argTypes: {
    code: { control: 'text', description: 'Code shown as text and copied by the button.' },
    title: { control: 'text', description: 'Optional heading on the left of the header.' },
    variant: { control: 'select', options: ['dark', 'light'] },
    onCopied: { action: 'copied' },
    onError: { action: 'error' },
  },
  args: {
    code: '<script async src="https://cdn.getgreenspark.com/scripts/widgets.js"></script>',
  },
}

export default meta

type Story = StoryObj<typeof GsCodeBlock>

export const Dark: Story = { args: { title: '2. Add once, in your <head>' } }

export const Light: Story = { args: { title: 'Widget code', variant: 'light' } }

export const WithoutTitle: Story = {}

export const LongLine: Story = {
  // A fixed-width frame: the centred layout would size the block to its longest line.
  decorators: [() => ({ template: '<div style="width: 400px"><story /></div>' })],
  args: {
    title: 'HTML',
    code: '<a href="https://public.getgreenspark.com/PAGE_ID/YOUR_STORE" target="_blank" rel="nofollow"><img src="https://cdn.getgreenspark.com/widgets/static/static_badge_v2_en_white.svg" alt="Greenspark"></a>',
  },
}

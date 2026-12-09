import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsSideSheet from '@/components/GsSideSheet.vue'

const meta: Meta<typeof GsSideSheet> = {
  title: 'Components/SideSheet',
  component: GsSideSheet,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'boolean', description: 'Whether the sheet is open (`v-model`).' },
    width: {
      control: 'text',
      description: 'Pixels when a number. Under 600px wide the sheet fills the screen.',
    },
    title: { control: 'text', description: 'Heading of the sheet; it also names the dialog.' },
    ariaLabel: {
      control: 'text',
      description: 'Names the dialog when there is no title, or the header slot replaces it.',
    },
    closeLabel: { control: 'text', description: 'Accessible name of the close button.' },
    'onUpdate:modelValue': { action: 'update:modelValue' },
    onClose: { action: 'close' },
  },
  args: { title: 'Fern & Field', width: 760 },
}

export default meta

type Story = StoryObj<typeof GsSideSheet>

const paragraphs = Array.from(
  { length: 12 },
  (_, index) => `<p>Paragraph ${index + 1} of the scrolling body of the sheet.</p>`,
).join('')

export const Default: Story = {
  render: (args) => ({
    components: { GsSideSheet },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: `
      <button type="button" @click="open = true">Open sheet</button>
      <GsSideSheet v-bind="args" v-model="open">${paragraphs}</GsSideSheet>
    `,
  }),
}

export const WithHeaderAndFooter: Story = {
  render: (args) => ({
    components: { GsSideSheet },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: `
      <button type="button" @click="open = true">Open sheet</button>
      <GsSideSheet v-bind="args" v-model="open" aria-label="Integration">
        <template #header><strong style="color: #595959">INTEGRATION</strong></template>
        ${paragraphs}
        <template #footer>
          <button type="button" @click="open = false">Done</button>
        </template>
      </GsSideSheet>
    `,
  }),
}

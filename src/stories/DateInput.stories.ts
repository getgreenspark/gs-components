import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsDateInput from '@/components/GsDateInput.vue'

const meta: Meta<typeof GsDateInput> = {
  title: 'Components/DateInput',
  component: GsDateInput,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: 'object',
      description: 'The picked date, or the dates of the range with `range`.',
    },
    range: {
      control: 'boolean',
      description: 'Pick a date range instead of one date.',
    },
    hideDetails: {
      control: 'boolean',
      description: 'Hide or show helper and validation text.',
    },
  },
}

export default meta

type Story = StoryObj<typeof GsDateInput>

const render: Story['render'] = (args) => ({
  components: { GsDateInput },
  setup() {
    return { args }
  },
  template: `<div style="max-width: 320px"><GsDateInput v-bind="args" v-model="args.modelValue" /></div>`,
})

export const SingleDate: Story = {
  args: { modelValue: new Date('2026-12-08') },
  render,
}

export const DateRange: Story = {
  args: { modelValue: [new Date('2026-03-01'), new Date('2026-06-30')], range: true },
  render,
}

export const WithLabel: Story = {
  args: { modelValue: null, range: true, label: 'Dates', clearable: true } as Story['args'],
  render,
}

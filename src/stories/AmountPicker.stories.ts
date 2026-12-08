import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsAmountPicker from '@/components/GsAmountPicker.vue'

const meta: Meta<typeof GsAmountPicker> = {
  title: 'Components/AmountPicker',
  component: GsAmountPicker,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'number', description: 'The picked amount; 0 when none.' },
    presets: { control: 'object', description: 'Preset amounts with a `value` and a `label`.' },
    label: { control: 'text', description: 'Question above the row; also its accessible name.' },
    otherLabel: { control: 'text', description: 'Label of the last segment.' },
    emptyText: { control: 'text', description: 'Shown while no amount is picked.' },
    inputLabel: { control: 'text', description: 'Accessible name of the field.' },
    inputPlaceholder: { control: 'text' },
    unitLabel: { control: 'text', description: 'Text after the field.' },
    step: { control: 'number' },
    min: { control: 'number' },
    max: { control: 'number' },
    disabled: { control: 'boolean' },
    'onUpdate:model-value': { action: 'update:model-value' },
    onSelect: { action: 'select' },
  },
  args: {
    modelValue: 0,
    label: 'How many trees?',
    presets: [
      { value: 1, label: '1' },
      { value: 2, label: '2' },
      { value: 4, label: '4' },
    ],
    unitLabel: 'trees',
    inputPlaceholder: 'Type a number',
    emptyText: 'Pick an amount to see what you fund',
  },
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="width: 320px"><story /></div>',
    }),
  ],
}

export default meta

type Story = StoryObj<typeof GsAmountPicker>

const render: Story['render'] = (args) => ({
  components: { GsAmountPicker },
  setup() {
    const value = ref(args.modelValue)
    return { args, value }
  },
  template: `
    <GsAmountPicker v-bind="args" v-model="value">
      <template #result="{ value: amount }">
        <span>You plant <strong>{{ amount }}</strong> in Oregon</span>
        <strong>EUR {{ (amount * 2.5).toFixed(2) }}</strong>
      </template>
      <template #field-aside="{ value: amount }">
        <strong>EUR {{ (amount * 2.5).toFixed(2) }}</strong>
      </template>
    </GsAmountPicker>
  `,
})

export const Empty: Story = { render }

export const PresetSelected: Story = { args: { modelValue: 2 }, render }

export const OtherOpen: Story = { args: { modelValue: 7 }, render }

export const Disabled: Story = { args: { modelValue: 2, disabled: true }, render }

export const DecimalStep: Story = {
  args: {
    modelValue: 1.5,
    label: 'How many kilograms?',
    unitLabel: 'kg',
    step: 0.5,
    presets: [
      { value: 0.5, label: '0.5' },
      { value: 1, label: '1' },
      { value: 2, label: '2' },
    ],
  },
  render,
}

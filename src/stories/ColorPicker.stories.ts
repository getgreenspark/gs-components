import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsColorPicker from '@/components/GsColorPicker.vue'

const meta: Meta<typeof GsColorPicker> = {
  title: 'Components/ColorPicker',
  component: GsColorPicker,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'text', description: 'Selected colour (v-model).' },
    label: { control: 'text' },
    placeholder: { control: 'text', description: 'Defaults to the library string.' },
    disabled: { control: 'boolean' },
    clearable: { control: 'boolean', description: 'Shows a clear icon when a colour is set.' },
    colorModes: {
      control: 'check',
      options: ['rgb', 'rgba', 'hsl', 'hsla', 'hex', 'hexa'],
      description: 'Input modes of the picker. Defaults to `["hex"]`.',
    },
  },
}

export default meta

type Story = StoryObj<typeof GsColorPicker>

const render: Story['render'] = (args) => ({
  components: { GsColorPicker },
  setup() {
    return { args }
  },
  template: `<GsColorPicker v-bind="args" v-model="args.modelValue" />`,
})

export const Default: Story = { args: { modelValue: '#3B755F', label: 'Badge colour' }, render }

export const Empty: Story = { args: { modelValue: '' }, render }

export const Clearable: Story = { args: { modelValue: '#E57066', clearable: true }, render }

export const MultipleModes: Story = {
  args: { modelValue: '#3B755F', colorModes: ['hex', 'rgb', 'hsl'] },
  render,
}

export const Disabled: Story = { args: { modelValue: '#3B755F', disabled: true }, render }

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { VIcon } from 'vuetify/components'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsFilter from '@/components/GsFilter.vue'

const meta: Meta<typeof GsFilter> = {
  title: 'Components/Filter',
  component: GsFilter,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'Value of the selected category.',
    },
    categories: {
      control: 'object',
      description:
        'Options with `title`, `value`, and optional `disabled` and `activeColor` (background of the selected pill).',
    },
    variant: {
      control: 'select',
      options: ['dark', 'light'],
      description: 'Colour of the selected pill: `dark` (black, white text) or `light` (white).',
    },
    loading: {
      control: 'boolean',
      description:
        'Shows a placeholder pill per category (three without categories) until the options are known.',
    },
  },
}

export default meta

type Story = StoryObj<typeof GsFilter>

const categories = [
  { title: 'All', value: 'all' },
  { title: 'Design', value: 'design' },
  { title: 'Development', value: 'development' },
  { title: 'Marketing', value: 'marketing' },
]

const render: Story['render'] = (args) => ({
  components: { GsFilter },
  setup() {
    return { args }
  },
  template: `<GsFilter v-bind="args" v-model="args.modelValue" />`,
})

export const Dark: Story = {
  args: {
    modelValue: 'all',
    categories,
  },
  render,
}

export const Light: Story = {
  args: {
    modelValue: 'all',
    categories,
    variant: 'light',
  },
  render,
}

export const WithIcons: Story = {
  args: {
    modelValue: 'trees',
    categories: [
      { title: 'Trees', value: 'trees' },
      { title: 'Plastic', value: 'plastic' },
      { title: 'Carbon', value: 'carbon' },
    ],
  },
  render: (args) => ({
    components: { GsFilter, VIcon },
    setup() {
      const icons: Record<string, string> = {
        trees: 'mdi-pine-tree',
        plastic: 'mdi-bottle-soda-outline',
        carbon: 'mdi-cloud-outline',
      }
      return { args, icons }
    },
    template: `
      <GsFilter v-bind="args" v-model="args.modelValue">
        <template #icon="{ category }">
          <v-icon size="18">{{ icons[category.value] }}</v-icon>
        </template>
      </GsFilter>
    `,
  }),
}

export const DisabledOption: Story = {
  args: {
    modelValue: 'all',
    categories: [
      { title: 'All', value: 'all' },
      { title: 'Design', value: 'design' },
      { title: 'Development', value: 'development', disabled: true },
      { title: 'Marketing', value: 'marketing' },
    ],
  },
  render,
}

export const ActiveColour: Story = {
  args: {
    modelValue: 'trees',
    categories: [
      { title: 'All', value: 'all' },
      { title: 'Trees', value: 'trees', activeColor: '#3b755f' },
      { title: 'Plastic', value: 'plastic', activeColor: '#2e3a8c' },
      { title: 'Carbon', value: 'carbon', activeColor: '#8f6c11' },
    ],
  },
  render,
}

export const DateOption: Story = {
  args: {
    modelValue: 'all',
    categories: [
      { title: 'All time', value: 'all' },
      { title: 'This year', value: 'year' },
      { title: 'Custom', value: 'custom', date: 'range' },
    ],
    date: null,
    minDate: new Date('2024-02-01'),
    maxDate: new Date(),
  },
  render: (args) => ({
    components: { GsFilter },
    setup() {
      const short = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
      // The page names the picked range on the option itself.
      const categories = () =>
        args.categories.map((category) =>
          category.date && Array.isArray(args.date) && args.date.length
            ? {
                ...category,
                title: `${short.format(args.date[0])} – ${short.format(args.date[args.date.length - 1])}`,
              }
            : category,
        )
      return { args, categories }
    },
    template: `<GsFilter v-bind="args" v-model="args.modelValue" v-model:date="args.date" :categories="categories()" />`,
  }),
}

export const Loading: Story = {
  args: {
    modelValue: 'all',
    categories,
    loading: true,
  },
  render,
}

export const IconOnly: Story = {
  args: {
    modelValue: 'light',
    variant: 'light',
    iconOnly: true,
    categories: [
      { title: 'Light', value: 'light' },
      { title: 'Dark', value: 'dark' },
    ],
  },
  render: (args) => ({
    components: { GsFilter, VIcon },
    setup() {
      const icons: Record<string, string> = {
        light: 'mdi-white-balance-sunny',
        dark: 'mdi-weather-night',
      }
      return { args, icons }
    },
    template: `
      <GsFilter v-bind="args" v-model="args.modelValue">
        <template #icon="{ category }">
          <v-icon size="18">{{ icons[category.value] }}</v-icon>
        </template>
      </GsFilter>
    `,
  }),
}

import type { Meta, StoryObj } from '@storybook/vue3-vite'

import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'

import GsSelect from '@/components/GsSelect.vue'

const meta: Meta = {
  title: 'Components/Select',
  component: GsSelect,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj

const render = (args: Record<string, unknown>) => ({
  components: { GsSelect },
  setup: () => ({ args }),
  template: `<GsSelect v-bind="args" v-model="args.modelValue" style="width: 160px" />`,
})

export const Flags: Story = {
  args: {
    modelValue: 'en',
    items: [
      { title: '🇬🇧 English', value: 'en' },
      { title: '🇩🇪 German', value: 'de' },
      { title: '🇫🇷 French', value: 'fr' },
    ],
  },
  render,
}

// Several picks do not fit a 160px field, so the selection slot shows the first one and a count.
export const MultipleWithPlaceholder: Story = {
  args: {
    modelValue: [],
    multiple: true,
    placeholder: 'Country',
    items: ['Germany', 'Kenya', 'Brazil'],
  },
  render: (args: Record<string, unknown>) => ({
    components: { GsSelect },
    setup: () => ({ args }),
    template: `<GsSelect v-bind="args" v-model="args.modelValue" style="width: 160px">
      <template #selection="{ item, index }">
        <span v-if="index === 0">{{ item.title }}<template v-if="args.modelValue.length > 1"> +{{ args.modelValue.length - 1 }}</template></span>
      </template>
    </GsSelect>`,
  }),
}

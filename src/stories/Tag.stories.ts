import type { Meta, StoryObj } from '@storybook/vue3-vite'
import 'vuetify/styles'
import '@/assets/style/fonts.css'
import '@/assets/style/variables.css'
import '@mdi/font/css/materialdesignicons.min.css'
import GsTag from '@/components/GsTag.vue'

const colorOptions = [
  'beige',
  'black',
  'pastel-green',
  'grey',
  'emerald-green',
  'soft-green',
  'soft-red',
  'status-green',
  'status-grey',
]

const meta: Meta<typeof GsTag> = {
  title: 'Components/Tags',
  component: GsTag,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Text content of the tag',
    },
    backgroundColor: {
      control: 'select',
      options: colorOptions,
      description: 'Background color of the tag',
    },
    icon: {
      control: 'text',
      description: 'Optional path of icon (eg: /public/icons/impact_types/project_trees.svg)',
    },
    bold: {
      control: 'boolean',
      description: 'Whether the text should be bold',
    },
    pill: {
      control: 'boolean',
      description: 'Fully rounded tag with more padding',
    },
    size: {
      control: 'select',
      options: ['default', 'small'],
      description: '`small`: 12px text and tight padding, e.g. a note inside a tile',
    },
  },
  parameters: {},
}

export default meta
type Story = StoryObj<typeof GsTag>

export const Default: Story = {
  args: {
    label: 'Tag text',
  },
}

export const Variants: Story = {
  args: {
    label: 'Tag text',
  },
  render: (args) => ({
    components: { GsTag },
    setup() {
      const iconVariants = [
        null,
        'mdi-check',
        'https://storage.googleapis.com/integration-logos/shopify-logo.png',
      ]
      return { args, colorOptions, iconVariants }
    },
    template: `
      <div class="d-flex ga-4">
        <div
          v-for="color in colorOptions"
          :key="color"
          class="d-flex flex-column ga-4"
        >
          <GsTag
            v-for="icon in iconVariants"
            :key="icon || 'no-icon'"
            :background-color="color"
            :icon="icon"
            v-bind="args"
          />
        </div>
      </div>
    `,
  }),
}

export const SoftGreenPill: Story = {
  args: {
    label: 'American Forests',
    backgroundColor: 'soft-green',
    icon: 'mdi-heart-outline',
    pill: true,
  },
}

export const SoftRedPill: Story = {
  args: {
    label: 'Re-authenticate',
    backgroundColor: 'soft-red',
    icon: 'mdi-alert-circle-outline',
    pill: true,
  },
}

export const StatusPills: Story = {
  render: () => ({
    components: { GsTag },
    template: `
      <div style="display: flex; gap: 8px">
        <GsTag label="Active" background-color="status-green" pill bold />
        <GsTag label="Re-authenticate" background-color="soft-red" pill bold />
        <GsTag label="Paused" background-color="status-grey" pill bold />
      </div>
    `,
  }),
}

export const Small: Story = {
  render: () => ({
    components: { GsTag },
    template: `
      <div style="display: flex; gap: 8px; align-items: center">
        <GsTag label="1 connected" size="small" />
        <GsTag label="1 connected" background-color="soft-green" size="small" />
        <GsTag label="Active" background-color="status-green" size="small" pill bold />
        <GsTag label="Default size" background-color="soft-green" />
      </div>
    `,
  }),
}

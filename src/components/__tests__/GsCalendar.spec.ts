// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import GsCalendar from '../GsCalendar.vue'
import vuetify from '@/plugins/vuetify'

function mountCalendar(props: Partial<InstanceType<typeof GsCalendar>['$props']> = {}) {
  return mount(GsCalendar, {
    props: { modelValue: new Date(2026, 10, 12), ...props },
    global: { plugins: [vuetify] },
  })
}
const byTestId = (wrapper: ReturnType<typeof mountCalendar>, id: string) =>
  wrapper.find(`[data-testid="${id}"]`)
const years = (wrapper: ReturnType<typeof mountCalendar>) =>
  wrapper.findAll('.v-date-picker-years__content .v-btn').map((year) => year.text())
// Vuetify marks only the days that can be picked with their date.
const pickableDays = (wrapper: ReturnType<typeof mountCalendar>) =>
  wrapper.findAll('[data-v-date]').map((day) => day.attributes('data-v-date'))

describe('GsCalendar', () => {
  // jsdom has no scrollIntoView, which the year list calls to show the current year.
  beforeAll(() => {
    Element.prototype.scrollIntoView = () => {}
  })

  it('names the month and the year of the picked date on separate buttons', () => {
    const wrapper = mountCalendar()

    expect(byTestId(wrapper, 'gs-calendar-month').text()).toBe('November')
    expect(byTestId(wrapper, 'gs-calendar-year').text()).toBe('2026')
  })

  // Six weeks for every month keeps the calendar one size, so its menu does not jump.
  it('shows six weeks for a month that fits in four', () => {
    const wrapper = mountCalendar({ modelValue: new Date(2026, 1, 10) })

    expect(
      wrapper.findAll('.v-date-picker-month__day:not(.v-date-picker-month__weekday)'),
    ).toHaveLength(42)
  })

  it('opens the month list from the month and returns to that month once one is picked', async () => {
    const wrapper = mountCalendar()

    await byTestId(wrapper, 'gs-calendar-month').trigger('click')
    const months = wrapper.findAll('.v-date-picker-months__content .v-btn')
    expect(months).toHaveLength(12)

    await months[2].trigger('click')

    expect(wrapper.find('.v-date-picker-month').exists()).toBe(true)
    expect(byTestId(wrapper, 'gs-calendar-month').text()).toBe('March')
  })

  it('opens the year list from the year, limited to the bounds', async () => {
    const wrapper = mountCalendar({ min: new Date(2024, 0, 1), max: new Date(2026, 11, 8) })

    await byTestId(wrapper, 'gs-calendar-year').trigger('click')
    expect(years(wrapper)).toEqual(['2024', '2025', '2026'])

    await wrapper.findAll('.v-date-picker-years__content .v-btn')[0].trigger('click')

    expect(byTestId(wrapper, 'gs-calendar-year').text()).toBe('2024')
    expect(wrapper.find('.v-date-picker-month').exists()).toBe(true)
  })

  it('keeps the year list near today without bounds', async () => {
    const wrapper = mountCalendar()
    const today = new Date().getFullYear()

    await byTestId(wrapper, 'gs-calendar-year').trigger('click')

    expect(years(wrapper)[0]).toBe(String(today - 10))
    expect(years(wrapper).at(-1)).toBe(String(today + 5))
  })

  it('steps a month at a time and stops at the last day that can be picked', async () => {
    const wrapper = mountCalendar({ max: new Date(2026, 11, 8) })

    await byTestId(wrapper, 'gs-calendar-next').trigger('click')

    expect(byTestId(wrapper, 'gs-calendar-month').text()).toBe('December')
    expect(byTestId(wrapper, 'gs-calendar-next').attributes('disabled')).toBeDefined()
  })

  it('shades every day of a range given by its two ends', () => {
    const wrapper = mountCalendar({
      range: true,
      modelValue: [new Date(2026, 10, 3), new Date(2026, 10, 9)],
    })

    const shaded = wrapper.findComponent({ name: 'VDatePickerMonth' }).props('modelValue') as Date[]
    expect(shaded).toHaveLength(7)
    expect(shaded[3]).toEqual(new Date(2026, 10, 6))
  })

  it('ends a range on its first day when that day is clicked again', async () => {
    const start = new Date(2026, 10, 12)
    const wrapper = mountCalendar({ range: true, modelValue: [start] })

    await wrapper.find('[data-v-date="2026-11-12"] .v-btn').trigger('click')

    expect(wrapper.emitted('update:modelValue')).toEqual([
      [[start, new Date(2026, 10, 12, 23, 59, 59, 999)]],
    ])
  })

  it('emits one date, or every date of a range', () => {
    const single = mountCalendar()
    const range = mountCalendar({ range: true })
    const start = new Date(2026, 10, 3)
    const end = new Date(2026, 10, 9)

    single.findComponent({ name: 'VDatePickerMonth' }).vm.$emit('update:modelValue', [start])
    range.findComponent({ name: 'VDatePickerMonth' }).vm.$emit('update:modelValue', [start, end])

    expect(single.emitted('update:modelValue')).toEqual([[start]])
    expect(range.emitted('update:modelValue')).toEqual([[[start, end]]])
  })

  describe('bounds', () => {
    const zone = process.env.TZ

    afterEach(() => {
      process.env.TZ = zone
    })

    it('lets the first day of a date-only min be picked east of UTC', () => {
      process.env.TZ = 'Europe/Berlin'
      const wrapper = mountCalendar({ min: '2026-11-03' })

      expect(pickableDays(wrapper)[0]).toBe('2026-11-03')
    })

    it('lets the last day of a date-only max be picked west of UTC', () => {
      process.env.TZ = 'America/New_York'
      const wrapper = mountCalendar({ max: '2026-11-20' })

      expect(pickableDays(wrapper).at(-1)).toBe('2026-11-20')
    })

    it('lets the day of a min that carries a time be picked', () => {
      const wrapper = mountCalendar({ min: new Date(2026, 10, 3, 14, 20) })

      expect(pickableDays(wrapper)[0]).toBe('2026-11-03')
    })
  })
})

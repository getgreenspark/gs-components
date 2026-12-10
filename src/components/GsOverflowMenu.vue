<script setup lang="ts">
import { computed, mergeProps, nextTick, onBeforeUnmount, onMounted, ref, useAttrs } from "vue";
import { VIcon, VMenu } from "vuetify/components";
import { useTranslate } from "@tolgee/vue";

export interface OverflowMenuItem {
  key: string;
  label: string;
  /** A second, smaller line under the label, e.g. the ID a Copy item copies. */
  description?: string;
  icon?: string;
  /** A destructive action: drawn in red and set apart from the items above it by a line. */
  danger?: boolean;
  /** Copies this text instead of emitting `select`: the item confirms in place and the menu stays open. */
  copyText?: string;
}

type CopyState = "copied" | "failed";

const RESET_MS = 2000;

defineOptions({ name: "GsOverflowMenu", inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    items: OverflowMenuItem[];
    /** The accessible name of the button and of the menu, e.g. "More actions for Fern & Field". */
    label: string;
    /** `plain`: a borderless 36px button, for rows. `outlined`: a bordered 48px button beside other buttons. */
    variant?: "plain" | "outlined";
    icon?: string;
    disabled?: boolean;
  }>(),
  { variant: "plain", icon: "mdi-dots-vertical", disabled: false },
);

const emit = defineEmits<{
  (e: "select", key: string): void;
  (e: "copied", key: string): void;
  (e: "copy-error", key: string, reason: unknown): void;
}>();

const { t } = useTranslate();
const attrs = useAttrs();

const isOpen = ref(false);
// Vuetify puts its own ref on the button in the activator slot, so the button is read from the menu.
const menu = ref<{ activatorEl?: HTMLElement } | null>(null);
// Without scrolling: the button may be out of view when the menu closes.
const focusButton = (): void => menu.value?.activatorEl?.focus({ preventScroll: true });
const panel = ref<HTMLElement | null>(null);
const copyStates = ref<Record<string, CopyState>>({});
// The last copy result, for screen readers.
const status = ref("");
const timers = new Map<string, ReturnType<typeof setTimeout>>();
// One timer for the announcement, so an earlier copy's reset does not clear a newer result.
let statusTimer: ReturnType<typeof setTimeout> | undefined;
let unmounted = false;

// A line goes above the first destructive item, unless it is the first item.
const rows = computed(() =>
  props.items.map((item, index) => ({
    item,
    divider: !!item.danger && index > 0 && !props.items[index - 1]?.danger,
  })),
);

const menuItems = (): HTMLElement[] =>
  Array.from(panel.value?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

/** Focus is in the closing menu, or nowhere: on the body or on an item that is gone. */
function focusIsLost(): boolean {
  const focused = document.activeElement;
  return (
    !focused ||
    focused === document.body ||
    !focused.isConnected ||
    !!panel.value?.contains(focused)
  );
}

function onToggle(open: boolean): void {
  isOpen.value = open;
  if (open) {
    // Focus moves into the menu as it opens, as for any menu button.
    void nextTick(() => menuItems()[0]?.focus());
    return;
  }
  // Closed from inside (Escape, Tab, a click outside while an item had focus), or by Escape wherever focus
  // was: focus goes back to the button. A click outside that already took focus out of the menu leaves it there.
  const byEscape = escapePressed;
  escapePressed = false;
  const focused = document.activeElement;
  if (byEscape ? focusIsLost() : focused && panel.value?.contains(focused)) focusButton();
}

// Vuetify closes the menu on an Escape anywhere in the window, also when focus has dropped to the page.
let escapePressed = false;
function onWindowKeydown(event: KeyboardEvent): void {
  if (event.key === "Escape" && isOpen.value) escapePressed = true;
}
onMounted(() => window.addEventListener("keydown", onWindowKeydown, true));
onBeforeUnmount(() => window.removeEventListener("keydown", onWindowKeydown, true));

function onKeydown(event: KeyboardEvent): void {
  if (event.key === "Enter") {
    const key = (event.target as HTMLElement).closest<HTMLElement>('[role="menuitem"]')?.dataset
      .key;
    const item = props.items.find((candidate) => candidate.key === key);
    if (!item) return;
    // Vuetify's menu takes Enter as a move to the next item in the tab order, and closes the menu as the
    // items are out of it. Enter acts on the item as a click does instead; Space clicks it natively.
    event.preventDefault();
    event.stopPropagation();
    onItemClick(item);
    return;
  }
  const items = menuItems();
  if (!items.length) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  let next: number;
  switch (event.key) {
    case "ArrowDown":
      next = (current + 1) % items.length;
      break;
    case "ArrowUp":
      next = (current - 1 + items.length) % items.length;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = items.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  items[next]?.focus();
}

function showCopyState(key: string, state: CopyState): void {
  copyStates.value = { ...copyStates.value, [key]: state };
  status.value = t.value(state === "copied" ? "copied" : "copy_failed");
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => (status.value = ""), RESET_MS);
  clearTimeout(timers.get(key));
  timers.set(
    key,
    setTimeout(() => {
      copyStates.value = Object.fromEntries(
        Object.entries(copyStates.value).filter(([itemKey]) => itemKey !== key),
      );
    }, RESET_MS),
  );
}

async function copy(item: OverflowMenuItem): Promise<void> {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API is not available");
    await navigator.clipboard.writeText(item.copyText ?? "");
  } catch (reason) {
    if (unmounted) return;
    showCopyState(item.key, "failed");
    emit("copy-error", item.key, reason);
    return;
  }
  if (unmounted) return;
  showCopyState(item.key, "copied");
  emit("copied", item.key);
}

function onItemClick(item: OverflowMenuItem): void {
  if (item.copyText !== undefined) {
    void copy(item);
    return;
  }
  isOpen.value = false;
  emit("select", item.key);
  // After the menu has closed, unless the selected action moved focus elsewhere (a dialog it opened).
  void nextTick(() => {
    if (focusIsLost()) focusButton();
  });
}

const itemLabel = (item: OverflowMenuItem): string => {
  const state = copyStates.value[item.key];
  if (state === "copied") return t.value("copied");
  if (state === "failed") return t.value("copy_failed");
  return item.label;
};

// The name stays the label while the text shows a copy result: the status region announces the result.
const itemName = (item: OverflowMenuItem): string =>
  item.description ? `${item.label} ${item.description}` : item.label;

const itemIcon = (item: OverflowMenuItem): string | undefined => {
  const state = copyStates.value[item.key];
  if (state === "copied") return "mdi-check";
  if (state === "failed") return "mdi-alert-circle-outline";
  return item.icon;
};

onBeforeUnmount(() => {
  unmounted = true;
  for (const timer of timers.values()) clearTimeout(timer);
  clearTimeout(statusTimer);
});
</script>

<template>
  <v-menu
    ref="menu"
    :model-value="isOpen"
    :close-on-content-click="false"
    :disabled="disabled"
    location="bottom end"
    :offset="6"
    @update:model-value="onToggle"
  >
    <template #activator="{ props: menuProps }">
      <button
        type="button"
        v-bind="mergeProps(menuProps, attrs)"
        :class="[
          'gs-overflow-menu__button',
          `gs-overflow-menu__button--${variant}`,
          { 'gs-overflow-menu__button--open': isOpen },
        ]"
        :aria-label="label"
        :disabled="disabled"
      >
        <v-icon :icon="icon" size="22" aria-hidden="true" />
      </button>
    </template>
    <div ref="panel" class="gs-overflow-menu" role="menu" :aria-label="label" @keydown="onKeydown">
      <template v-for="{ item, divider } in rows" :key="item.key">
        <div v-if="divider" class="gs-overflow-menu__divider" role="separator" />
        <button
          type="button"
          role="menuitem"
          tabindex="-1"
          :data-key="item.key"
          :aria-label="itemName(item)"
          :class="[
            'gs-overflow-menu__item',
            {
              'gs-overflow-menu__item--danger': item.danger,
              [`gs-overflow-menu__item--${copyStates[item.key]}`]: copyStates[item.key],
            },
          ]"
          @click="onItemClick(item)"
        >
          <v-icon
            v-if="itemIcon(item)"
            :icon="itemIcon(item)"
            size="18"
            class="gs-overflow-menu__icon"
            aria-hidden="true"
          />
          <span class="gs-overflow-menu__text">
            <span class="gs-overflow-menu__label">{{ itemLabel(item) }}</span>
            <span v-if="item.description" class="gs-overflow-menu__description">
              {{ item.description }}
            </span>
          </span>
        </button>
      </template>
    </div>
  </v-menu>
  <span class="gs-overflow-menu__status" role="status" aria-live="polite">{{ status }}</span>
</template>

<style lang="scss" scoped>
.gs-overflow-menu__button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: var(--grey-scale-100);
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;

  &:focus-visible {
    outline: 2px solid var(--ui-green);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &--plain {
    width: 36px;
    height: 36px;
    border: 0;
    background: transparent;

    &:hover:not(:disabled),
    &.gs-overflow-menu__button--open {
      background: var(--gray-light-ED);
    }
  }

  &--outlined {
    width: 48px;
    height: 48px;
    border: 1px solid var(--gray-light-CC);
    background: var(--gray-light-FF);

    &:hover:not(:disabled),
    &.gs-overflow-menu__button--open {
      border-color: var(--grey-scale-100);
    }
  }
}

.gs-overflow-menu {
  display: flex;
  flex-direction: column;
  min-width: 240px;
  padding: 6px;
  border-radius: 12px;
  background: var(--gray-light-FF);
  // The library's menu shadow, as on GsActionButton's menu.
  box-shadow: 0 4px 4px 0 rgb(0 0 0 / 15%);
  font-family: "Cabin", sans-serif;
}

.gs-overflow-menu__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--ui-black);
  font: inherit;
  font-size: 15px;
  line-height: 20px;
  min-height: 40px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background-color: var(--grey-scale-20);
  }

  &:focus-visible {
    background-color: var(--grey-scale-30);
    outline: none;
  }

  &--danger {
    color: #b3261e;
  }

  &--copied {
    color: var(--ui-green);
  }

  &--failed {
    color: #b3261e;
  }
}

.gs-overflow-menu__icon {
  flex-shrink: 0;
  color: inherit;
}

.gs-overflow-menu__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.gs-overflow-menu__description {
  font-size: 13px;
  line-height: 18px;
  color: var(--grey-scale-80);
  overflow-wrap: anywhere;
}

.gs-overflow-menu__divider {
  height: 1px;
  margin: 4px 8px;
  background: var(--gray-light-ED);
}

// Announces a copy result to screen readers; the item's name does not change.
.gs-overflow-menu__status {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
</style>

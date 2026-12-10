// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import vuetify from "@/plugins/vuetify";

import GsTooltip from "../GsTooltip.vue";

// jsdom has neither; Vuetify's overlay positioning reads them when the tooltip opens.
vi.stubGlobal("visualViewport", new EventTarget());
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

const mounted: VueWrapper[] = [];

// The tooltip opens and closes after a 100ms delay, and renders into a container in the body.
const settle = async () => {
  await flushPromises();
  await new Promise((resolve) => setTimeout(resolve, 150));
  await flushPromises();
};
// The content stays in the page once shown, hidden while the tooltip is closed.
const shownText = () => {
  const content = document.body.querySelector<HTMLElement>(".v-tooltip .v-overlay__content");
  return content && content.style.display !== "none" ? content.textContent : null;
};

function mountTooltip(slots: Record<string, string> = {}) {
  const wrapper = mount(GsTooltip, {
    props: { text: "Order automation" },
    slots,
    attachTo: document.body,
    global: { plugins: [vuetify], stubs: { transition: false } },
  });
  mounted.push(wrapper);
  return wrapper;
}

const buttonActivator = {
  activator: `<template #activator="{ props }">
    <button type="button" class="opener" v-bind="props">Open</button>
  </template>`,
};

describe("GsTooltip", () => {
  afterEach(() => {
    for (const wrapper of mounted.splice(0)) wrapper.unmount();
    document.body.innerHTML = "";
  });

  it("opens on hover and closes when its activator is clicked, so it does not cover what the click opened", async () => {
    const wrapper = mountTooltip(buttonActivator);
    const opener = wrapper.get(".opener");

    await opener.trigger("mouseenter");
    await settle();
    expect(shownText()).toBe("Order automation");

    await opener.trigger("click");
    await settle();
    expect(shownText()).toBeNull();
  });

  it("stays closed after a click while the pointer is still on the activator, and opens again after it leaves", async () => {
    const wrapper = mountTooltip(buttonActivator);
    const opener = wrapper.get(".opener");

    // A click before the hover delay is up: the delayed open does not bring the tooltip back.
    await opener.trigger("mouseenter");
    await opener.trigger("click");
    await settle();
    expect(shownText()).toBeNull();

    await opener.trigger("mouseleave");
    await opener.trigger("mouseenter");
    await settle();
    expect(shownText()).toBe("Order automation");
  });

  it("opens and closes on a tap, since a touch screen cannot hover", async () => {
    const wrapper = mountTooltip(buttonActivator);
    const opener = wrapper.get(".opener");

    await opener.trigger("pointerdown", { pointerType: "touch" });
    await opener.trigger("click");
    await settle();
    expect(shownText()).toBe("Order automation");

    await opener.trigger("pointerdown", { pointerType: "touch" });
    await opener.trigger("click");
    await settle();
    expect(shownText()).toBeNull();
  });

  it("lets a click on its activator reach the elements around it", async () => {
    const onCardClick = vi.fn();
    const wrapper = mount(
      {
        components: { GsTooltip },
        template: `<div class="card" @click="onCardClick">
          <gs-tooltip text="Order automation">
            <template #activator="{ props }"><span class="kind" v-bind="props">K</span></template>
          </gs-tooltip>
        </div>`,
        setup: () => ({ onCardClick }),
      },
      { attachTo: document.body, global: { plugins: [vuetify], stubs: { transition: false } } },
    );
    mounted.push(wrapper);

    await wrapper.get(".kind").trigger("click");
    expect(onCardClick).toHaveBeenCalledTimes(1);
  });

  it("opens and closes on a click on the default info icon", async () => {
    const wrapper = mountTooltip();
    const icon = wrapper.get(".gs-tooltip__icon-wrapper");

    await icon.trigger("click");
    await settle();
    expect(shownText()).toBe("Order automation");

    await icon.trigger("click");
    await settle();
    expect(shownText()).toBeNull();
  });
});

import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import '@anchor-ui/core/tabs';
import type { AuiTabs, TabsChangeDetail } from '@anchor-ui/core/tabs';

/** Tabs 以 `:value` 加 `@aui-change` 綁定（README「綁定表單元件」的依據）；分頁可由 v-for 渲染 */
describe('Vue 3 + <aui-tabs>', () => {
  let wrapper: ReturnType<typeof mount> | undefined;

  afterEach(() => {
    wrapper?.unmount();
  });

  it('binds value / aui-change and follows tabs rendered later', async () => {
    const tab = ref('b');
    const names = ref(['a', 'b']);
    const Host = defineComponent({
      setup: () => () =>
        h(
          'aui-tabs',
          {
            value: tab.value,
            'onAui-change': (event: CustomEvent<TabsChangeDetail>) => {
              tab.value = event.detail.value;
            },
          },
          [
            ...names.value.map((name) =>
              h('button', { slot: 'tab', value: name, key: `t${name}` }, name),
            ),
            ...names.value.map((name) => h('div', { key: `p${name}` }, `panel ${name}`)),
          ],
        ),
    });
    wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.find('aui-tabs').element as AuiTabs;
    const settle = async () => {
      await nextTick();
      await new Promise((resolve) => setTimeout(resolve));
      await el.updateComplete;
    };
    await settle();
    const tabs = () => [...el.querySelectorAll<HTMLElement>('[slot="tab"]')];
    const hidden = () =>
      [...el.querySelectorAll('div')].map((panel) => panel.hasAttribute('hidden'));
    expect(tabs().map((item) => item.getAttribute('aria-selected'))).toEqual(['false', 'true']);
    expect(hidden()).toEqual([true, false]);

    tabs()[0].click();
    await settle();
    expect(tab.value).toBe('a');
    expect(hidden()).toEqual([false, true]);

    names.value = ['a', 'b', 'c'];
    tab.value = 'c';
    await settle();
    expect(tabs().map((item) => item.getAttribute('role'))).toEqual(['tab', 'tab', 'tab']);
    expect(hidden()).toEqual([true, true, false]);
  });
});

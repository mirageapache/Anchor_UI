import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import '@anchor-ui/core/progress';
import '@anchor-ui/core/spinner';
import type { AuiProgress } from '@anchor-ui/core/progress';
import type { AuiSpinner } from '@anchor-ui/core/spinner';

/**
 * Vue 把範本上的屬性當成 property 設定（元件已註冊時）：靜態的 value="40" 以字串傳入，
 * 而 :value 從數字改回 null 時 Vue 會先寫入 0。元件因此接受數字字串，並提供 indeterminate 切換不確定狀態。
 */
describe('Vue 3 + <aui-progress> / <aui-spinner>', () => {
  let wrapper: ReturnType<typeof mount> | undefined;

  afterEach(() => {
    wrapper?.unmount();
  });

  const settle = async (el: { updateComplete: Promise<unknown> }) => {
    await nextTick();
    await el.updateComplete;
  };
  const native = (el: AuiProgress) => el.shadowRoot!.querySelector('progress')!;

  it('renders a static numeric value and max', async () => {
    const Host = defineComponent({
      template: '<aui-progress value="40" max="200" label="上傳"></aui-progress>',
    });
    wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.find('aui-progress').element as AuiProgress;
    await settle(el);
    expect(native(el).getAttribute('value')).toBe('40');
    expect(native(el).getAttribute('max')).toBe('200');
    expect(native(el).getAttribute('aria-label')).toBe('上傳');
  });

  it('switches between determinate and indeterminate with the indeterminate binding', async () => {
    const progress = ref<number | null>(null);
    const Host = defineComponent({
      setup: () => () =>
        h('aui-progress', { value: progress.value ?? 0, indeterminate: progress.value === null }),
    });
    wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.find('aui-progress').element as AuiProgress;
    await settle(el);
    expect(native(el).hasAttribute('value')).toBe(false);

    progress.value = 40;
    await settle(el);
    expect(native(el).getAttribute('value')).toBe('40');

    progress.value = null;
    await settle(el);
    expect(native(el).hasAttribute('value')).toBe(false);
  });

  it('documents why :value alone cannot return to indeterminate', async () => {
    const progress = ref<number | null>(40);
    const Host = defineComponent({
      setup: () => () => h('aui-progress', { value: progress.value }),
    });
    wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.find('aui-progress').element as AuiProgress;
    await settle(el);
    progress.value = null;
    await settle(el);
    // Vue 對數字型的 property 寫入 0 而不是 null：元件無法分辨，因此提供 indeterminate
    expect(el.value).toBe(0);
  });

  it('names the spinner from label and makes it decorative with an empty one', async () => {
    const label = ref<string | undefined>('正在儲存');
    const Host = defineComponent({
      setup: () => () => h('aui-spinner', { size: 'sm', label: label.value }),
    });
    wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.find('aui-spinner').element as AuiSpinner;
    await settle(el);
    const base = () => el.shadowRoot!.querySelector('[part="base"]')!;
    expect(base().getAttribute('role')).toBe('progressbar');
    expect(base().getAttribute('aria-label')).toBe('正在儲存');
    label.value = '';
    await settle(el);
    expect(base().getAttribute('aria-hidden')).toBe('true');
  });
});

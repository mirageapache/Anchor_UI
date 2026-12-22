import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick, ref } from 'vue';
import '@anchor-ui/core/switch';
import '@anchor-ui/core/checkbox';
import type { AuiSwitch } from '@anchor-ui/core/switch';
import type { AuiCheckbox } from '@anchor-ui/core/checkbox';

/**
 * Switch / Checkbox 綁定的是 `checked`（README「表單雙向綁定」的依據）：
 * `v-model` 綁的是 `value`，不適用；以 `:checked` 加 `@change` 綁定。
 */
describe.each(['aui-switch', 'aui-checkbox'] as const)('Vue 3 binding of <%s>', (tag) => {
  let wrapper: ReturnType<typeof mount> | undefined;

  afterEach(() => {
    wrapper?.unmount();
  });

  const mountWith = (initial: boolean) => {
    const flag = ref(initial);
    const Host = defineComponent({
      setup: () => () =>
        h('form', [
          h(tag, {
            name: 'flag',
            checked: flag.value,
            onChange: (event: Event) => {
              flag.value = (event.target as AuiSwitch | AuiCheckbox).checked;
            },
          }),
        ]),
    });
    wrapper = mount(Host, { attachTo: document.body });
    const el = wrapper.find(tag).element as AuiSwitch | AuiCheckbox;
    return { flag, el, form: wrapper.find('form').element as HTMLFormElement };
  };

  it('sets the checked property from the bound value and follows changes', async () => {
    const { flag, el, form } = mountWith(true);
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(new FormData(form).get('flag')).toBe('on');

    flag.value = false;
    await nextTick();
    expect(el.checked).toBe(false);
    expect(new FormData(form).has('flag')).toBe(false);
  });

  it('reports a user toggle through change with checked already updated', async () => {
    const { flag, el } = mountWith(false);
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLInputElement>('.control')!.click();
    await nextTick();
    expect(flag.value).toBe(true);
    expect(el.checked).toBe(true);
  });
});

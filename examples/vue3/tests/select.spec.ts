import { describe, it, expect, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import SelectBinding from './fixtures/SelectBinding.vue';
import type { AuiSelect } from '@anchor-ui/core/select';
import type { AuiSegmented } from '@anchor-ui/core/segmented';

/** MutationObserver 的回呼與 Lit 的渲染都在 microtask 之後 */
async function settle(el: { updateComplete: Promise<unknown> }): Promise<void> {
  await nextTick();
  await new Promise((resolve) => setTimeout(resolve));
  await el.updateComplete;
}

describe('Vue 3 + <aui-select> / declarative <option>', () => {
  let wrapper: ReturnType<typeof mount<typeof SelectBinding>> | undefined;

  afterEach(() => {
    wrapper?.unmount();
  });

  const setup = async () => {
    wrapper = mount(SelectBinding, { attachTo: document.body });
    const select = wrapper.find('#model').element as AuiSelect;
    const segmented = wrapper.find('#mode').element as AuiSegmented;
    await settle(select);
    await settle(segmented);
    const control = select.shadowRoot!.querySelector<HTMLSelectElement>('.control')!;
    return { select, segmented, control, form: wrapper.find('form').element as HTMLFormElement };
  };

  it('renders v-for options into the select and applies the bound value', async () => {
    const { select, control, form } = await setup();
    expect([...control.options].map((option) => option.textContent)).toEqual([
      'Pick a model',
      'Alpha',
      'Beta',
    ]);
    expect(select.value).toBe('b');
    expect(control.value).toBe('b');
    expect(new FormData(form).get('model')).toBe('b');
  });

  it('binds v-model in both directions', async () => {
    const { select, control } = await setup();
    control.value = 'a';
    control.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await nextTick();
    expect(wrapper!.vm.model).toBe('a');

    wrapper!.vm.model = 'b';
    await settle(select);
    expect(control.value).toBe('b');
  });

  it('follows options added later, including one matching the current value', async () => {
    const { select, control } = await setup();
    wrapper!.vm.model = 'c';
    await settle(select);
    expect(select.value).toBe('c');
    // 沒有對應的選項：顯示提示文字（第 0 個選項），不算選取
    expect(control.selectedIndex).toBe(0);
    expect(select.selectedIndex).toBe(-1);

    wrapper!.vm.models.push({ id: 'c', name: 'Gamma' });
    await settle(select);
    expect(control.value).toBe('c');
  });

  it('builds the segmented options from <option> children', async () => {
    const { segmented, form } = await setup();
    expect(segmented.options).toEqual([
      { value: 'encode', label: 'Encode' },
      { value: 'decode', label: 'Decode' },
    ]);
    segmented.shadowRoot!.querySelectorAll<HTMLButtonElement>('.option')[1].click();
    await nextTick();
    expect(wrapper!.vm.mode).toBe('decode');
    expect(new FormData(form).get('mode')).toBe('decode');
  });
});

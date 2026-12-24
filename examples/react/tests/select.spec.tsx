import { act, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import '@anchor-ui/core/select';
import type { AuiSelect } from '@anchor-ui/core/select';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let container: HTMLElement | undefined;

afterEach(async () => {
  await act(async () => root?.unmount());
  container?.remove();
  root = undefined;
  container = undefined;
});

function Host() {
  const [model, setModel] = useState('b');
  const [models, setModels] = useState(['a', 'b']);
  return (
    <form>
      <aui-select
        name="model"
        value={model}
        onInput={(event) => setModel(event.currentTarget.value)}
      >
        {models.map((id) => (
          <option key={id} value={id}>
            {id.toUpperCase()}
          </option>
        ))}
      </aui-select>
      <output>{model}</output>
      <button type="button" onClick={() => setModels([...models, 'c'])}>
        add
      </button>
    </form>
  );
}

/** MutationObserver 的回呼與 Lit 的渲染都在 microtask 之後 */
const settle = async (el: AuiSelect) => {
  await act(async () => new Promise((resolve) => setTimeout(resolve)));
  await el.updateComplete;
};

describe('React 19 + <aui-select>', () => {
  it('renders mapped <option> children, binds value / onInput and follows new options', async () => {
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    await act(async () => root!.render(<Host />));
    const el = container.querySelector<AuiSelect>('aui-select')!;
    await settle(el);
    const control = el.shadowRoot!.querySelector<HTMLSelectElement>('.control')!;
    expect([...control.options].map((option) => option.value)).toEqual(['a', 'b']);
    expect(control.value).toBe('b');
    expect(new FormData(container.querySelector('form')!).get('model')).toBe('b');

    control.value = 'a';
    // happy-dom 不會把 Shadow DOM 內的事件重新指向 host：直接在 host 上分派
    await act(async () => {
      el.value = 'a';
      el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    });
    expect(container.querySelector('output')!.textContent).toBe('a');

    await act(async () => container!.querySelector('button')!.click());
    await settle(el);
    expect([...control.options].map((option) => option.value)).toEqual(['a', 'b', 'c']);
    expect(el.value).toBe('a');
  });
});

import { act, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import '@anchor-ui/core/switch';
import '@anchor-ui/core/checkbox';
import type { AuiSwitch } from '@anchor-ui/core/switch';
import type { AuiCheckbox } from '@anchor-ui/core/checkbox';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let container: HTMLElement | undefined;

afterEach(async () => {
  await act(async () => root?.unmount());
  container?.remove();
  root = undefined;
  container = undefined;
});

/**
 * Switch / Checkbox 綁定的是 `checked`（README「表單雙向綁定」的依據）：`checked` 加 `onChange`。
 */
describe.each(['aui-switch', 'aui-checkbox'] as const)('React 19 binding of <%s>', (Tag) => {
  function Host({ initial }: { initial: boolean }) {
    const [flag, setFlag] = useState(initial);
    return (
      <form>
        <Tag
          name="flag"
          checked={flag}
          onChange={(event) => setFlag(event.currentTarget.checked)}
        />
        <output>{String(flag)}</output>
        <button type="button" onClick={() => setFlag(false)}>
          off
        </button>
      </form>
    );
  }

  async function mount(initial: boolean) {
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    await act(async () => root!.render(<Host initial={initial} />));
    const el = container.querySelector<AuiSwitch | AuiCheckbox>(Tag)!;
    await el.updateComplete;
    return { el, page: container };
  }

  it('sets the checked property and follows state changes', async () => {
    const { el, page } = await mount(true);
    expect(el.checked).toBe(true);
    expect(new FormData(page.querySelector('form')!).get('flag')).toBe('on');

    await act(async () => page.querySelector('button')!.click());
    expect(el.checked).toBe(false);
  });

  it('reports a user toggle through onChange with checked already updated', async () => {
    const { el, page } = await mount(false);
    await act(async () => el.shadowRoot!.querySelector<HTMLInputElement>('.control')!.click());
    expect(page.querySelector('output')!.textContent).toBe('true');
    expect(el.checked).toBe(true);
  });
});

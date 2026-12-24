import { describe, it, expect } from 'vitest';
import { Component, CUSTOM_ELEMENTS_SCHEMA, provideZoneChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import '@anchor-ui/core/select';
import type { AuiSelect } from '@anchor-ui/core/select';

/**
 * <aui-select>：原生 <option> 由 @for 渲染，值以 [(ngModel)] + ngDefaultControl 雙向綁定（README「綁定表單元件」的依據）
 */
@Component({
  selector: 'app-select-host',
  imports: [FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <aui-select name="model" [(ngModel)]="model" ngDefaultControl>
      @for (item of models; track item) {
        <option [value]="item">{{ item }}</option>
      }
    </aui-select>
  `,
})
class SelectHostComponent {
  model = 'b';
  models = ['a', 'b'];
}

describe('Angular + <aui-select>', () => {
  it('renders @for options and binds [(ngModel)] in both directions', async () => {
    await TestBed.configureTestingModule({
      imports: [SelectHostComponent],
      providers: [provideZoneChangeDetection({ eventCoalescing: true })],
    }).compileComponents();
    const fixture = TestBed.createComponent(SelectHostComponent);
    const settle = async (el: AuiSelect) => {
      fixture.detectChanges();
      await fixture.whenStable();
      await new Promise((resolve) => setTimeout(resolve));
      await el.updateComplete;
    };
    fixture.detectChanges();
    const el = (fixture.nativeElement as HTMLElement).querySelector<AuiSelect>('aui-select')!;
    await settle(el);
    const control = el.shadowRoot!.querySelector<HTMLSelectElement>('.control')!;
    expect([...control.options].map((option) => option.value)).toEqual(['a', 'b']);
    expect(control.value).toBe('b');

    // happy-dom 不會把 Shadow DOM 內的事件重新指向 host：直接在 host 上分派
    el.value = 'a';
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await settle(el);
    expect(fixture.componentInstance.model).toBe('a');

    fixture.componentInstance.model = 'b';
    await settle(el);
    expect(el.value).toBe('b');
    expect(control.value).toBe('b');
  });
});

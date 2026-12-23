import { describe, it, expect } from 'vitest';
import { Component, CUSTOM_ELEMENTS_SCHEMA, provideZoneChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import '@anchor-ui/core/switch';
import '@anchor-ui/core/checkbox';
import type { AuiSwitch } from '@anchor-ui/core/switch';
import type { AuiCheckbox } from '@anchor-ui/core/checkbox';

/**
 * Switch / Checkbox 綁定的是 `checked`（README「綁定表單元件」的依據）：`[checked]` 加 `(change)`，
 * `ngModel` / `ngDefaultControl` 綁的是 `value`，不適用。
 */
@Component({
  selector: 'app-checkable-host',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <aui-switch [checked]="enabled" (change)="enabled = $any($event.target).checked"></aui-switch>
    <aui-checkbox [checked]="agreed" (change)="agreed = $any($event.target).checked"></aui-checkbox>
  `,
})
class CheckableHostComponent {
  enabled = true;
  agreed = false;
}

describe('Angular binding of <aui-switch> / <aui-checkbox>', () => {
  it('sets checked from the bound value and reports user toggles through change', async () => {
    await TestBed.configureTestingModule({
      imports: [CheckableHostComponent],
      providers: [provideZoneChangeDetection({ eventCoalescing: true })],
    }).compileComponents();
    const fixture = TestBed.createComponent(CheckableHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const toggle = host.querySelector<AuiSwitch>('aui-switch')!;
    const box = host.querySelector<AuiCheckbox>('aui-checkbox')!;
    await toggle.updateComplete;
    await box.updateComplete;
    expect(toggle.checked).toBe(true);
    expect(box.checked).toBe(false);

    toggle.shadowRoot!.querySelector<HTMLInputElement>('.control')!.click();
    box.shadowRoot!.querySelector<HTMLInputElement>('.control')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.enabled).toBe(false);
    expect(fixture.componentInstance.agreed).toBe(true);

    fixture.componentInstance.agreed = false;
    fixture.detectChanges();
    expect(box.checked).toBe(false);
  });
});

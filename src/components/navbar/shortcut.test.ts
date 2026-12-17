import { expect } from '@open-wc/testing';
import {
  ariaKeyShortcut,
  isPlainShortcut,
  matchShortcut,
  parseShortcut,
  shortcutLabel,
} from './shortcut.js';

const key = (init: KeyboardEventInit) => new KeyboardEvent('keydown', init);

describe('navbar shortcut', () => {
  describe('parseShortcut', () => {
    it('resolves mod to Meta on Apple platforms and Ctrl elsewhere', () => {
      expect(parseShortcut('mod+k', true)).to.deep.equal({
        ctrl: false,
        meta: true,
        alt: false,
        shift: false,
        key: 'k',
      });
      expect(parseShortcut('Mod+K', false)).to.include({ ctrl: true, meta: false, key: 'k' });
    });

    it('accepts explicit modifiers and a single symbol key', () => {
      expect(parseShortcut('ctrl+shift+f', true)).to.include({ ctrl: true, shift: true, key: 'f' });
      expect(parseShortcut('/', false)).to.include({ ctrl: false, meta: false, key: '/' });
    });

    it('trims spaces around + and spells the plus key as plus', () => {
      expect(parseShortcut('mod + k', false)).to.include({ ctrl: true, key: 'k' });
      expect(parseShortcut('mod+plus', false)).to.include({ ctrl: true, key: '+' });
      expect(ariaKeyShortcut(parseShortcut('mod+plus', false)!)).to.equal('Control+Plus');
    });

    it('rejects malformed values', () => {
      for (const value of ['', 'mod+', 'mod+kk', 'hyper+k', 'mod+ ', null, undefined]) {
        expect(parseShortcut(value, false), String(value)).to.be.null;
      }
    });
  });

  describe('matchShortcut', () => {
    const modK = parseShortcut('mod+k', false)!;

    it('requires exactly the configured modifiers', () => {
      expect(matchShortcut(key({ key: 'k', code: 'KeyK', ctrlKey: true }), modK)).to.be.true;
      expect(matchShortcut(key({ key: 'k', code: 'KeyK' }), modK)).to.be.false;
      expect(matchShortcut(key({ key: 'K', code: 'KeyK', ctrlKey: true, shiftKey: true }), modK)).to
        .be.false;
      expect(matchShortcut(key({ key: 'k', code: 'KeyK', ctrlKey: true, altKey: true }), modK)).to
        .be.false;
    });

    it('falls back to the physical key only when the key is not a Latin letter', () => {
      expect(matchShortcut(key({ key: 'ㄜ', code: 'KeyK', ctrlKey: true }), modK)).to.be.true;
      expect(matchShortcut(key({ key: 't', code: 'KeyK', ctrlKey: true }), modK)).to.be.false;
      expect(matchShortcut(key({ key: 'k', code: 'KeyV', ctrlKey: true }), modK)).to.be.true;
    });

    it('ignores Shift for symbol keys, which often need it to be typed', () => {
      const question = parseShortcut('?', false)!;
      expect(matchShortcut(key({ key: '?', code: 'Slash', shiftKey: true }), question)).to.be.true;
      expect(isPlainShortcut(question)).to.be.true;
      expect(isPlainShortcut(modK)).to.be.false;
    });

    it('does not treat AltGr (Ctrl+Alt on Windows) as a Ctrl+Alt shortcut', () => {
      const ctrlAltA = parseShortcut('ctrl+alt+a', false)!;
      const altGr = key({
        key: 'ą',
        code: 'KeyA',
        ctrlKey: true,
        altKey: true,
        modifierAltGraph: true,
      });
      expect(matchShortcut(altGr, ctrlAltA)).to.be.false;
      const real = key({ key: 'a', code: 'KeyA', ctrlKey: true, altKey: true });
      expect(matchShortcut(real, ctrlAltA)).to.be.true;
    });

    it('matches symbols typed with AltGr or Option', () => {
      const at = parseShortcut('@', false)!;
      // 德文鍵盤：AltGr+Q
      const altGr = key({
        key: '@',
        code: 'KeyQ',
        ctrlKey: true,
        altKey: true,
        modifierAltGraph: true,
      });
      expect(matchShortcut(altGr, at)).to.be.true;
      // macOS 部分配置：Option+2
      expect(matchShortcut(key({ key: '@', code: 'Digit2', altKey: true }), at)).to.be.true;
      // 但 Ctrl+@ 不是 @
      expect(matchShortcut(key({ key: '@', code: 'Digit2', ctrlKey: true }), at)).to.be.false;
    });

    it('ignores keys being processed by an IME', () => {
      const altK = parseShortcut('alt+k', false)!;
      expect(matchShortcut(key({ key: 'Process', code: 'KeyK', altKey: true }), altK)).to.be.false;
    });

    it('matches digits by key or physical key', () => {
      const digit = parseShortcut('alt+1', true)!;
      expect(matchShortcut(key({ key: '¡', code: 'Digit1', altKey: true }), digit)).to.be.true;
    });
  });

  describe('labels', () => {
    it('builds aria-keyshortcuts values', () => {
      expect(ariaKeyShortcut(parseShortcut('mod+k', true)!)).to.equal('Meta+K');
      expect(ariaKeyShortcut(parseShortcut('mod+shift+f', false)!)).to.equal('Control+Shift+F');
      expect(ariaKeyShortcut(parseShortcut('/', false)!)).to.equal('/');
    });

    it('builds keycap text per platform', () => {
      expect(shortcutLabel(parseShortcut('mod+k', true)!, true)).to.equal('⌘K');
      expect(shortcutLabel(parseShortcut('mod+k', false)!, false)).to.equal('Ctrl K');
      expect(shortcutLabel(parseShortcut('mod+shift+p', true)!, true)).to.equal('⇧⌘P');
      expect(shortcutLabel(parseShortcut('alt+shift+p', false)!, false)).to.equal('Alt Shift P');
      expect(shortcutLabel(parseShortcut('/', true)!, true)).to.equal('/');
    });
  });
});

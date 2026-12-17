import { expect } from '@open-wc/testing';
import { emulateMedia } from '@web/test-runner-commands';
import { sharedState } from './internal/shared-state.js';
import { getTheme, getThemePreference, setTheme, toggleTheme } from './theme.js';

describe('theme', () => {
  const html = document.documentElement;

  afterEach(async () => {
    setTheme('light', { transition: false });
    html.removeAttribute('data-theme');
    html.classList.remove('theme-transitioning');
    await emulateMedia({ colorScheme: 'light' });
  });

  /** 等待 media query 的 change 事件送達 */
  const nextTask = () => new Promise((resolve) => setTimeout(resolve, 50));

  describe('system preference', () => {
    it('applies the OS colour scheme and reports the preference separately', async () => {
      await emulateMedia({ colorScheme: 'dark' });
      setTheme('system', { transition: false });
      expect(html.getAttribute('data-theme')).to.equal('dark');
      expect(html.getAttribute('data-theme-preference')).to.equal('system');
      expect(getTheme()).to.equal('dark');
      expect(getThemePreference()).to.equal('system');
    });

    it('follows later OS changes until a fixed theme is set', async () => {
      await emulateMedia({ colorScheme: 'light' });
      setTheme('system', { transition: false });
      expect(getTheme()).to.equal('light');

      await emulateMedia({ colorScheme: 'dark' });
      await nextTask();
      expect(getTheme(), 'follows the OS to dark').to.equal('dark');
      expect(html.classList.contains('theme-transitioning'), 'OS changes transition').to.be.true;

      setTheme('light', { transition: false });
      expect(html.hasAttribute('data-theme-preference')).to.be.false;
      expect(getThemePreference()).to.equal('light');
      await emulateMedia({ colorScheme: 'light' });
      await emulateMedia({ colorScheme: 'dark' });
      await nextTask();
      expect(getTheme(), 'no longer follows the OS').to.equal('light');
    });

    it('keeps a single page-wide media listener when called repeatedly', async () => {
      const shared = sharedState<{ listener?: unknown }>('theme@1', () => ({}));
      const removed: unknown[] = [];
      const original = MediaQueryList.prototype.removeEventListener;
      MediaQueryList.prototype.removeEventListener = function (
        this: MediaQueryList,
        ...args: Parameters<MediaQueryList['removeEventListener']>
      ) {
        removed.push(args[1]);
        return original.apply(this, args);
      };
      try {
        setTheme('system', { transition: false });
        const first = shared.listener;
        setTheme('system', { transition: false });
        expect(removed).to.include(first);
        const second = shared.listener;
        setTheme('dark', { transition: false });
        expect(removed).to.include(second);
        expect(shared.listener).to.be.undefined;
      } finally {
        MediaQueryList.prototype.removeEventListener = original;
      }
    });

    it('stops following when an older copy (or a direct attribute write) sets a fixed theme', async () => {
      await emulateMedia({ colorScheme: 'light' });
      setTheme('system', { transition: false });
      // 舊版副本的 setTheme('dark') 只改 data-theme，不知道 data-theme-preference
      html.setAttribute('data-theme', 'dark');
      await emulateMedia({ colorScheme: 'dark' });
      await nextTask();
      await emulateMedia({ colorScheme: 'light' });
      await nextTask();
      expect(getTheme(), 'the fixed theme stays').to.equal('dark');
      expect(getThemePreference()).to.equal('dark');
      expect(html.hasAttribute('data-theme-preference')).to.be.false;
    });

    it('stops following when another copy removed the preference attribute', async () => {
      await emulateMedia({ colorScheme: 'light' });
      setTheme('system', { transition: false });
      html.removeAttribute('data-theme-preference');
      await emulateMedia({ colorScheme: 'dark' });
      await nextTask();
      expect(getTheme()).to.equal('light');
    });

    it('switches to the opposite fixed theme with toggleTheme()', async () => {
      await emulateMedia({ colorScheme: 'dark' });
      setTheme('system', { transition: false });
      expect(toggleTheme()).to.equal('light');
      expect(getThemePreference()).to.equal('light');
    });
  });

  it('switches between light and dark via <html data-theme>', () => {
    setTheme('dark');
    expect(html.getAttribute('data-theme')).to.equal('dark');
    expect(getTheme()).to.equal('dark');

    setTheme('light');
    expect(html.hasAttribute('data-theme')).to.be.false;
    expect(getTheme()).to.equal('light');
  });

  it('applies the transition class briefly by default', async () => {
    setTheme('dark');
    expect(html.classList.contains('theme-transitioning')).to.be.true;
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(html.classList.contains('theme-transitioning')).to.be.false;
  });

  it('shares the pending timer page-wide, so another copy of the library does not cut the transition short', async () => {
    // 另一份元件庫會從同一個 key 取得同一份狀態
    const shared = sharedState<{ timer?: ReturnType<typeof setTimeout> }>('theme@1', () => ({}));
    setTheme('dark');
    const first = shared.timer;
    expect(first, 'the timer is stored in the shared state').to.not.be.undefined;
    // 模擬另一份元件庫在轉場中途再次切換：取消前一個計時器並登記自己的
    await new Promise((resolve) => setTimeout(resolve, 150));
    clearTimeout(shared.timer);
    shared.timer = setTimeout(() => html.classList.remove('theme-transitioning'), 250);
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(html.classList.contains('theme-transitioning'), 'at t=300').to.be.true;
    clearTimeout(shared.timer);
  });

  it('keeps the transition class for the full duration after the last of several rapid toggles', async () => {
    setTheme('dark');
    await new Promise((resolve) => setTimeout(resolve, 150));
    setTheme('light');
    // 第一次切換的計時器（t=250）不可在第二次轉場進行到一半時移除 class
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(html.classList.contains('theme-transitioning'), 'at t=300').to.be.true;
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(html.classList.contains('theme-transitioning'), 'at t=450').to.be.false;
  });

  it('skips the transition class when transition is false', () => {
    setTheme('dark', { transition: false });
    expect(getTheme()).to.equal('dark');
    expect(html.classList.contains('theme-transitioning')).to.be.false;
  });

  it('toggles and returns the new theme', () => {
    expect(toggleTheme()).to.equal('dark');
    expect(toggleTheme()).to.equal('light');
    expect(getTheme()).to.equal('light');
  });

  describe('transition styles (dist/styles.css; run pnpm build first)', () => {
    let link: HTMLLinkElement;

    before(async () => {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/dist/styles.css';
      document.head.appendChild(link);
      await new Promise((resolve) => {
        link.onload = resolve;
        link.onerror = resolve;
      });
    });

    after(async () => {
      link.remove();
      await emulateMedia({ reducedMotion: 'no-preference' });
    });

    it('limits the transition to colour properties, and to 0.01ms under reduced motion', async () => {
      const probe = document.createElement('div');
      document.body.appendChild(probe);
      try {
        await emulateMedia({ reducedMotion: 'no-preference' });
        setTheme('dark');
        const animated = getComputedStyle(probe);
        expect(animated.transitionProperty).to.equal(
          'background-color, color, border-color, box-shadow',
        );
        expect(parseFloat(animated.transitionDuration)).to.be.above(0.1);

        await emulateMedia({ reducedMotion: 'reduce' });
        const reduced = getComputedStyle(probe);
        // 屬性清單不變（否則版面變更也會變成轉場），只有時長被壓到 0.01ms
        expect(reduced.transitionProperty).to.equal(
          'background-color, color, border-color, box-shadow',
        );
        const durations = reduced.transitionDuration.split(',').map((value) => parseFloat(value));
        expect(Math.max(...durations)).to.be.below(0.001);
      } finally {
        probe.remove();
      }
    });
  });
});

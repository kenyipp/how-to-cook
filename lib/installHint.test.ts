import { describe, expect, it } from 'vitest';

import { getInstallHint } from './installHint';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const IPAD = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
const base = { userAgent: IPHONE, maxTouchPoints: 5, isStandalone: false, isDismissed: false, hasPrompt: false };

describe('getInstallHint', () => {
  it('tells an iPhone how to add the site, since it offers no prompt of its own', () => {
    expect(getInstallHint(base)).toBe('ios');
  });

  it('knows an iPad that calls itself a Mac by its touch screen', () => {
    expect(getInstallHint({ ...base, userAgent: IPAD })).toBe('ios');
    expect(getInstallHint({ ...base, userAgent: IPAD, maxTouchPoints: 0 })).toBeNull();
  });

  it('offers a button where the browser has a prompt', () => {
    expect(getInstallHint({ ...base, userAgent: 'Android', hasPrompt: true })).toBe('prompt');
  });

  it('says nothing once installed or dismissed', () => {
    expect(getInstallHint({ ...base, isStandalone: true })).toBeNull();
    expect(getInstallHint({ ...base, isDismissed: true })).toBeNull();
  });
});

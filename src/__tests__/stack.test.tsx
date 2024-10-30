import { describe, expect, it } from 'vitest';
import { isTopmostOverlay } from '../use-overlay';

describe('overlay stack ordering', () => {
  it('topmost is the last opened', () => {
    const stack = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
    expect(isTopmostOverlay(stack, 'c')).toBe(true);
    expect(isTopmostOverlay(stack, 'a')).toBe(false);
  });

  it('returns false on empty stack', () => {
    expect(isTopmostOverlay([], 'x')).toBe(false);
  });
});

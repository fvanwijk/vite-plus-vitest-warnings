import { describe, it, expect } from 'vite-plus/test';

describe('Example', () => {
  it('should pass', () => {
    expect(1 + 1).toBe(2);
  });

  it('should demonstrate mixed version warnings', () => {
    // This test file is minimal to reproduce:
    // - pnpm install warnings (unmet peer dependencies)
    // - vp test run --coverage warnings (mixed versions)
    expect(true).toBe(true);
  });
});

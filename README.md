# Vite+ Vitest Peer Dependency Warnings

Minimal reproduction for Vite+ mixed version warnings and unmet peer dependencies when using `@vitest/ui` and `@vitest/coverage-v8`.

## Issue

When running Vite+ projects with `@vitest/ui` and `@vitest/coverage-v8` installed, both `vite` and `vitest` are aliased to Vite+-provided packages, causing:

1. **Mixed version warnings** from Vitest plugins
2. **Unmet peer dependency warnings** from pnpm

These are cosmetic issues—all functionality works correctly. The warnings are false positives due to how Vite+ handles tool aliasing.

## Reproduction Steps

### 1. Install Dependencies

```bash
vp install
```

Expected output includes:

```
 WARN  Issues with peer dependencies found
.
├─┬ @vitest/ui 4.1.0
│ └── ✕ unmet peer vitest@4.1.0: found 0.1.13
├─┬ @vitest/coverage-v8 4.1.0
│ └── ✕ unmet peer vitest@4.1.0: found 0.1.13
├─┬ @voidzero-dev/vite-plus-test 0.1.13
│ └── ✕ unmet peer vite@"^6.0.0 || ^7.0.0 || ^8.0.0-0": found 0.1.13
...
```

### 2. Run Tests in watch mode with coverage and UI

```bash
vp run test
```

Expected output includes:

```
Loaded  vitest@0.1.13  and  @vitest/ui@4.1.0 .
Running mixed versions is not supported and may lead into bugs
Update your dependencies and make sure the versions match.

Loaded  vitest@0.1.13  and  @vitest/coverage-v8@4.1.0 .
Running mixed versions is not supported and may lead into bugs
Update your dependencies and make sure the versions match.
```

Despite the warnings, tests will pass, coverage will be generated and the UI opens (watch mode so that the UI keeps working).

## Why This Happens

In `package.json`, Vite+ projects alias the build tools:

```json
{
  "devDependencies": {
    "vite": "npm:@voidzero-dev/vite-plus-core@latest",
    "vitest": "npm:@voidzero-dev/vite-plus-test@latest",
    "@vitest/ui": "4.1.0",
    "@vitest/coverage-v8": "4.1.0"
  },
  "pnpm": {
    "overrides": {
      "vite": "npm:@voidzero-dev/vite-plus-core@latest",
      "vitest": "npm:@voidzero-dev/vite-plus-test@latest"
    }
  }
}
```

- The Vite+ packages are version `0.1.13` but internally bundle Vitest 4.1.0 and Vite 8.0+
- External plugins like `@vitest/ui@4.1.0` and `@vitest/coverage-v8@4.1.0` check version compatibility
- They see `vitest@0.1.13` (the alias) rather than the actual bundled version
- Package managers see mismatched peer dependency ranges and warn about unmet peers

## Actual Impact

- ✅ Tests run successfully
- ✅ Coverage reports generate correctly
- ✅ UI works properly
- ⚠️ Console output is noisy with false-positive warnings

This is purely a cosmetic issue—functionality is unaffected.

## Expected Behavior

1. No mixed version warnings (versions are actually compatible)
2. Clean peer dependency resolution from package managers
3. Clear documentation that this is expected behavior with Vite+

## Related Issue

This is a report for the Vite+ project: https://github.com/voidzero-dev/vite-plus/issues/1101

## Files in This Repo

- `package.json` — Vite+ project with @vitest/ui and @vitest/coverage-v8
- `vite.config.ts` — Minimal Vite+ config with test options enabled
- `tsconfig.json` — TypeScript configuration
- `src/example.test.ts` — Single test file to demonstrate the issue

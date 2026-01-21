# Issue Report: tsx doesn't respect package.json exports field, transpiles source files instead

## Description

tsx does not properly respect the `package.json` `exports` field when resolving modules. Instead of using the built files specified in `exports`, tsx finds and transpiles TypeScript source files from `node_modules`, which can cause module resolution failures.

## Expected Behavior

When a package has:
- TypeScript source files in `lib/` directory
- Built JavaScript files in `dist/` directory
- `package.json` `exports` field pointing to `dist/` files

tsx should use the built files from `dist/` as specified in the `exports` field, just like Node.js does.

## Actual Behavior

tsx finds and transpiles the TypeScript source files from `lib/` instead of respecting the `exports` field. When those transpiled files import from other packages, module resolution can fail because the transpilation context doesn't properly handle package.json exports.

## Reproduction

### Using the MRE

1. Clone and install:
   ```bash
   npm install
   ```

2. Run the test with tsx (demonstrates the issue):
   ```bash
   npm run test:tastytrade-tsx
   # or: npm test
   # or: tsx src/test-tastytrade.ts
   ```

3. **Expected error:**
   ```
   SyntaxError: The requested module '@dxfeed/dxlink-api' does not provide an export named 'DXLinkFeed'
       at /path/to/node_modules/@tastytrade/api/lib/quote-streamer.ts:1
   ```

4. Run with Node.js directly (shows correct behavior):
   ```bash
   npm run test:tastytrade-node
   # or: npm run build && node dist/test-tastytrade.js
   ```

### What's Happening

The test file (`src/test-tastytrade.ts`) simply imports from `@tastytrade/api`:
```typescript
import TastytradeClient from '@tastytrade/api';
```

This fails because:
- `@tastytrade/api` has TypeScript sources in `lib/` and built files in `dist/`
- The `package.json` `exports` field points to `dist/tastytrade-api.js`
- tsx transpiles `lib/quote-streamer.ts` instead of using the built file
- When that transpiled file imports from `@dxfeed/dxlink-api`, module resolution fails

## Example Package Structure

The MRE includes an example package that demonstrates the issue:

```
example-package/
├── lib/
│   └── index.ts          # TypeScript source (should NOT be used)
├── dist/
│   ├── index.js          # Built JavaScript (SHOULD be used)
│   └── index.d.ts        # Type definitions
└── package.json          # exports field points to dist/
```

## Error Example

When tsx transpiles `lib/index.ts` instead of using `dist/index.js`, and that file imports from another package, you may see errors like:

```
SyntaxError: The requested module '@external/dependency' does not provide an export named 'SomeExport'
```

This happens because tsx's transpilation context doesn't properly resolve the package.json exports from the dependency.

## Environment

- Node.js version: [Your version]
- tsx version: 4.21.0
- TypeScript version: 5.6.3
- OS: [Your OS]

## Additional Context

This is a minimal example. The same issue occurs with real-world packages that:
- Ship both source and built files
- Use the `exports` field correctly
- Have dependencies that also use `exports` fields

The workaround is to compile TypeScript first and run with Node.js directly, which correctly respects the `exports` field.

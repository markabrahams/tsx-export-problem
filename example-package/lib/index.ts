/**
 * TypeScript source file - this should NOT be used by consumers
 * The package.json exports field points to dist/index.js
 * 
 * When tsx transpiles this file, it tries to import from @external/dependency
 * but the module resolution fails because tsx doesn't properly handle
 * the package.json exports field in the transpilation context.
 */

import { SomeExport } from '@external/dependency';

export function exampleFunction() {
  return SomeExport.doSomething();
}

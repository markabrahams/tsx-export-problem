/**
 * Built JavaScript file - this is what should be used
 * The package.json exports field correctly points here
 * 
 * This file works correctly because Node.js respects the exports field
 * and resolves @external/dependency correctly.
 */

import { SomeExport } from '@external/dependency';

export function exampleFunction() {
  return SomeExport.doSomething();
}

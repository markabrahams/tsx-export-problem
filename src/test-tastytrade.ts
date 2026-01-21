/**
 * Minimal test using @tastytrade/api to demonstrate the issue
 * 
 * This will fail with tsx because tsx transpiles the source files
 * from node_modules/@tastytrade/api/lib/ instead of using the
 * built files from dist/ as specified in the exports field.
 */

import TastytradeClient from '@tastytrade/api';

// Just importing is enough to trigger the issue
// The error occurs when tsx tries to transpile the source files
console.log('TastytradeClient imported:', typeof TastytradeClient);

import { CitrusPeelClient } from './client';
import { CitrusPeelConfig } from './types';

export { CitrusPeelClient } from './client';
export * from './types';

// Convenience function to create client (similar to Sanity's createClient)
export function createClient(config: CitrusPeelConfig) {
  return new CitrusPeelClient(config);
}

// Export version
export const version = '1.0.0';
/** What may be printed about a brand. Always use these, never b.name or b.headline, so a confidential client can't leak. */
import type { Brand } from '../content/types.ts';

export const labelOf = (b: Brand) => (b.confidential ? 'A brand I can’t name' : b.name);
export const headlineOf = (b: Brand) => (b.confidential ? (b.results.find((r) => r.range)?.range ?? 'Results I can talk through, but not publish') : b.headline);
/** Exact starting numbers are left out for confidential brands. */
export const startingNumbers = (b: Brand) => (b.confidential ? [] : b.before.numbers);

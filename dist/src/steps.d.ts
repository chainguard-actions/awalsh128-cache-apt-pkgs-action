/**
 * Steps the `unsafe_skip` input can turn off.
 *
 * Each one costs time, but skipping one that is needed can break the restored packages. Adding a name here makes `all` skip it too.
 */
export declare const SKIPPABLE_STEPS: readonly ["alternatives", "ldconfig"];
/** Name of a step the `unsafe_skip` input can turn off. */
export type SkippableStep = (typeof SKIPPABLE_STEPS)[number];
/**
 * Parses the `unsafe_skip` input.
 *
 * @param value Step names separated by commas, spaces or newlines. `all` selects every step.
 * @returns The steps to skip, each listed once. Empty when the input is empty.
 * @throws Error when a name is neither `all` nor a known step.
 */
export declare function parseSkipSteps(value: string): SkippableStep[];
//# sourceMappingURL=steps.d.ts.map
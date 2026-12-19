/** Steps the `unsafe_skip` input can turn off. */
export declare const SKIPPABLE_STEPS: readonly ["alternatives", "ldconfig", ...("glib-compile-schemas" | "gdk-pixbuf-query-loaders" | "gio-querymodules" | "tex" | "binfmt")[]];
/** Name of a step the `unsafe_skip` input can turn off. */
export type SkippableStep = (typeof SKIPPABLE_STEPS)[number];
/** What the action does when the `packages` input lists no packages. */
export type EmptyPackageBehavior = "error" | "warn" | "ignore";
/** Inputs accepted by the GitHub Action runtime. */
export interface ActionInputs {
    readonly packages: string;
    readonly version: string;
    readonly executeInstallScripts: boolean;
    readonly emptyPackagesBehavior: EmptyPackageBehavior;
    /** Steps to skip to save time, even when they are needed and packages break without them. */
    readonly unsafeSkip: readonly SkippableStep[];
    readonly debug: boolean;
}
/**
 * Parses the `unsafe_skip` input.
 *
 * @param value Step names separated by commas, spaces or newlines. `all` selects every step.
 * @returns The steps to skip, each listed once. Empty when the input is empty.
 * @throws Error when a name is neither `all` nor a known step.
 */
export declare function parseSkipSteps(value: string): SkippableStep[];
/**
 * Parses the `empty_packages_behavior` input.
 *
 * @param value Raw input. Empty selects `error`.
 * @returns The behavior the input names.
 * @throws Error when the value is not empty and is outside the supported set.
 */
export declare function parseEmptyPackagesBehavior(value: string): EmptyPackageBehavior;
//# sourceMappingURL=inputs.d.ts.map
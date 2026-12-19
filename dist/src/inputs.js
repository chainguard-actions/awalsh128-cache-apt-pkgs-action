import { TRIGGERS } from "./triggers.js";
/** Steps the `unsafe_skip` input can turn off. */
export const SKIPPABLE_STEPS = [
    "alternatives",
    "ldconfig",
    ...TRIGGERS.map((trigger) => trigger.name),
];
const ALL_STEPS = "all";
function isSkippableStep(name) {
    return SKIPPABLE_STEPS.some((step) => step === name);
}
/**
 * Parses the `unsafe_skip` input.
 *
 * @param value Step names separated by commas, spaces or newlines. `all` selects every step.
 * @returns The steps to skip, each listed once. Empty when the input is empty.
 * @throws Error when a name is neither `all` nor a known step.
 */
export function parseSkipSteps(value) {
    const names = value.split(/[\s,]+/).filter((name) => name.length > 0);
    const unknown = names.filter((name) => name !== ALL_STEPS && !isSkippableStep(name));
    if (unknown.length > 0) {
        throw new Error(`unsafe_skip has unknown names: ${unknown.join(", ")}. ` +
            `Valid names are: ${[ALL_STEPS, ...SKIPPABLE_STEPS].join(", ")}.`);
    }
    return SKIPPABLE_STEPS.filter((step) => names.includes(ALL_STEPS) || names.includes(step));
}
/** Behavior when the `empty_packages_behavior` input is empty. */
const DEFAULT_EMPTY_PACKAGES_BEHAVIOR = "error";
/**
 * Parses the `empty_packages_behavior` input.
 *
 * @param value Raw input. Empty selects `error`.
 * @returns The behavior the input names.
 * @throws Error when the value is not empty and is outside the supported set.
 */
export function parseEmptyPackagesBehavior(value) {
    if (value === "") {
        return DEFAULT_EMPTY_PACKAGES_BEHAVIOR;
    }
    if (value === "error" || value === "warn" || value === "ignore") {
        return value;
    }
    throw new Error(`empty_packages_behavior value '${value}' must be one of: error, warn, ignore.`);
}
//# sourceMappingURL=inputs.js.map
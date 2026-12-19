import type * as winston from "winston";
import type { CommandRunner } from "ts-apt";
/** A program's absolute path, followed by its arguments. */
export type TriggerCommand = readonly [program: string, ...args: string[]];
/** One step `apt install` would have run after putting files under a watched directory. */
export interface Trigger {
    /** Name in the `unsafe_skip` input and the job log. */
    readonly name: string;
    /**
     * @param multiarch Debian multiarch directory name of the runner, such as `x86_64-linux-gnu`.
     * @returns Absolute directories. A restored file anywhere under one needs the step, as with dpkg.
     */
    readonly watchedDirs: (multiarch: string) => readonly string[];
    /**
     * @param multiarch Debian multiarch directory name of the runner.
     * @param files The restored files under the watched directories, root-relative. Not empty.
     * @returns Commands to run as root, in order. One whose program the runner doesn't have is left out.
     */
    readonly commands: (multiarch: string, files: readonly string[]) => readonly TriggerCommand[];
    /** What goes wrong without the step, as a sentence for the log. */
    readonly consequence: string;
    /** Absolute path the runner must have for the step to work. Without it the step is left out. */
    readonly requires?: string;
}
/** Every trigger a restore knows, in the order it runs them. */
export declare const TRIGGERS: readonly [{
    readonly name: "glib-compile-schemas";
    readonly watchedDirs: () => string[];
    readonly commands: (multiarch: string) => [string, string][];
    readonly consequence: "Programs may abort with \"No such schema\".";
}, {
    readonly name: "gdk-pixbuf-query-loaders";
    readonly watchedDirs: (multiarch: string) => string[];
    readonly commands: (multiarch: string) => [string, string][];
    readonly consequence: "Programs may fail to load images in a restored format.";
}, {
    readonly name: "gio-querymodules";
    readonly watchedDirs: (multiarch: string) => string[];
    readonly commands: (multiarch: string) => [string, string][];
    readonly consequence: "Programs still load restored GIO modules, but may start more slowly.";
}, {
    readonly name: "tex";
    readonly watchedDirs: () => string[];
    readonly commands: (_multiarch: string, files: readonly string[]) => TriggerCommand[];
    readonly consequence: "TeX may not find restored files, or fail with \"I can't find the format file\".";
}, {
    readonly name: "binfmt";
    readonly watchedDirs: () => string[];
    readonly commands: (_multiarch: string, files: readonly string[]) => TriggerCommand[];
    readonly consequence: "Programs for another architecture fail with \"exec format error\".";
    readonly requires: "/proc/sys/fs/binfmt_misc/register";
}];
/** Name of a trigger in {@link TRIGGERS}. */
export type TriggerName = (typeof TRIGGERS)[number]["name"];
/** Runs the {@link TRIGGERS} that restored files call for. */
export declare class Triggers {
    private readonly commandRunner;
    private readonly logger;
    private readonly root;
    private readonly arch;
    /**
     * @param commandRunner Runs the trigger commands.
     * @param logger Receives the outcome of each needed trigger.
     * @param root Root filesystem path.
     * @param arch Architecture of the runner.
     */
    constructor(commandRunner: CommandRunner, logger: winston.Logger, root?: string, arch?: NodeJS.Architecture);
    /**
     * Runs each trigger whose watched directories a restored file is under. Call this after extracting and
     * after the linker cache is up to date, since a trigger's program may load a restored library.
     *
     * @param restoredPaths Paths of the restored files and links, absolute or root-relative.
     * @param skipNames `unsafe_skip` names. A needed trigger named here is only reported.
     * @throws Error when a command fails.
     */
    runAfterRestore(restoredPaths: readonly string[], skipNames: readonly string[]): Promise<void>;
    private findNeeded;
    private exists;
    private findRunnable;
    private run;
}
//# sourceMappingURL=triggers.d.ts.map
import type * as winston from "winston";
import type { CommandRunner } from "ts-apt";
/**
 * The dynamic linker's cache (`/etc/ld.so.cache`), which a restore may leave out of date.
 *
 * The loader finds a library in a system directory without the cache, so most restores don't need a rebuild.
 */
export declare class LinkerCache {
    private readonly commandRunner;
    private readonly logger;
    private readonly root;
    private readonly arch;
    /**
     * @param commandRunner Runs `ldconfig`.
     * @param logger Receives the outcome of each update.
     * @param root Root filesystem path.
     * @param arch Architecture of the runner.
     */
    constructor(commandRunner: CommandRunner, logger: winston.Logger, root?: string, arch?: NodeJS.Architecture);
    /**
     * Decides whether restored files need the linker cache rebuilt with `ldconfig`.
     *
     * Call this after extracting, so the linker config includes restored files.
     *
     * @param restoredPaths Paths of the restored files and links, absolute or root-relative.
     * @returns Why a rebuild is needed, or `undefined` when it isn't. A failed check is a reason too.
     */
    findRebuildReason(restoredPaths: readonly string[]): Promise<string | undefined>;
    /**
     * Runs `ldconfig`, which restore has to do because it never fires dpkg triggers, if a restored file needs it.
     *
     * It takes seconds on a GitHub-hosted runner, more than the rest of a typical restore.
     *
     * @param restoredPaths Paths of the restored files and links, absolute or root-relative.
     * @param skip Only report when it was needed.
     * @throws Error when `ldconfig` fails.
     */
    updateAfterRestore(restoredPaths: readonly string[], skip: boolean): Promise<void>;
}
//# sourceMappingURL=linker-cache.d.ts.map
import type { CommandRunner } from "ts-apt";
/**
 * Decides whether restored files need the linker cache (`/etc/ld.so.cache`) rebuilt with `ldconfig`.
 *
 * The loader finds a library in a system directory without the cache, so most restores don't need it. Call
 * this after extracting, so the linker config includes restored files.
 *
 * @param restoredPaths Paths of the restored files and links, absolute or root-relative.
 * @param commandRunner Runs `ldconfig -p`, which prints the current cache.
 * @param root Root filesystem path.
 * @param arch Architecture of the runner.
 * @returns Why a rebuild is needed, or `undefined` when it isn't. A failed check is a reason too.
 */
export declare function findLinkerCacheRebuildReason(restoredPaths: readonly string[], commandRunner: CommandRunner, root?: string, arch?: NodeJS.Architecture): Promise<string | undefined>;
//# sourceMappingURL=linker-cache.d.ts.map
import * as winston from "winston";
import { ActionPackageNames } from "./packages.js";
import type { LinkerCache } from "./linker-cache.js";
import { Manifest } from "./manifest.js";
import type { SkippableStep } from "./inputs.js";
import type { Triggers } from "./triggers.js";
import { CommandRunner, PackageManager } from "ts-apt";
export declare const CACHE_DEFAULT_DIRNAME = "cache-apt-pkgs";
export declare const CACHE_KEY_FILENAME = "cache_key.md5";
/**
 * Resolves the absolute cache directory path for a cache directory name.
 *
 * @param cacheDir Directory name under the user's home directory.
 * @returns Absolute path to the cache directory.
 */
export declare function resolveCacheDir(cacheDir: string): string;
/**
 * File holding the manifest of every installed package, dependencies included.
 *
 * Caches saved before the single-manifest change also hold a `manifest_main.json` (the requested
 * packages only). It is derivable from this file and the cache key, so restore ignores it and new
 * caches no longer write it. The name is kept so existing caches still restore.
 */
export declare const MANIFEST_FILENAME = "manifest_all.json";
/**
 * Structured representation of cache key components for the GitHub Actions cache service.
 */
export declare class CacheKey {
    /** Version set by user to create a miss, re-install and cache from scratch. */
    readonly version: string;
    /** Global force update increment for cases of cache bugs introduced by action development. */
    readonly forceUpdateIncrement: string;
    /** System architecture for which the cache is valid. Prevent cross architecture cache hits. */
    readonly arch: string;
    /** Normalized package names included in the cache so future unordered list comparisons are consistent. */
    readonly packageNames: ActionPackageNames;
    /** MD5 hash of the serialized cache key. Not considered sensitive in the GitHub Cache action. */
    readonly hash: string;
    constructor(version: string, forceUpdateIncrement: string, arch: string, packageNames: ActionPackageNames);
    /**
     * Parses a serialized cache key into a strongly typed CacheKey.
     *
     * @param serialized Serialized cache key string.
     * @returns Parsed cache key object.
     * @throws Error when serialized value does not contain all expected fields.
     */
    static fromJSON(json: string): CacheKey;
    /**
     * Serializes cache key fields to a stable, human-readable format.
     *
     * NOTE: Object is always stable JSON stringification for consistent hashing.
     *
     * @param readable Whether to pretty-print the JSON output.
     * @returns Serialized cache key components.
     */
    toJSON(readable: boolean): string;
    toString(): string;
}
/** The part of {@link LinkerCache} a restore uses, so a test can pass a fake. */
type RestoredLinkerCache = Pick<LinkerCache, "updateAfterRestore">;
/** The part of {@link Triggers} a restore uses, so a test can pass a fake. */
type RestoredTriggers = Pick<Triggers, "runAfterRestore">;
/**
 * Computes action cache path and cache keys for package sets.
 */
export declare class Cache {
    /** Absolute path to the local cache directory. */
    readonly path: string;
    private readonly logger;
    private readonly commandRunner;
    private readonly linkerCache;
    private readonly triggers;
    constructor(commandRunner: CommandRunner, logger: winston.Logger, cacheDir: string, linkerCache: RestoredLinkerCache, triggers: RestoredTriggers);
    /**
     * Runs a package's maintainer scripts in the order dpkg runs them on install.
     *
     * @param packageName Package whose scripts to run.
     */
    private runInstallScripts;
    /**
     * Runs one maintainer script, if the package has it, with the action dpkg passes.
     *
     * @param packageName Package whose script to run.
     * @param scriptType Maintainer script to run.
     */
    private runInstallScript;
    /**
     * Restores the cached packages, if there is a cache for the key.
     *
     * @param key Cache key to look up.
     * @param executeInstallScripts Whether to run each package's maintainer scripts after extracting it.
     * @param packageManager Registers the packages' alternatives.
     * @param skipSteps Steps to leave out even when they are needed.
     * @returns The manifest of the restored cache, or `undefined` on a miss or an incomplete cache.
     * @throws Error when a restore command fails.
     */
    loadAndRestore(key: CacheKey, executeInstallScripts: boolean, packageManager: PackageManager, skipSteps?: readonly SkippableStep[]): Promise<Manifest | undefined>;
    /**
     * Creates the directories the alternatives' links go in.
     *
     * `update-alternatives` fails when one is missing. A package can leave such a directory out of its files
     * and create it in `postinst` (e.g. `timgm6mb-soundfont` and `/usr/share/sounds/sf3`, see issue #336),
     * so extracting the archives doesn't bring it back.
     *
     * @param alternatives Alternatives about to be registered.
     */
    private createLinkDirectories;
    /**
     * Runs what dpkg's triggers and `postinst` scripts would have done, which an extract alone doesn't.
     *
     * Alternatives go first so a rebuild of the linker cache sees their links (see issue #260).
     *
     * @param manifest Manifest of the restored cache.
     * @param extracted Whether any archive was extracted.
     * @param packageManager Registers the alternatives.
     * @param skipSteps Steps to leave out even when they are needed.
     */
    private finishRestore;
    /**
     * Registers the alternatives each package created (e.g. /etc/alternatives/libblas.so.3-x86_64-linux-gnu),
     * because restore never runs `postinst` unless asked to.
     *
     * Registering again is safe when a `postinst` already did it.
     *
     * @param alternatives Alternatives to register; not empty.
     * @param packageManager Registers the alternatives.
     * @param skip Only report what is left out.
     */
    private registerAlternatives;
    /**
     * Extracts package archives, in order, onto the root filesystem.
     *
     * Runs system tar under sudo because package files live in root-owned
     * directories. All archives share one sudo shell so the process cost is paid
     * once. Stops at the first archive with any entry error.
     *
     * @param archivePaths Absolute paths to the package archives.
     */
    private extractArchives;
    private createArchive;
    private writeManifest;
    /**
     * Writes the manifest and per-package archives, then saves the cache.
     *
     * @param manifest Installed packages, in install order, with their files.
     * @returns GitHub Actions cache ID.
     */
    archiveAndSave(manifest: Manifest): Promise<number>;
}
export {};
//# sourceMappingURL=cache.d.ts.map
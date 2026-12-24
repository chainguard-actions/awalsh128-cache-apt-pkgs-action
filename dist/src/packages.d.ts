import { type Alternative, type PackageName, type PackageManager } from "ts-apt";
/** Debian multiarch directory name for each Node.js architecture a runner can have. */
export declare const MULTIARCH_NAMES: Partial<Record<NodeJS.Architecture, string>>;
/**
 * Collects the paths to archive for a package: its files and links, the directories it ships empty, and its
 * lifecycle scripts.
 *
 * A directory is included only when none of the package's other paths is inside it, because extracting
 * those paths already creates it. Such a directory can still hold files the package doesn't list (e.g. ones
 * its `postinst` wrote), so it has to be archived without its contents.
 *
 * @param packageName Package descriptor.
 * @param packageManager ts-apt package manager instance.
 * @param root Root filesystem path used to find the lifecycle scripts.
 * @returns Sorted unique root-relative path list suitable for tar archiving.
 */
export declare function buildFileList(packageName: PackageName, packageManager: PackageManager, root?: string): Promise<string[]>;
/**
 * Creates a function that resolves the directory symlinks in a path, so `/bin/nano` and `/usr/bin/nano`
 * compare equal on a merged-/usr system, where `/bin` is a link to `usr/bin`.
 *
 * Only the directory is resolved. The file itself can be a symlink and the path should name it, not its
 * target. Each directory is resolved once, since a package's files share a few directories.
 *
 * @param root Root filesystem path the paths are relative to.
 * @returns A function from an absolute or root-relative path to a root-relative path with no leading slash.
 *   A directory that doesn't exist is left as given.
 * @throws Error from the filesystem other than a missing directory (e.g. permission denied), so an
 *   unreadable path isn't treated as unowned.
 */
export declare function createPathCanonicalizer(root: string): (filePath: string) => string;
/**
 * Picks the alternatives a package registered.
 *
 * `dpkg -L` doesn't list the links `update-alternatives` creates, but it does list the file each
 * alternative points to, so an alternative belongs to the package that owns its `path`. Paths are compared
 * after resolving directory symlinks, because a package can list `/usr/bin/nano` while its `postinst`
 * registers `/bin/nano`.
 *
 * @param files Root-relative file paths of the package, as returned by {@link buildFileList}.
 * @param alternatives Every alternative registered on the system.
 * @param root Root filesystem path used to resolve directory symlinks.
 * @returns The alternatives whose path is one of the package's files.
 * @throws Error when a directory can't be resolved for a reason other than not existing.
 */
export declare function ownedAlternatives(files: readonly string[], alternatives: readonly Alternative[], root?: string): Alternative[];
/**
 * Finds package lifecycle install scripts in dpkg metadata when present.
 *
 * @param packageName Package name to resolve scripts for.
 * @param extension Script extension to resolve.
 * @param root Root filesystem path used to resolve dpkg metadata.
 * @returns Absolute script path when found.
 */
export declare function findInstallScript(packageName: PackageName, extension: "preinst" | "postinst", root: string): Promise<string | undefined>;
/** Parsed JSON form of one requested package. */
interface PackageNameJson {
    readonly name: string;
    readonly version?: string;
    readonly arch?: string;
}
export declare class ActionPackageNames {
    private readonly items;
    private constructor();
    /**
     * Parses the `packages` input, a list separated by spaces, commas or newlines.
     *
     * Each entry is `name[:arch][=version]`. An architecture can also follow a pinned version as its own
     * entry (e.g. `curl=8.5.0 amd64`). Entries that can't be read are skipped.
     *
     * @param serializedPackageNames Raw value of the input.
     * @returns The requested packages, sorted.
     */
    static fromInput(serializedPackageNames: string): ActionPackageNames;
    static fromJSON(json: PackageNameJson[] | {
        items?: PackageNameJson[];
    }): ActionPackageNames;
    get length(): number;
    toArray(): readonly PackageName[];
    /**
     * Checks whether an installed package was one of the requested packages.
     *
     * Matches on name, and on arch only when both sides specify one. Version is
     * ignored because requests usually omit it and apt resolves the installed one.
     *
     * @param installed Package name as reported by apt after install.
     * @returns True when the package was requested.
     */
    includes(installed: PackageName): boolean;
    /**
     * Lists the requested packages that none of the given packages satisfies, using the match of
     * {@link ActionPackageNames.includes}.
     *
     * @param reported Packages to look through, e.g. the ones apt reported installing.
     * @returns The requested packages with no match in `reported`.
     */
    missingFrom(reported: readonly PackageName[]): PackageName[];
}
export {};
//# sourceMappingURL=packages.d.ts.map
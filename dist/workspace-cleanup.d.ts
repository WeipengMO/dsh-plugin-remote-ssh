import type { RemoteSshManager } from './manager.js';
type Logger = {
    warn(message: string): void;
};
type HostContext = {
    on(event: string, listener: (payload: unknown) => void, opts?: {
        global?: boolean;
    }): unknown;
};
/** Read the main directory of a DSH workspace record across storage generations. */
export interface WorkspacePathRecord extends Record<string, unknown> {
    path?: unknown;
    defaultEnvironmentId?: unknown;
    resources?: unknown;
}
export interface WorkspacePathSource {
    environments?: {
        mainDirectory?: (id: string) => string;
    };
}
/**
 * DSH 0.3 stores a workspace as `{ id, path, ... }`. DSH 0.4 moves the path
 * into the workspace's default environment (`environments.mainDirectory`), so
 * a v3 record has no `path` at all. Accept either shape, and never throw:
 * a record whose directory cannot be resolved is simply skipped by cleanup.
 */
export declare function resolveWorkspacePath(record: WorkspacePathRecord | undefined, source?: WorkspacePathSource): string | undefined;
/**
 * Track DSH workspace ID -> remote placeholder token across host restarts.
 * Workspace deletion events only carry an ID, not the deleted record's path.
 * Do not recursively remove anything: the placeholder must be empty, a direct
 * child of the plugin's reserved directory, and not a symlink.
 */
export declare function installWorkspaceCleanup(ctx: HostContext, manager: Pick<RemoteSshManager, 'workspaceByToken' | 'forgetWorkspace'>, storageDir: string, logger: Logger, options?: {
    root?: string;
    unlinkEmpty?: (p: string) => void;
    registered?: () => Array<{
        id: string;
        path: string;
    }>;
    /** Live DSH registry used to resolve v3 workspace paths (defaultEnvironmentId). */
    registry?: () => WorkspacePathSource | undefined;
}): {
    dispose(): void;
    mappings(): Map<string, string>;
};
export {};

export declare function normalizeWorkspacePath(input?: string | null): string;
export declare function getActiveWorkspace(): string;
export declare function setActiveWorkspace(newPath: string): string;
/**
 * Returns a dedicated storage directory inside the plugin's own global data folder
 * (~/.gemini/antigravity-toolkit/workspaces/<slug>-<hash>) for the given project path.
 * This ensures the plugin NEVER creates or modifies files inside the user's project directory.
 */
export declare function getPluginWorkspaceStorageDir(workspaceDir?: string): string;
export declare function getConversationMetadata(conversationId: string): Promise<any>;
export declare function resolveWorkspaceFromConversation(conversationId: string): Promise<string | null>;

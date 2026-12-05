export interface InstallPluginOptions {
    /** Package source directory (defaults to the antigravity-tools package root). */
    sourceDir?: string;
    /** Antigravity config root (defaults to ~/.gemini/config). */
    configRoot?: string;
    /** Preview target paths without writing files. */
    dryRun?: boolean;
}
export interface InstallPluginResult {
    sourceDir: string;
    pluginTargetDir: string;
    configPath: string;
    copiedEntries: string[];
    configUpdated: boolean;
    dryRun: boolean;
}
export declare function resolvePackageRoot(): string;
export declare function getDefaultGeminiConfigRoot(): string;
/**
 * Installs Code Compass (antigravity-tools) into ~/.gemini/config/plugins/code-compass
 * and registers the plugin & sidecar in ~/.gemini/config/config.json.
 */
export declare function installAntigravityPlugin(options?: InstallPluginOptions): InstallPluginResult;

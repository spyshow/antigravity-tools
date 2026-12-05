export interface AgentTaskOptions {
    workspacePath: string;
    taskType: 'roadmap' | 'ideation';
    port?: number;
}
/**
 * Checks if Antigravity's native agentapi executable is available in the environment.
 */
export declare function isAntigravityAgentAvailable(): boolean;
/**
 * Executes an agentapi CLI command using ANTIGRAVITY_AGENTAPI_EXE (matching sidecar_sdk).
 */
export declare function execAgentApi(args: string[], projectId?: string): Promise<any>;
/**
 * Runs a Roadmap or Ideation scan in an isolated Node.js worker_threads background worker
 * so file I/O and AI requests never block the sidecar HTTP server event loop and never
 * spawn visible conversations in the Antigravity sidebar.
 */
export declare function runScanInWorker<T = any>(options: AgentTaskOptions): Promise<T>;
/**
 * Runs background analysis purely inside a Node.js worker thread without calling
 * `agentapi new-conversation` (so it never clutters the Antigravity sidebar).
 */
export declare function triggerBackgroundAntigravityAnalysis(options: AgentTaskOptions): Promise<{
    triggered: boolean;
    conversationId?: string;
}>;

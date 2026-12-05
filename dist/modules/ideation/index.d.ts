import { PluginModule, MCPToolDefinition, MCPToolResult } from '../../types.js';
import { IdeationService } from './service.js';
import { IdeationStorage } from './storage.js';
export declare class IdeationModule implements PluginModule {
    readonly id = "ideation";
    readonly name = "Ideation & Codebase Audits";
    readonly description = "Autonomous code-revealed feature discovery, performance bottleneck identification, security vulnerability audits, and technical debt analysis.";
    private service;
    private storage;
    private tools;
    private toolHandler;
    constructor(service?: IdeationService, storage?: IdeationStorage);
    getTools(): MCPToolDefinition[];
    handleToolCall(toolName: string, args: Record<string, any>): Promise<MCPToolResult>;
    handleHttpRequest(url: URL, req: any, res: any): Promise<boolean>;
}

import { PluginModule, MCPToolDefinition, MCPToolResult } from '../../types.js';
import { PromptService } from './service.js';
export declare class PromptsModule implements PluginModule {
    readonly id = "prompts";
    readonly name = "Prompt Library";
    readonly description = "Save, organize, interpolate template variables, and paste prompts directly to the system clipboard.";
    private service;
    private tools;
    constructor(service?: PromptService);
    getService(): PromptService;
    getTools(): MCPToolDefinition[];
    handleToolCall(toolName: string, args: Record<string, any>): Promise<MCPToolResult>;
    handleHttpRequest(url: URL, req: any, res: any): Promise<boolean>;
}

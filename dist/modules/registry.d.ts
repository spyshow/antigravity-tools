import { PluginModule, MCPToolDefinition, MCPToolResult } from '../types.js';
export declare class ModuleRegistry {
    private modules;
    constructor();
    register(module: PluginModule): void;
    getModule<T extends PluginModule = PluginModule>(id: string): T | undefined;
    getAllModules(): PluginModule[];
    getAllTools(): MCPToolDefinition[];
    dispatchToolCall(toolName: string, args: Record<string, any>): Promise<MCPToolResult>;
    dispatchHttpRequest(url: URL, req: any, res: any): Promise<boolean>;
}

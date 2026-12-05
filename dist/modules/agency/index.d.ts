import { PluginModule, MCPToolDefinition, MCPToolResult } from '../../types.js';
import { AgencyService } from './service.js';
export declare class AgencyModule implements PluginModule {
    readonly id = "agency";
    readonly name = "Agency Agents Integration";
    readonly description = "Multi-agent squad orchestrator and phonebook registry generator for Agency Agents (https://github.com/msitarzewski/agency-agents-app).";
    private service;
    private tools;
    private toolHandler;
    constructor(service?: AgencyService);
    getService(): AgencyService;
    getTools(): MCPToolDefinition[];
    handleToolCall(toolName: string, args: Record<string, any>): Promise<MCPToolResult>;
    handleHttpRequest(url: URL, req: any, res: any): Promise<boolean>;
}

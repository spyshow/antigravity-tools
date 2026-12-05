import { MCPToolDefinition, MCPToolResult } from '../../types.js';
import { PromptService } from './service.js';
export declare function createPromptTools(): MCPToolDefinition[];
export declare function handlePromptToolCall(service: PromptService, toolName: string, args: Record<string, any>): Promise<MCPToolResult>;

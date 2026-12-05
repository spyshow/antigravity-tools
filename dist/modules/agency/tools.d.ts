import { MCPToolDefinition, MCPToolResult } from '../../types.js';
import { AgencyService } from './service.js';
export declare function createAgencyTools(): MCPToolDefinition[];
export declare function createAgencyToolHandler(service: AgencyService): (name: string, args: Record<string, any>) => Promise<MCPToolResult>;

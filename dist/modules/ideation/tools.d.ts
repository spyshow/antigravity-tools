import { MCPToolDefinition, MCPToolResult } from '../../types.js';
import { IdeationService } from './service.js';
import { IdeationStorage } from './storage.js';
export declare function createIdeationTools(): MCPToolDefinition[];
export declare function createIdeationToolHandler(service: IdeationService, storage: IdeationStorage): (name: string, args: Record<string, any>) => Promise<MCPToolResult>;

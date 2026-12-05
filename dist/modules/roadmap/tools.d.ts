import { MCPToolDefinition, MCPToolResult } from '../../types.js';
import { ProjectAnalyzer } from './project-analyzer.js';
import { CompetitorService } from './competitor-service.js';
import { RoadmapGenerator } from './generator.js';
import { RoadmapStorage } from './storage.js';
export declare function createRoadmapTools(): MCPToolDefinition[];
export declare function createRoadmapToolHandler(analyzer: ProjectAnalyzer, competitorService: CompetitorService, generator: RoadmapGenerator, storage: RoadmapStorage): (name: string, args: Record<string, any>) => Promise<MCPToolResult>;

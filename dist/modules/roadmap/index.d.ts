import { PluginModule, MCPToolDefinition, MCPToolResult } from '../../types.js';
import { ProjectAnalyzer } from './project-analyzer.js';
import { CompetitorService } from './competitor-service.js';
import { RoadmapGenerator } from './generator.js';
import { RoadmapStorage } from './storage.js';
export declare class RoadmapModule implements PluginModule {
    readonly id = "roadmap";
    readonly name = "AI Roadmap & Competitor Planner";
    readonly description = "Autonomous project codebase discovery, competitor intelligence benchmarking, and phased MoSCoW roadmap generation.";
    private analyzer;
    private competitorService;
    private generator;
    private storage;
    private tools;
    private toolHandler;
    constructor(analyzer?: ProjectAnalyzer, competitorService?: CompetitorService, generator?: RoadmapGenerator, storage?: RoadmapStorage);
    getTools(): MCPToolDefinition[];
    handleToolCall(toolName: string, args: Record<string, any>): Promise<MCPToolResult>;
    handleHttpRequest(url: URL, req: any, res: any): Promise<boolean>;
}

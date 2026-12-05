import { ProjectAnalyzer } from './project-analyzer.js';
import { CompetitorService } from './competitor-service.js';
import { RoadmapGenerator } from './generator.js';
import { RoadmapStorage } from './storage.js';
import { ProjectDiscovery, CompetitorAnalysis, RoadmapDocument } from './types.js';
export interface RoadmapPipelineResult {
    mode: 'ai' | 'deep-code-scan';
    discovery: ProjectDiscovery;
    competitors: CompetitorAnalysis;
    roadmap: RoadmapDocument;
    agentTriggered?: boolean;
}
/**
 * Analyzes the given workspace inside a non-blocking Node.js worker_threads background worker
 * (falling back to in-process execution if custom dependencies are injected), using Gemini when
 * configured or the Deep Code Comprehension engine otherwise. Never spawns sidebar conversations.
 */
export declare function runRoadmapPipeline(workspacePath: string, deps?: {
    analyzer?: ProjectAnalyzer;
    competitorService?: CompetitorService;
    generator?: RoadmapGenerator;
    storage?: RoadmapStorage;
}, options?: {
    save?: boolean;
}): Promise<RoadmapPipelineResult>;

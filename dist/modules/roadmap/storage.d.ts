import { ProjectDiscovery, CompetitorAnalysis, RoadmapDocument, RoadmapFeature } from './types.js';
export declare class RoadmapStorage {
    private getStorageDir;
    private isLegacyProCalTainted;
    saveRoadmap(roadmap: RoadmapDocument, workspaceDir?: string): Promise<string>;
    getRoadmap(workspaceDir?: string): Promise<RoadmapDocument | null>;
    saveDiscovery(discovery: ProjectDiscovery, workspaceDir?: string): Promise<string>;
    getDiscovery(workspaceDir?: string): Promise<ProjectDiscovery | null>;
    saveCompetitorAnalysis(analysis: CompetitorAnalysis, workspaceDir?: string): Promise<string>;
    getCompetitorAnalysis(workspaceDir?: string): Promise<CompetitorAnalysis | null>;
    updateFeatureStatus(featureId: string, status: RoadmapFeature['status'], workspaceDir?: string): Promise<RoadmapDocument>;
    deleteFeature(featureId: string, workspaceDir?: string): Promise<RoadmapDocument>;
    clearRoadmapData(workspaceDir?: string): Promise<void>;
    exportMarkdownFile(content: string, workspaceDir?: string): Promise<string>;
}

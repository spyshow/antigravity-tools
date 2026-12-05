import { ProjectDiscovery, CompetitorAnalysis, RoadmapDocument } from './types.js';
export declare class RoadmapGenerator {
    /**
     * Generates a strategic, phased, MoSCoW-prioritized roadmap linking competitor insights.
     */
    generateRoadmap(discovery: ProjectDiscovery, competitorAnalysis: CompetitorAnalysis): RoadmapDocument;
    private generateElectricalFeatures;
    private generateDevToolsFeatures;
    /**
     * Offline roadmap derived strictly from the analyzed project: README features become
     * completed foundation items, PLAN/TODO gaps become planned work, and competitor market
     * gaps become differentiators. No content from other projects is reused.
     */
    private generateDerivedRoadmap;
    /**
     * Renders the roadmap as a clean, publication-ready GitHub Flavored Markdown document.
     */
    exportToMarkdown(roadmap: RoadmapDocument, competitorAnalysis?: CompetitorAnalysis): string;
}

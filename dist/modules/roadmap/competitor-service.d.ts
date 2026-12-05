import { ProjectDiscovery, CompetitorAnalysis } from './types.js';
export declare class CompetitorService {
    /**
     * Analyzes competitors and market gaps based on project discovery and source code.
     */
    analyzeCompetitors(discovery: ProjectDiscovery): Promise<CompetitorAnalysis>;
    private detectDomain;
    private identifyCompetitors;
    private identifyMarketGaps;
    private synthesizeInsights;
}

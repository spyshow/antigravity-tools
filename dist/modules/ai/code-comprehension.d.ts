import { ProjectDiscovery, CompetitorAnalysis, RoadmapDocument } from '../roadmap/types.js';
import { IdeationReport } from '../ideation/types.js';
export interface ExtractedEndpoint {
    method: string;
    route: string;
    handler: string;
    file: string;
}
export interface ExtractedModel {
    name: string;
    kind: 'orm-table' | 'schema' | 'interface' | 'class';
    fields: string[];
    file: string;
}
export interface ExtractedFunction {
    name: string;
    file: string;
    line: number;
    summary: string;
    isExportedOrPublic: boolean;
}
export interface ScannedSourceFile {
    relativePath: string;
    absolutePath: string;
    extension: string;
    lineCount: number;
    sizeBytes: number;
    content: string;
}
export interface DeepCodeAnalysis {
    projectName: string;
    workspacePath: string;
    summaryOneLiner: string;
    readmeOverview: string;
    languages: string[];
    primaryLanguage: string;
    frameworks: string[];
    dependencies: string[];
    tools: string[];
    projectType: ProjectDiscovery['projectType'];
    files: ScannedSourceFile[];
    totalFiles: number;
    totalLines: number;
    endpoints: ExtractedEndpoint[];
    models: ExtractedModel[];
    functions: ExtractedFunction[];
    uiPagesAndComponents: Array<{
        name: string;
        file: string;
        description: string;
    }>;
    implementedCapabilities: string[];
    unimplementedPlanItems: string[];
    hasTests: boolean;
    testFilesCount: number;
    hasAuth: boolean;
    hasDocker: boolean;
    hasCI: boolean;
    hasWebSocketOrRealtime: boolean;
    hasBackgroundJobs: boolean;
    hasCaching: boolean;
    hasRateLimiting: boolean;
    hasExportOrReporting: boolean;
    has3DOrCanvasVisualization: boolean;
}
/**
 * Performs deep AST/regex-based source code comprehension across root and sub-projects
 * (e.g. backend/, frontend/, src/, app/, packages/).
 */
export declare function analyzeProjectCodebase(workspaceDir: string): DeepCodeAnalysis;
/**
 * Synthesizes a ProjectDiscovery object directly from the deep source code analysis.
 */
export declare function synthesizeProjectDiscovery(analysis: DeepCodeAnalysis): ProjectDiscovery;
/**
 * Synthesizes competitor intelligence specific to the analyzed project.
 */
export declare function synthesizeCompetitorAnalysis(analysis: DeepCodeAnalysis, discovery: ProjectDiscovery): CompetitorAnalysis;
/**
 * Generates a MoSCoW Roadmap containing ONLY NEW FEATURES that are NOT YET implemented
 * in the analyzed codebase, building directly on the project's existing files, models, and functions.
 */
export declare function synthesizeMissingFeaturesRoadmap(analysis: DeepCodeAnalysis, discovery: ProjectDiscovery, competitors: CompetitorAnalysis): RoadmapDocument;
/**
 * Generates an IdeationReport strictly grounded in the opened project's actual files,
 * functions, models, endpoints, and static code patterns.
 */
export declare function synthesizeCodeAwareIdeation(analysis: DeepCodeAnalysis): Omit<IdeationReport, 'healthScores'>;

import { IdeationReport } from './types.js';
import { RoadmapStorage } from '../roadmap/storage.js';
export declare class IdeationStorage {
    private roadmapStorage;
    constructor(roadmapStorage?: RoadmapStorage);
    private getStorageDir;
    private isLegacyProCalTainted;
    saveReport(report: IdeationReport, workspaceDir?: string): Promise<string>;
    getReport(workspaceDir?: string): Promise<IdeationReport | null>;
    exportMarkdownFile(content: string, workspaceDir?: string): Promise<string>;
    /**
     * Promotes an ideation item into an active feature on the MoSCoW Roadmap!
     */
    promoteIdeaToRoadmap(ideaId: string, workspaceDir?: string): Promise<{
        success: boolean;
        featureId: string;
        message: string;
    }>;
    deleteIdea(ideaId: string, workspaceDir?: string): Promise<IdeationReport>;
    clearReport(workspaceDir?: string): Promise<void>;
}

import { ProjectDiscovery } from './types.js';
export type ProjectDomain = 'electrical-cad' | 'devtools-ai' | 'ecommerce' | 'fintech' | 'healthcare' | 'software-platform';
export declare class ProjectAnalyzer {
    /**
     * Performs automated deep discovery of a project repository by reading its actual source code.
     */
    analyzeWorkspace(workspacePath?: string): Promise<ProjectDiscovery>;
    private readPackageInfo;
    private detectProjectName;
    private detectTechStack;
    private detectProjectType;
    private detectDomain;
    private readReadme;
    private extractExistingFeatures;
    private extractGapsAndTodos;
    private inferProductVision;
    private inferTargetAudience;
    private inferCurrentState;
}

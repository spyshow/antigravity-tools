import { CodeScanner } from './code-scanner.js';
import { IdeationReport, CodeImprovementIdea, PerformanceOptimization, SecurityVulnerability, CodeQualityItem, HealthScores } from './types.js';
export declare class IdeationService {
    private scanner;
    constructor(scanner?: CodeScanner);
    /**
     * Code-aware AI ideation: reads the project's docs + real source code and asks Gemini
     * for findings grounded in THIS codebase. Throws AINotConfiguredError when no key is set.
     */
    generateReportAI(workspaceDir?: string): Promise<IdeationReport>;
    /** Attaches health scores to an AI/agent-produced ideation payload. */
    finalizeReport(partial: Omit<IdeationReport, 'healthScores'>): IdeationReport;
    /**
     * Generates the report inside a non-blocking Node.js worker_threads background worker
     * (using Gemini when configured or the Deep Code Comprehension engine otherwise),
     * without spawning visible conversations in the Antigravity sidebar.
     */
    generateBestReport(workspaceDir?: string): Promise<IdeationReport>;
    generateReport(workspaceDir?: string): Promise<IdeationReport>;
    private detectDomain;
    private generateCodeImprovements;
    private generatePerformanceOptimizations;
    private generateSecurityVulnerabilities;
    private generateCodeQualityIssues;
    calculateHealthScores(vulns: SecurityVulnerability[], perf: PerformanceOptimization[], cq: CodeQualityItem[], ideas: CodeImprovementIdea[]): HealthScores;
    exportToMarkdown(report: IdeationReport): string;
}

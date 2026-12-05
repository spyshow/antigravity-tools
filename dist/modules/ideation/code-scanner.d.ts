export interface ScannedFileInfo {
    relativePath: string;
    absolutePath: string;
    extension: string;
    lineCount: number;
    sizeBytes: number;
    content: string;
}
export interface CodebaseScanResult {
    projectName: string;
    files: ScannedFileInfo[];
    totalFiles: number;
    totalLines: number;
    packageDependencies: Record<string, string>;
    discoveredPatterns: string[];
    largeFiles: ScannedFileInfo[];
    securityFindings: Array<{
        file: string;
        line: number;
        rule: string;
        vulnerability: string;
        snippet: string;
        severity: 'critical' | 'high' | 'medium' | 'low';
    }>;
    performanceFindings: Array<{
        file: string;
        line: number;
        category: 'bundle_size' | 'runtime' | 'memory' | 'network' | 'io';
        description: string;
        impact: 'high' | 'medium' | 'low';
        snippet: string;
    }>;
    todosAndGaps: Array<{
        file: string;
        line: number;
        text: string;
    }>;
}
export declare class CodeScanner {
    private ignoredDirs;
    private supportedExtensions;
    scanCodebase(workspaceDir?: string): Promise<CodebaseScanResult>;
    private extractPatterns;
    private scanSecurity;
    private scanPerformance;
    private extractTodos;
}

export interface ProjectContext {
    projectName: string;
    workspacePath: string;
    fileTree: string[];
    totalSourceFiles: number;
    totalSourceLines: number;
    includedFiles: string[];
    text: string;
}
export declare function buildProjectContext(workspacePath: string, budgetChars?: number): ProjectContext;

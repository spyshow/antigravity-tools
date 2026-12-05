import { normalizeWorkspacePath, getActiveWorkspace } from '../workspace.js';
import { normalizeIdeationPayload } from '../ai/ai-ideation.js';
import { buildProjectContext } from '../ai/context-builder.js';
export function createIdeationTools() {
    return [
        {
            name: 'ideation_analyze',
            description: 'Perform deep codebase ideation and multi-pillar audit (Aperant-inspired): discovers code-revealed feature ideas, performance bottlenecks, security vulnerabilities, and code quality debt.',
            inputSchema: {
                type: 'object',
                properties: {
                    workspacePath: {
                        type: 'string',
                        description: 'Workspace root directory (defaults to current working directory).'
                    },
                    saveToWorkspace: {
                        type: 'boolean',
                        description: 'Whether to save report to .antigravity/ideation.json (default: true).'
                    }
                }
            }
        },
        {
            name: 'ideation_get',
            description: 'Retrieve the latest active ideation report, health scores, and discovered improvements.',
            inputSchema: {
                type: 'object',
                properties: {
                    workspacePath: {
                        type: 'string',
                        description: 'Workspace root directory.'
                    }
                }
            }
        },
        {
            name: 'ideation_promote_to_roadmap',
            description: 'Promote an ideation finding (e.g. "ci-001", "perf-001", "sec-001") directly into the active MoSCoW Roadmap as an actionable feature ticket.',
            inputSchema: {
                type: 'object',
                properties: {
                    ideaId: {
                        type: 'string',
                        description: 'Unique ID of the ideation item to promote (e.g., "ci-001", "sec-001").'
                    },
                    workspacePath: {
                        type: 'string',
                        description: 'Workspace root directory.'
                    }
                },
                required: ['ideaId']
            }
        },
        {
            name: 'ideation_export_markdown',
            description: 'Export the complete ideation report and health scores into IDEATION.md in the workspace root.',
            inputSchema: {
                type: 'object',
                properties: {
                    workspacePath: {
                        type: 'string',
                        description: 'Workspace root directory.'
                    }
                }
            }
        },
        {
            name: 'ideation_save_generated',
            description: 'Save an AI-authored IdeationReport (codeImprovements, performanceOptimizations, securityVulnerabilities, codeQualityIssues) for the specified workspace.',
            inputSchema: {
                type: 'object',
                properties: {
                    workspacePath: {
                        type: 'string',
                        description: 'Workspace root directory.'
                    },
                    payload: {
                        type: 'object',
                        description: 'Object containing { projectName, codeImprovements, performanceOptimizations, securityVulnerabilities, codeQualityIssues }.'
                    }
                },
                required: ['payload']
            }
        }
    ];
}
export function createIdeationToolHandler(service, storage) {
    return async (name, args) => {
        try {
            const wsPath = normalizeWorkspacePath(args.workspacePath || getActiveWorkspace());
            switch (name) {
                case 'ideation_analyze': {
                    const report = await service.generateBestReport(wsPath);
                    if (args.saveToWorkspace !== false) {
                        await storage.saveReport(report, wsPath);
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(report, null, 2)
                            }
                        ]
                    };
                }
                case 'ideation_get': {
                    let report = await storage.getReport(wsPath);
                    if (!report) {
                        report = await service.generateBestReport(wsPath);
                        await storage.saveReport(report, wsPath);
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(report, null, 2)
                            }
                        ]
                    };
                }
                case 'ideation_promote_to_roadmap': {
                    const ideaId = String(args.ideaId);
                    const result = await storage.promoteIdeaToRoadmap(ideaId, wsPath);
                    return {
                        content: [
                            {
                                type: 'text',
                                text: result.message
                            }
                        ]
                    };
                }
                case 'ideation_export_markdown': {
                    let report = await storage.getReport(wsPath);
                    if (!report) {
                        report = await service.generateReport(wsPath);
                        await storage.saveReport(report, wsPath);
                    }
                    const md = service.exportToMarkdown(report);
                    const savedPath = await storage.exportMarkdownFile(md, wsPath);
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Successfully exported IDEATION.md to: ${savedPath}\n\n${md.slice(0, 500)}...`
                            }
                        ]
                    };
                }
                case 'ideation_save_generated': {
                    const ctx = buildProjectContext(wsPath, 10000);
                    const partial = normalizeIdeationPayload(args.payload || args, ctx, 'Antigravity AI Agent (Code-Aware)');
                    const report = service.finalizeReport(partial);
                    await storage.saveReport(report, wsPath);
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Saved AI-generated ideation report for ${report.projectName}.`
                            }
                        ]
                    };
                }
                default:
                    return {
                        isError: true,
                        content: [{ type: 'text', text: `Unknown tool: ${name}` }]
                    };
            }
        }
        catch (err) {
            return {
                isError: true,
                content: [{ type: 'text', text: `Error in ${name}: ${err?.message || String(err)}` }]
            };
        }
    };
}

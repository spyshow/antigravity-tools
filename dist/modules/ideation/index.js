import { IdeationService } from './service.js';
import { IdeationStorage } from './storage.js';
import { createIdeationTools, createIdeationToolHandler } from './tools.js';
import { normalizeWorkspacePath, getActiveWorkspace } from '../workspace.js';
export class IdeationModule {
    id = 'ideation';
    name = 'Ideation & Codebase Audits';
    description = 'Autonomous code-revealed feature discovery, performance bottleneck identification, security vulnerability audits, and technical debt analysis.';
    service;
    storage;
    tools;
    toolHandler;
    constructor(service, storage) {
        this.service = service || new IdeationService();
        this.storage = storage || new IdeationStorage();
        this.tools = createIdeationTools();
        this.toolHandler = createIdeationToolHandler(this.service, this.storage);
    }
    getTools() {
        return this.tools;
    }
    async handleToolCall(toolName, args) {
        return this.toolHandler(toolName, args);
    }
    async handleHttpRequest(url, req, res) {
        const pathname = url.pathname;
        const method = req.method;
        if (!pathname.startsWith('/api/ideation')) {
            return false;
        }
        const sendJson = (statusCode, data) => {
            res.writeHead(statusCode, {
                'Content-Type': 'application/json; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            res.end(JSON.stringify(data));
        };
        if (method === 'OPTIONS') {
            res.writeHead(204, {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            res.end();
            return true;
        }
        const parseBody = async () => {
            return new Promise((resolve) => {
                let body = '';
                req.on('data', (chunk) => { body += chunk; });
                req.on('end', () => {
                    try {
                        resolve(body ? JSON.parse(body) : {});
                    }
                    catch {
                        resolve({});
                    }
                });
            });
        };
        try {
            const wsParam = url.searchParams.get('workspace') || url.searchParams.get('workspacePath');
            const wsPath = normalizeWorkspacePath(wsParam || getActiveWorkspace());
            // GET /api/ideation
            if (pathname === '/api/ideation' && method === 'GET') {
                const report = await this.storage.getReport(wsPath);
                sendJson(200, { report, workspace: wsPath });
                return true;
            }
            // POST /api/ideation/analyze
            if (pathname === '/api/ideation/analyze' && method === 'POST') {
                const body = await parseBody();
                const targetPath = normalizeWorkspacePath(body.workspacePath || body.workspace || wsPath);
                const report = await this.service.generateBestReport(targetPath);
                await this.storage.saveReport(report, targetPath);
                sendJson(200, report);
                return true;
            }
            // POST /api/ideation/promote
            if (pathname === '/api/ideation/promote' && method === 'POST') {
                const body = await parseBody();
                const targetPath = normalizeWorkspacePath(body.workspacePath || body.workspace || wsPath);
                const result = await this.storage.promoteIdeaToRoadmap(body.ideaId, targetPath);
                sendJson(200, result);
                return true;
            }
            // POST /api/ideation/delete
            if (pathname === '/api/ideation/delete' && method === 'POST') {
                const body = await parseBody();
                const targetPath = normalizeWorkspacePath(body.workspacePath || body.workspace || wsPath);
                const updated = await this.storage.deleteIdea(body.ideaId, targetPath);
                const finalized = this.service.finalizeReport(updated);
                await this.storage.saveReport(finalized, targetPath);
                sendJson(200, finalized);
                return true;
            }
            // POST /api/ideation/clear or DELETE /api/ideation
            if ((pathname === '/api/ideation/clear' && method === 'POST') || (pathname === '/api/ideation' && method === 'DELETE')) {
                const body = method === 'POST' ? await parseBody() : {};
                const targetPath = normalizeWorkspacePath(body.workspacePath || body.workspace || wsPath);
                await this.storage.clearReport(targetPath);
                sendJson(200, { success: true, workspace: targetPath });
                return true;
            }
            // POST /api/ideation/export
            if (pathname === '/api/ideation/export' && method === 'POST') {
                const body = await parseBody();
                const targetPath = normalizeWorkspacePath(body.workspacePath || body.workspace || wsPath);
                let report = await this.storage.getReport(targetPath);
                if (!report) {
                    report = await this.service.generateReport(targetPath);
                    await this.storage.saveReport(report, targetPath);
                }
                const md = this.service.exportToMarkdown(report);
                const filePath = await this.storage.exportMarkdownFile(md, targetPath);
                sendJson(200, { success: true, filePath, markdown: md });
                return true;
            }
            sendJson(404, { error: 'Ideation API route not found' });
            return true;
        }
        catch (err) {
            sendJson(500, { error: err?.message || String(err) });
            return true;
        }
    }
}

import { AgencyService } from './service.js';
import { createAgencyTools, createAgencyToolHandler } from './tools.js';
import { normalizeWorkspacePath, getActiveWorkspace } from '../workspace.js';
export class AgencyModule {
    id = 'agency';
    name = 'Agency Agents Integration';
    description = 'Multi-agent squad orchestrator and phonebook registry generator for Agency Agents (https://github.com/msitarzewski/agency-agents-app).';
    service;
    tools;
    toolHandler;
    constructor(service) {
        this.service = service || new AgencyService();
        this.tools = createAgencyTools();
        this.toolHandler = createAgencyToolHandler(this.service);
    }
    getService() {
        return this.service;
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
        if (!pathname.startsWith('/api/agency')) {
            return false;
        }
        const sendJson = (statusCode, data) => {
            res.writeHead(statusCode, {
                'Content-Type': 'application/json; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            res.end(JSON.stringify(data));
        };
        if (method === 'OPTIONS') {
            res.writeHead(204, {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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
            // GET /api/agency/status
            if (pathname === '/api/agency/status' && method === 'GET') {
                const status = this.service.getStatus(wsPath);
                sendJson(200, {
                    ...status,
                    status,
                    installedAgentsCount: status.agentCount,
                    integrated: status.isIntegrated,
                    hasRegistry: status.filesPresent.registry,
                    hasPipelineWorkflow: status.filesPresent.pipeline,
                    hasCallingRule: status.filesPresent.rule,
                    hasGuide: status.filesPresent.readme,
                    workspace: wsPath
                });
                return true;
            }
            // GET /api/agency/agents
            if (pathname === '/api/agency/agents' && method === 'GET') {
                const agents = this.service.listAgents(wsPath);
                sendJson(200, { count: agents.length, agents, workspace: wsPath });
                return true;
            }
            // POST /api/agency/integrate
            if (pathname === '/api/agency/integrate' && method === 'POST') {
                const body = await parseBody();
                const targetPath = normalizeWorkspacePath(body.workspacePath || body.workspace || wsPath);
                const result = await this.service.integrate(targetPath);
                sendJson(200, {
                    ...result,
                    result: {
                        ...result,
                        detectedAgents: result.agentsDetected
                    },
                    detectedAgents: result.agentsDetected
                });
                return true;
            }
            sendJson(404, { error: 'Agency API route not found' });
            return true;
        }
        catch (err) {
            sendJson(500, { error: err?.message || String(err) });
            return true;
        }
    }
}

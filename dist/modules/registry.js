import { PromptsModule } from './prompts/index.js';
import { RoadmapModule } from './roadmap/index.js';
import { IdeationModule } from './ideation/index.js';
import { AgencyModule } from './agency/index.js';
export class ModuleRegistry {
    modules = new Map();
    constructor() {
        // Register Function 1: Prompts Library
        this.register(new PromptsModule());
        // Register Function 2: AI-Assisted Roadmap & Competitor Planner
        this.register(new RoadmapModule());
        // Register Function 3: Ideation & Codebase Audits (Aperant Model)
        this.register(new IdeationModule());
        // Register Function 4: Agency Agents Integration
        this.register(new AgencyModule());
    }
    register(module) {
        this.modules.set(module.id, module);
    }
    getModule(id) {
        return this.modules.get(id);
    }
    getAllModules() {
        return Array.from(this.modules.values());
    }
    getAllTools() {
        const tools = [];
        for (const mod of this.modules.values()) {
            tools.push(...mod.getTools());
        }
        return tools;
    }
    async dispatchToolCall(toolName, args) {
        for (const mod of this.modules.values()) {
            const match = mod.getTools().find(t => t.name === toolName);
            if (match) {
                return mod.handleToolCall(toolName, args);
            }
        }
        return {
            isError: true,
            content: [
                {
                    type: 'text',
                    text: `No module found to handle tool "${toolName}"`
                }
            ]
        };
    }
    async dispatchHttpRequest(url, req, res) {
        for (const mod of this.modules.values()) {
            if (mod.handleHttpRequest) {
                const handled = await mod.handleHttpRequest(url, req, res);
                if (handled)
                    return true;
            }
        }
        return false;
    }
}

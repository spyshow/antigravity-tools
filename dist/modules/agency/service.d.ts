import { AgencyDetector } from './detector.js';
import { AgencyGenerator } from './generator.js';
import { AgencyIntegrationResult, AgencyStatus, AgencySkillItem } from './types.js';
import { PromptService } from '../prompts/service.js';
export declare class AgencyService {
    private detector;
    private generator;
    private promptService;
    constructor(detector?: AgencyDetector, generator?: AgencyGenerator, promptService?: PromptService);
    getStatus(workspaceDir?: string): AgencyStatus;
    integrate(workspaceDir?: string): Promise<AgencyIntegrationResult>;
    listAgents(workspaceDir?: string): AgencySkillItem[];
}

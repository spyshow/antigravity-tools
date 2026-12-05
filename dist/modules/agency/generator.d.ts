import { AgencySkillItem } from './types.js';
export declare class AgencyGenerator {
    generateRegistryMarkdown(agents: AgencySkillItem[]): string;
    generatePipelineWorkflow(): string;
    generateInterAgentCallingRule(): string;
    generateAgencyReadme(agentCount: number): string;
}

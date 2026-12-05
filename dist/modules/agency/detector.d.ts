import { AgencySkillItem } from './types.js';
export declare class AgencyDetector {
    /**
     * Discovers all candidate skill directories across project and OS profile locations.
     */
    getCandidateSkillDirs(workspaceDir?: string): string[];
    /**
     * Scans all candidate directories to identify installed Agency Agents.
     */
    discoverAgencySkills(workspaceDir?: string): AgencySkillItem[];
}

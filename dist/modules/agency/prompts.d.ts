import { PromptItem } from '../prompts/types.js';
export declare function getAgencyDefaultPrompts(): Array<Omit<PromptItem, 'id' | 'createdAt' | 'updatedAt' | 'usageCount'>>;

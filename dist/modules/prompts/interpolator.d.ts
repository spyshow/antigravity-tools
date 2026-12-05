import { PromptVariable } from './types.js';
/**
 * Extracts all variable names and their optional default values from a template string.
 */
export declare function extractVariablesFromTemplate(template: string): PromptVariable[];
/**
 * Merges explicitly defined variables with any extracted from the template.
 */
export declare function syncVariables(template: string, existingVariables?: PromptVariable[]): PromptVariable[];
/**
 * Renders a template with provided variable values.
 */
export declare function interpolate(template: string, variables: PromptVariable[], values?: Record<string, string>): {
    rendered: string;
    variablesUsed: Record<string, string>;
    missingVariables: string[];
};

import { PromptStorage } from './storage.js';
import { PromptFilterOptions, PromptItem, RenderResult, PasteResult, PromptVariable } from './types.js';
export declare class PromptService {
    private storage;
    constructor(storage?: PromptStorage);
    getStorage(): PromptStorage;
    /**
     * Lists prompts matching optional filter criteria (search, category, tag, favorite).
     */
    listPrompts(options?: PromptFilterOptions): Promise<PromptItem[]>;
    /**
     * Retrieves a prompt by ID or case-insensitive exact title match.
     */
    getPrompt(idOrTitle: string): Promise<PromptItem | undefined>;
    /**
     * Saves or updates a prompt in the library.
     * Automatically extracts and syncs template variables.
     */
    savePrompt(input: {
        id?: string;
        title: string;
        description?: string;
        category?: string;
        tags?: string[];
        template: string;
        variables?: PromptVariable[];
        favorite?: boolean;
    }): Promise<PromptItem>;
    /**
     * Deletes a prompt by ID.
     */
    deletePrompt(id: string): Promise<boolean>;
    /**
     * Toggles the favorite status of a prompt.
     */
    toggleFavorite(id: string): Promise<PromptItem | undefined>;
    /**
     * Renders a prompt template with provided variables without modifying clipboard.
     */
    renderPrompt(idOrTitle: string, values?: Record<string, string>): Promise<RenderResult>;
    /**
     * Core feature: Renders the prompt, copies it directly to the system clipboard,
     * and increments the prompt's usage counter.
     */
    pastePrompt(idOrTitle: string, values?: Record<string, string>): Promise<PasteResult>;
    /**
     * Returns all unique categories and tags with counts.
     */
    getCategoriesAndTags(): Promise<{
        categories: Array<{
            name: string;
            count: number;
        }>;
        tags: Array<{
            name: string;
            count: number;
        }>;
        totalPrompts: number;
    }>;
    /**
     * Exports entire prompt library to JSON string.
     */
    exportJson(): Promise<string>;
    /**
     * Imports prompts from JSON string (merge or replace).
     */
    importJson(jsonStr: string, mode?: 'merge' | 'replace'): Promise<{
        imported: number;
        total: number;
    }>;
}

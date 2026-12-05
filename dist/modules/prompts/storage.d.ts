import { PromptItem } from './types.js';
export interface StorageData {
    version: number;
    updatedAt: string;
    prompts: PromptItem[];
}
export declare class PromptStorage {
    private filePath;
    private cache;
    private loaded;
    constructor(customPath?: string);
    getStoragePath(): string;
    load(): Promise<Map<string, PromptItem>>;
    persist(): Promise<void>;
    getAll(): Promise<PromptItem[]>;
    get(id: string): Promise<PromptItem | undefined>;
    set(prompt: PromptItem): Promise<void>;
    delete(id: string): Promise<boolean>;
    reset(): Promise<void>;
}

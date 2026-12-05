import * as fs from 'fs';
import * as path from 'path';
import { DEFAULT_PROMPTS } from './default-prompts.js';
import { getPromptsStoragePath } from '../../config.js';
export class PromptStorage {
    filePath;
    cache = new Map();
    loaded = false;
    constructor(customPath) {
        this.filePath = customPath || getPromptsStoragePath();
    }
    getStoragePath() {
        return this.filePath;
    }
    async load() {
        if (this.loaded) {
            return this.cache;
        }
        try {
            if (fs.existsSync(this.filePath)) {
                const raw = await fs.promises.readFile(this.filePath, 'utf-8');
                const parsed = JSON.parse(raw);
                this.cache.clear();
                for (const prompt of parsed.prompts) {
                    this.cache.set(prompt.id, prompt);
                }
            }
            else {
                // First-run seed
                this.cache.clear();
                for (const prompt of DEFAULT_PROMPTS) {
                    this.cache.set(prompt.id, { ...prompt });
                }
                await this.persist();
            }
        }
        catch (err) {
            // Fallback to default prompts in case of corrupted file
            console.error(`[PromptStorage] Error reading ${this.filePath}, falling back to defaults`, err);
            this.cache.clear();
            for (const prompt of DEFAULT_PROMPTS) {
                this.cache.set(prompt.id, { ...prompt });
            }
        }
        this.loaded = true;
        return this.cache;
    }
    async persist() {
        const dir = path.dirname(this.filePath);
        if (!fs.existsSync(dir)) {
            await fs.promises.mkdir(dir, { recursive: true });
        }
        const data = {
            version: 1,
            updatedAt: new Date().toISOString(),
            prompts: Array.from(this.cache.values())
        };
        const tempFile = `${this.filePath}.${Date.now()}.tmp`;
        const jsonStr = JSON.stringify(data, null, 2);
        await fs.promises.writeFile(tempFile, jsonStr, 'utf-8');
        await fs.promises.rename(tempFile, this.filePath);
    }
    async getAll() {
        await this.load();
        return Array.from(this.cache.values());
    }
    async get(id) {
        await this.load();
        return this.cache.get(id);
    }
    async set(prompt) {
        await this.load();
        this.cache.set(prompt.id, prompt);
        await this.persist();
    }
    async delete(id) {
        await this.load();
        if (!this.cache.has(id)) {
            return false;
        }
        this.cache.delete(id);
        await this.persist();
        return true;
    }
    async reset() {
        this.cache.clear();
        for (const prompt of DEFAULT_PROMPTS) {
            this.cache.set(prompt.id, { ...prompt });
        }
        await this.persist();
    }
}

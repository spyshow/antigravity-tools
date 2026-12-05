export declare class AINotConfiguredError extends Error {
    constructor();
}
/**
 * Minimal Gemini REST client that requests strict JSON output.
 */
export declare function generateJson<T = any>(systemInstruction: string, userPrompt: string, timeoutMs?: number): Promise<T>;
export declare function parseJsonLoose<T = any>(text: string): T;

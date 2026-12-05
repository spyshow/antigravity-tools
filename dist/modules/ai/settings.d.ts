export interface AISettings {
    geminiApiKey?: string;
    model: string;
}
export declare const DEFAULT_MODEL = "gemini-2.5-flash";
/** Loads AI settings. Environment variables take precedence over the settings file. */
export declare function loadAISettings(): AISettings;
export declare function saveAISettings(update: Partial<AISettings>): AISettings;
export declare function isAIConfigured(): boolean;
/** Public, non-secret view of the settings for the UI. */
export declare function describeAISettings(): {
    configured: boolean;
    model: string;
    keySource: string;
    keyPreview: string;
};

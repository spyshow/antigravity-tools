export interface CopyResult {
    success: boolean;
    method: string;
    message: string;
}
/**
 * Copies plain text to system clipboard across Windows, macOS, and Linux.
 */
export declare function copyToClipboard(text: string): Promise<CopyResult>;

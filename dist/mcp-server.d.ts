import { ModuleRegistry } from './modules/registry.js';
import { JSONRPCRequest, JSONRPCResponse } from './types.js';
export declare class MCPServer {
    private registry;
    private isInitialized;
    constructor(registry?: ModuleRegistry);
    start(): void;
    handleRequest(req: JSONRPCRequest): Promise<JSONRPCResponse | null>;
}

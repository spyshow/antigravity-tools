import { ModuleRegistry } from '../modules/registry.js';
export declare class WebDashboardServer {
    private server;
    private registry;
    private port;
    constructor(registry?: ModuleRegistry, port?: number);
    private resolvePreloadJs;
    start(listenPort?: number): Promise<number>;
    getPort(): number;
    stop(): Promise<void>;
}

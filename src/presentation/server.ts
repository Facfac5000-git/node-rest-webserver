import express from 'express';
import path from 'path';

import { AppRoutes } from './routes.js';

interface Options {
    port: number;
    publicDir: string;
}

export class Server {
    private app: express.Application;
    private port: number;
    private publicDir: string;

    constructor(options: Options) {
        this.app = express();
        this.port = options.port;
        this.publicDir = options.publicDir;
    }

    public async start(): Promise<void> {

        this.app.use(express.static(this.publicDir));

        this.app.use(express.json());

        this.app.use(AppRoutes.router);

        this.app.listen(this.port, () => {
            console.log(`Server running on port ${this.port}`);
        });
    }
}
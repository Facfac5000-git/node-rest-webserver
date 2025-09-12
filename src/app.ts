import { Server } from "./presentation/server.js";
import { envs } from "./config/envs.js";

function main (): void {
    const server = new Server({ port: envs.port, publicDir: envs.publicDir });
    server.start();
}

main();
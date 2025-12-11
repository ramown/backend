import http from "http";
import { Router } from "./router.js";

export class Server {
    constructor() {
        this.router = new Router();
    }

    registerRoutes(registerFn) {
        registerFn(this.router)
    }

    listen(port) {
        const server = http.createServer((req, res) => {
            this.router.handle(req, res);
        });

        server.listen(port, () => {
            console.log(`🚀 Server running on http://localhost:${port}`);
        })
    }
}
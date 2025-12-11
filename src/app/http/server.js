import http from "http";
import fs from "fs";
import path from "path";

import { Router } from "./router.js";
import { notFound } from "./responses.js";

export class Server {
    constructor() {
        this.router = new Router();
    }

    serveStatic(req, res) {
        const urlObj = new URL(req.url, `http://${req.headers.host}`);
        const pathname = urlObj.pathname;  // remove query string automaticamente

        const reqPath = pathname.replace("/public/", "");
        const filePath = path.join(process.cwd(), "public", reqPath);

        console.log("STATIC PATH:", filePath);

        if (!fs.existsSync(filePath)) {
            res.writeHead(404, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ error: "Not Found" }));
        }

        const ext = path.extname(filePath).toLowerCase();

        const mime =
            {
                ".html": "text/html",
                ".css": "text/css",
                ".js": "application/javascript",
                ".json": "application/json",
                ".png": "image/png",
                ".jpg": "image/jpeg",
                ".jpeg": "image/jpeg",
                ".svg": "image/svg+xml",
                ".ico": "image/x-icon",
            }[ext] || "text/plain";

        res.writeHead(200, { "Content-Type": mime });
        fs.createReadStream(filePath).pipe(res);
    }

    async handle(req, res) {
        const url = new URL(req.url, `http://${req.headers.host}`);

        // ⭐ INTERCEPTA qualquer rota que comece com /public/
        if (url.pathname.startsWith("/public/")) {
            return this.serveStatic(req, res);
        }

        // resto do servidor...
        const route = this.router.match(req.method, url.pathname);
        if (!route) return notFound(res);

        try {
            await route.handler(req, res, route.params);
        } catch (err) {
            console.error(err);
            return json(res, 500, { error: "Internal Error" });
        }
    }

    registerRoutes(registerFn) {
        registerFn(this.router)
    }

    listen(port) {
        const server = http.createServer((req, res) => {
            this.handle(req, res);
        });

        server.listen(port, () => {
            console.log(`🚀 Server running on http://localhost:${port}`);
        });
    }

}
import { json, notFound } from "./responses.js";

export class Router {
    constructor() {
        this.routes = [];
    }

    register(method, path, handler) {
        const isDynamic = path.includes(":");
        this.routes.push({ method, path, handler, isDynamic });
        
        // 🔥 Ordenar: rotas estáticas primeiro, depois dinâmicas
        this.routes.sort((a, b) => a.isDynamic - b.isDynamic);
    }

    match(reqMethod, reqPath) {
        const reqParts = reqPath.split("/").filter(Boolean);

        for (const route of this.routes) {
            const { method, path, handler } = route;
            if (method !== reqMethod) continue;

            const routeParts = path.split("/").filter(Boolean);
            if (routeParts.length !== reqParts.length) continue;

            const params = {};
            let matched = true;

            for (let i = 0; i < routeParts.length; i++) {
                const part = routeParts[i];
                const value = reqParts[i];

                if (part.startsWith(":")) {
                    const key = part.slice(1);
                    params[key] = value;
                    continue; 
                }

                if (part !== value) {
                    matched = false;
                    break;
                }
            }

            if (matched) {
                return { handler, params };
            }
        }

        return null;
    }

    async handle(req, res) {
        const method = req.method;
        const url = new URL(req.url, `http://${req.headers.host}`);
        const route = this.match(method, url.pathname);

        if (!route) {
            return notFound(res);
        }

        try {
            await route.handler(req, res, route.params);
        } catch (error) {
            console.error(error);
            return json(res, 500, { error: "Internal Error" });
        }
    }
}

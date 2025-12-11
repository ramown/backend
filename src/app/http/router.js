import { json, notFound } from "./responses.js";

export class Router {
    constructor() {
        this.routes = [];
    }

    register(method, path, handler) {
        this.routes.push({ method, path, handler });
    }

    match(reqMethod, reqPath) {
        for (const route of this.routes) {
            const { method, path, handler } = route;

            if (method != reqMethod) continue;

            const routeParts = path.split("/").filter(Boolean);
            const reqParts = reqPath.split("/").filter(Boolean);

            if (routeParts.length != reqParts.length) continue;

            const params = {};

            let matched = routeParts.every((part, i) => {
                if (part.startsWith(":")) {
                    const key = part.slice(1);
                    params[key] = reqParts[i];
                    return true;
                }

                return part === reqParts[i];
            });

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
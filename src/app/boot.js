import { text } from "./http/responses.js";
import { Server } from "./http/server.js";
import { env } from "../config/env.js";

const app = new Server();

app.registerRoutes((router) => {
    router.register("GET", "/", (req, res) => {
        text(res, 200, "Backend Hard-Coded OK!");
    });
});

app.listen(env.PORT);
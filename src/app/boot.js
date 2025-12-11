import { text } from "./http/responses.js";
import { Server } from "./http/server.js";
import { env } from "../config/env.js";
import { EventEmitter } from 'events';

import { buildVotingModule } from "../modules/voting/index.js";
import { buildVotingController } from "../modules/voting/controller/votingController.js";
import { setupVotingRoutes } from "../modules/voting/routes/votingRoutes.js";

import { eventBus } from "./events/event-bus.js";
import { sseHub } from "./events/index.js";

function generateId() {
    return Math.random().toString(36).slice(2);
}

// Criando o módulo Voting
const votingModule = buildVotingModule({
    idGenerator: generateId,
    eventBus,
});

const votingController = buildVotingController(votingModule);

const app = new Server();

app.registerRoutes((router) => {
    router.register("GET", "/", (req, res) => {
        text(res, 200, "Backend Hard-Coded OK!");
    });

    setupVotingRoutes(router, votingController, sseHub);
});

app.listen(env.PORT);
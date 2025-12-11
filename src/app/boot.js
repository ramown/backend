import { text } from "./http/responses.js";
import { Server } from "./http/server.js";
import { env } from "../config/env.js";

import { eventBus } from "./events/event-bus.js";
import { sseHub } from "./events/index.js";

import { buildPollModule } from "../modules/poll/index.js";
import { buildPollController } from "../modules/poll/controller/pollController.js";
import { setupPollRoutes } from "../modules/poll/routes/pollRoutes.js";

import { buildvoteModule } from "../modules/vote/index.js";
import { buildVoteController } from "../modules/vote/controller/voteController.js";
import { setupVoteRoutes } from "../modules/vote/routes/voteRoutes.js";

function generateId() {
    return Math.random().toString(36).slice(2);    
}

const pollModule = buildPollModule({ idGenerator: generateId, eventBus });

const voteModule = buildvoteModule({
    idGenerator: generateId,
    eventBus,
    pollRepository: pollModule.repository,
});

const pollController = buildPollController(pollModule);
const voteController = buildVoteController(voteModule);

const app = new Server();

app.registerRoutes((router) => {
    router.register("GET", "/", (req, res) => {
        text(res, 200, "Poll + vote backend OK!");
    });

    setupPollRoutes(router, pollController);
    setupVoteRoutes(router, voteController, sseHub);
});

app.listen(env.PORT ?? env.port);

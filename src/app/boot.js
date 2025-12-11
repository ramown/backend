import { text } from "./http/responses.js";
import { Server } from "./http/server.js";
import { env } from "../config/env.js";
import { EventEmitter } from 'events';
import { buildVotingModule } from "../modules/voting/index.js";

const eventBus = new EventEmitter();

function generateId() {
    return Math.random().toString(36).slice(2);
}

// Criando o módulo Voting
const voting = buildVotingModule({
    idGenerator: generateId,
    eventBus,
});

const app = new Server();

app.registerRoutes((router) => {
    router.register("GET", "/", (req, res) => {
        text(res, 200, "Backend Hard-Coded OK!");
    });

    router.register("GET", "test-vote", (req, res) => {
        const vote = voting.registerVote.execute({
            userId: "123",
            choice: "A"
        });

        text(res, 200, "Vote registered: " + JSON.stringify(vote));
    });
});

app.listen(env.PORT);
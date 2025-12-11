import { SSEHub } from "./sse-hub.js";
import { eventBus } from "./event-bus.js";

export const sseHub = new SSEHub();

// Sempre que um voto for registrado → enviar via SSE
eventBus.on("vote:registered", (vote) => {
    sseHub.broadcast("vote-registered", vote);
});

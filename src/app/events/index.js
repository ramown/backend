import { SSEHub } from "./sse-hub.js";
import { eventBus } from "./event-bus.js";

export const sseHub = new SSEHub();

// voto criado → manda para canal da poll
eventBus.on("vote:created", ({ pollId, vote }) => {
    const channelId = `poll:${pollId}`;
    sseHub.broadcast(channelId, "vote-created", vote);
});

// poll fechada → manda evento para canal da poll
eventBus.on("poll:closed", ({ pollId }) => {
    const channelId = `poll:${pollId}`;
    sseHub.broadcast(channelId, "poll-closed", { pollId });
});

// opcional: poll criada → pode disparar algo
eventBus.on("poll:created", ({ poll }) => {
    const channelId = `poll:${poll.id}`;
    sseHub.broadcast(channelId, "poll-created", poll);
});

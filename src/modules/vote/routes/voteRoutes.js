export function setupVoteRoutes(router, controller, sseHub) {
    // Registrar voto em uma poll específica
    router.register("POST", "/poll/:id/vote", controller.createVote);

    // Listar votos de uma poll
    router.register("GET", "/poll/:id/votes", controller.listVotesByPoll);

    // SSE: acompanhar votação em tempo real
    router.register("GET", "/poll/:id/stream", (req, res, params) => {
        const channelId = `poll:${params.id}`;
        console.log("🔥 SSE connect on", channelId);
        sseHub.connect(channelId, req, res);
    });
}

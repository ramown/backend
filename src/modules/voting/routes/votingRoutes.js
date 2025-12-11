export function setupVotingRoutes(router, controller, sseHub) {
    console.log(sseHub);
    
    router.register("GET", "/voting", controller.listVotes);
    router.register("POST", "/voting", controller.createVote);
    router.register("GET", "/voting/:id", controller.getVote);

    router.register("GET", "/voting/stream", (req, res) => {
        sseHub.connect(req, res);
    });
}
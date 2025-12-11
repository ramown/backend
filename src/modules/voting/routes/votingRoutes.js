export function setupVotingRoutes(router, controller) {
    router.register("GET", "/voting", controller.listVotes);
    router.register("POST", "/voting", controller.createVote);
    router.register("GET", "/voting/:id", controller.getVote);
}
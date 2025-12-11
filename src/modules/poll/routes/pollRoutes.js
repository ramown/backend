export function setupPollRoutes(router, controller) {
    router.register("GET", "/poll", controller.listPolls);
    router.register("POST", "/poll", controller.createPoll);
    router.register("GET", "/poll/:id", controller.getPoll);
    router.register("POST", "/poll/:id/close", controller.closePoll);
}
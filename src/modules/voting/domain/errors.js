export class VoteNotFoundError extends Error {
    constructor(id) {
        super(`Vote with id ${id} not found`);
        this.name = "VoteNotFoundError";
    }
}
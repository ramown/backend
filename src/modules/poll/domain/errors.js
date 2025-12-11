export class PollNotFoundError extends Error {
    constructor(id) {
        super(`Poll with id ${id} not found`);
        this.name = "PollNotFoundError";
    }
}

export class PollClosedError extends Error {
    constructor(id) {
        super(`Poll with id ${id} is closed`);
        this.name = "PollClosedError";
    }
}

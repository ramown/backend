import { PollNotFoundError } from "../domain/errors.js";

export class PollRepositoryMemory {
    constructor() {
        this.polls = new Map();
    }

    save(poll) {
        this.polls.set(poll.id, poll);
        return poll;
    }

    findById(id) {
        const poll = this.polls.get(id);
        if (!poll) throw new PollNotFoundError(id);
        return poll;
    }

    findAll() {
        return Array.from(this.polls.values());
    }
}

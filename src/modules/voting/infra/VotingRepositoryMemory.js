import { VoteNotFoundError } from "../domain/errors.js";

export class VotingRepositoryMemory {
    constructor() {
        this.votes = new Map();
    }

    save(vote) {
        this.votes.set(vote.id, vote);
        return vote;
    }

    findById(id) {
        const vote = this.votes.get(id);
        if (!vote) throw new VoteNotFoundError(id);
        return vote;
    }

    findAll() {
        return Array.from(this.votes.values());
    }
}

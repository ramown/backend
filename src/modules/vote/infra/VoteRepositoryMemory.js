import { VoteNotFoundError } from "../domain/errors.js";

export class VoteRepositoryMemory {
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

    findByPollId(pollId) {
        return Array.from(this.votes.values()).filter(
            (vote) => vote.pollId === pollId
        );
    }
}

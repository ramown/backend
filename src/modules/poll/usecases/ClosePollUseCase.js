import { PollNotFoundError } from "../domain/errors.js";

export class ClosePollUseCase {
    constructor(repository, eventBus) {
        this.repository = repository;
        this.eventBus = eventBus;
    }

    execute(pollId) {
        const poll = this.repository.findById(pollId);
        poll.close();
        this.repository.save(poll);

        if (this.eventBus) {
            this.eventBus.emit("poll:closed", { pollId });
        }

        return poll;
    }
}

import { Vote } from '../domain/Vote.js';

export class RegisterVoteUseCase {
    constructor(repository, idGenerator, eventBus) {
        this.repository = repository;
        this.idGenerator = idGenerator;
        this.eventBus = eventBus;      // usaremos na fase 4
    }

    execute({ userId, choice }) {
        const id = this.idGenerator();

        const vote = new Vote({
            id,
            userId,
            choice,
            createdAt: new Date(),
        });

        this.repository.save(vote);

        if (this.eventBus) {
            this.eventBus.emit("vote:registered", vote);
        }

        return vote;
    }
}
import { Vote } from '../domain/Vote.js';

export class RegisterVoteUseCase {
    constructor(repository, pollRepository, idGenerator, eventBus) {
        this.repository = repository;
        this.pollRepository = pollRepository;
        this.idGenerator = idGenerator;
        this.eventBus = eventBus;      // usaremos na fase 4
    }

    execute({ pollId, userId, choice }) {
        const poll = this.pollRepository.findById(pollId);

        if (!poll.isOpen()) {
            throw new PollClosedError(pollId);
        }

        const id = this.idGenerator();

        const vote = new Vote({
            id,
            pollId,
            userId,
            choice,
            createdAt: new Date(),
        });

        this.repository.save(vote);

        if (this.eventBus) {
            this.eventBus.emit("vote:created", { pollId, vote });
        }

        return vote;
    }
}
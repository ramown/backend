import { Poll } from "../domain/Poll.js";

export class CreatePollUseCase {
    constructor(repository, idGenerator, eventBus) {
        this.repository = repository;
        this.idGenerator = idGenerator;
        this.eventBus = eventBus;
    }

    execute({ title }) {
        const id = this.idGenerator();
        const poll = new Poll({ id, title, status: "open" });

        this.repository.save(poll);

        if (this.eventBus) {
            this.eventBus.emit("poll:created", { poll });
        }

        return poll;
    }
}

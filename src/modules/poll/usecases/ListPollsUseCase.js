export class ListPollsUseCase {
    constructor(repository) {
        this.repository = repository;
    }

    execute() {
        return this.repository.findAll();
    }
}

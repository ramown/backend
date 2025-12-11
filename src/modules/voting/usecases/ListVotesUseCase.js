export class ListVotesUseCase {
    constructor(repository) {
        this.repository = repository;
    }

    execute() {
        return this.repository.findAll();
    }
}

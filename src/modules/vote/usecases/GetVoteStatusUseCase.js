export class GetVoteStatusUseCase {
    constructor(repository) {
        this.repository = repository;
    }

    execute(id) {
        return this.repository.findById(id);
    }
}

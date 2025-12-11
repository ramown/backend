export class GetPollUseCase {
    constructor(repository) {
        this.repository = repository;
    }

    execute(pollId) {
        return this.repository.findById(pollId);
    }
}

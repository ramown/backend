export class ListVotesByPollUseCase {
    constructor(voteRepository) {
        this.voteRepository = voteRepository;
    }

    execute(pollId) {
        return this.voteRepository.findByPollId(pollId);
    }
}

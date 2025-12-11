import { VoteRepositoryMemory } from "./infra/VoteRepositoryMemory.js";
import { GetVoteStatusUseCase } from "./usecases/GetVoteStatusUseCase.js";
import { ListVotesByPollUseCase } from "./usecases/ListVotesByPollUseCase.js";
import { ListVotesUseCase } from "./usecases/ListVotesUseCase.js";
import { RegisterVoteUseCase } from "./usecases/RegisterVoteUseCase.js";

export function buildvoteModule({ idGenerator, eventBus, pollRepository }) {
    const repository = new VoteRepositoryMemory();

    return {
        registerVote: new RegisterVoteUseCase(repository, pollRepository, idGenerator, eventBus),
        getVoteStatus: new GetVoteStatusUseCase(repository),
        listVotes: new ListVotesUseCase(repository),
        listVotesByPoll: new ListVotesByPollUseCase(repository),
    };
}
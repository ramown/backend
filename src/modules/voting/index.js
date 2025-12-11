import { VotingRepositoryMemory } from "./infra/VotingRepositoryMemory.js";
import { GetVoteStatusUseCase } from "./usecases/GetVoteStatusUseCase.js";
import { ListVotesUseCase } from "./usecases/ListVotesUseCase.js";
import { RegisterVoteUseCase } from "./usecases/RegisterVoteUseCase.js";

export function buildVotingModule({ idGenerator, eventBus }) {
    const repository = new VotingRepositoryMemory();

    return {
        registerVote: new RegisterVoteUseCase(repository, idGenerator, eventBus),
        getVoteStatus: new GetVoteStatusUseCase(repository),
        listVotes: new ListVotesUseCase(repository)
    };
}
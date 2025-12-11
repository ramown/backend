import { PollRepositoryMemory } from "./infra/PollRepositoryMemory.js";
import { CreatePollUseCase } from "./usecases/CreatePollUseCase.js";
import { ClosePollUseCase } from "./usecases/ClosePollUseCase.js";
import { GetPollUseCase } from "./usecases/GetPollUseCase.js";
import { ListPollsUseCase } from "./usecases/ListPollsUseCase.js";

export function buildPollModule({ idGenerator, eventBus }) {
    const repository = new PollRepositoryMemory();

    return {
        repository,
        createPoll: new CreatePollUseCase(repository, idGenerator, eventBus),
        closePoll: new ClosePollUseCase(repository, eventBus),
        getPoll: new GetPollUseCase(repository),
        listPolls: new ListPollsUseCase(repository),
    };
}

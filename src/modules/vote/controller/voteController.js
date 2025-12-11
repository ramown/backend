import { json, notFound } from "../../../app/http/responses.js";
import { parseBody } from "../../../shared/utils/parse-body.js";
import { VoteNotFoundError } from "../domain/errors.js";

export function buildVoteController(voteModule) {
    return {
        listVotes: (req, res) => {
            const votes = voteModule.listVotes.execute();
            return json(res, 200, votes);
        },

        getVote: (req, res, params) => {
            try {
                const vote = voteModule.getVoteStatus.execute(params.id);
                return json(res, 200, vote);
            } catch (err) {
                if (err instanceof VoteNotFoundError) {
                    return notFound(res);
                }
                throw err;
            }
        },

        createVote: async (req, res, params) => {
            const pollId = params.id;
            const body = await parseBody(req);

            if (!body || !body.userId || !body.choice) {
                return json(res, 400, {
                    error: "Missing fields: userId, choice",
                });
            }

            try {
                const vote = voteModule.registerVote.execute({
                    pollId,
                    userId: body.userId,
                    choice: body.choice,
                });

                return json(res, 201, vote);
            } catch (err) {
                if (err instanceof PollNotFoundError) {
                    return json(res, 404, { error: "Poll not found" });
                }
                if (err instanceof PollClosedError) {
                    return json(res, 400, { error: "Poll is closed" });
                }
                throw err;
            }
        },

        listVotesByPoll: (req, res, params) => {
            const pollId = params.id;
            const votes = voteModule.listVotesByPoll.execute(pollId);
            return json(res, 200, votes);
        },
    };
}
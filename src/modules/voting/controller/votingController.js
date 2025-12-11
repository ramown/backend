import { json, notFound } from "../../../app/http/responses.js";
import { parseBody } from "../../../shared/utils/parse-body.js";
import { VoteNotFoundError } from "../domain/errors.js";

export function buildVotingController(votingModule) {
    return {
        listVotes: (req, res) => {
            const votes = votingModule.listVotes.execute();
            return json(res, 200, votes);
        },

        getVote: (req, res, params) => {
            try {
                const vote = votingModule.getVoteStatus.execute(params.id);
                return json(res, 200, vote);
            } catch (err) {
                if (err instanceof VoteNotFoundError) {
                    return notFound(res);
                }
                throw err;
            }
        },

        createVote: async (req, res) => {
            const body = await parseBody(req);

            if (!body || !body.userId || !body.choice) {
                return json(res, 400, {
                    error: "Missing fields: userId, choice",
                });
            }

            const vote = votingModule.registerVote.execute({
                userId: body.userId,
                choice: body.choice,
            });

            return json(res, 201, vote);
        },
    };
}
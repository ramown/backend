import { json } from "../../../app/http/responses.js";
import { parseBody } from "../../../shared/utils/parse-body.js";
import { PollNotFoundError } from "../domain/errors.js";

export function buildPollController(pollModule) {
    return {
        listPolls: (req, res) => {
            const polls = pollModule.listPolls.execute();
            return json(res, 200, polls);
        },

        getPoll: (req, res, params) => {
            try {
                const poll = pollModule.getPoll.execute(params.id);
                return json(res, 200, poll);
            } catch (err) {
                if (err instanceof PollNotFoundError) {
                    return json(res, 404, { error: "Poll not found" });
                }
                throw err;
            }
        },

        createPoll: async (req, res) => {
            const body = await parseBody(req);

            if (!body || !body.title) {
                return json(res, 400, { error: "Missing field: title" });
            }

            const poll = pollModule.createPoll.execute({
                title: body.title,
            });

            return json(res, 201, poll);
        },

        closePoll: (req, res, params) => {
            try {
                const poll = pollModule.closePoll.execute(params.id);
                return json(res, 200, poll);
            } catch (err) {
                if (err instanceof PollNotFoundError) {
                    return json(res, 404, { error: "Poll not found" });
                }
                throw err;
            }
        },
    };
}

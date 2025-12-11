export class Vote {
    constructor({ id, pollId, userId, choice, createdAt }) {
        this.id = id;
        this.pollId = pollId;
        this.userId = userId;
        this.choice = choice;
        this.createdAt = createdAt || new Date();
    }
}
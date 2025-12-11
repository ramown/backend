export class Vote {
    constructor({ id, userId, choice, createdAt }) {
        this.id = id;
        this.userId = userId;
        this.choice = choice;
        this.createdAt = createdAt || new Date();
    }
}
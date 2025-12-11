export class Poll {
    constructor({ id, title, status = "open", createdAt }) {
        this.id = id;
        this.title = title;
        this.status = status; // "open" | "closed"
        this.createdAt = createdAt || new Date();
    }

    close() {
        this.status = "closed";
    }

    isOpen() {
        return this.status === "open";
    }
}

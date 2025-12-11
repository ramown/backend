export class SSEHub {
    constructor() {
        this.channels = new Map(); // Map<channelId, Set<client>>
    }

    connect(channelId, req, res) {
        console.log("➕ NEW CLIENT on channel:", channelId);

        if (!this.channels.has(channelId)) {
            console.log("📦 creating new channel:", channelId);
            this.channels.set(channelId, new Set());
        }

        const clients = this.channels.get(channelId);

        res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "Access-Control-Allow-Origin": "*",
        });

        res.write("retry: 5000\n\n");

        const client = { req, res };
        clients.add(client);

        console.log("👥 clients in channel =", channelId, clients.size);

        req.on("close", () => {
            clients.delete(client);
            console.log("❌ client disconnected from", channelId);
        });
    }

    broadcast(channelId, eventName, data) {
        const clients = this.channels.get(channelId);
        if (!clients) return;

        const payload =
            `event: ${eventName}\n` +
            `data: ${JSON.stringify(data)}\n\n`;

        for (const client of clients) {
            client.res.write(payload);
        }
    }
}

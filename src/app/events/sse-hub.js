export class SSEHub {
    constructor() {
        this.clients = new Set();
    }

    connect(req, res) {
        // Configurar o cabeçalho SSE
        res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
            "Access-Control-Allow-Origin": "*"
        });

        res.write("retry: 5000\n\n"); // tempo padrão para reconexão

        const client = { req, res };
        this.clients.add(client);

        req.on("close", () => {
            this.clients.delete(client);
        });
    }

    broadcast(eventName, data) {
        const payload =
            `event: ${eventName}\n` +
            `data: ${JSON.stringify(data)}\n\n`;

        for (const client of this.clients) {
            client.res.write(payload);
        }
    }
}

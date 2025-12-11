export function json(res, status, data) {
    const payload = JSON.stringify(data);

    res.writeHead(status, {
        "Content-Type": "application/json",
        "ContentLength": Buffer.byteLength(payload)
    });

    res.end(payload);
}

export function text(res, status, message) {
    res.writeHead(status, {
        "Content-Type": "text/plain",
    });

    res.end(message);
}

export function notFound(res) {
    json(res, 404, { error: "Not Found" });
}

export function methodNotAllowed(res) {
    json(res, 404, { error: "Method Not Allowed" });
}
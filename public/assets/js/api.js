const API_BASE = "http://localhost:3000";

// Criar nova poll
export async function createPoll(title) {
    const res = await fetch(`${API_BASE}/poll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });
    return res.json();
}

// Listar polls
export async function listPolls() {
    const res = await fetch(`${API_BASE}/poll`);
    return res.json();
}

// Buscar poll por id
export async function getPoll(id) {
    const res = await fetch(`${API_BASE}/poll/${id}`);
    return res.json();
}

// Criar voto
export async function sendVote(pollId, userId, choice) {
    const res = await fetch(`${API_BASE}/poll/${pollId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, choice })
    });
    return res.json();
}

// Listar votos por poll
export async function listVotes(pollId) {
    const res = await fetch(`${API_BASE}/poll/${pollId}/votes`);
    return res.json();
}

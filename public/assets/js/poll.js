import { getPoll, sendVote, listVotes } from "./api.js";

const urlParams = new URLSearchParams(window.location.search);
const pollId = urlParams.get("id");

const pollTitle = document.getElementById("pollTitle");
const voteList = document.getElementById("voteList");
const voteForm = document.getElementById("voteForm");
const userIdInput = document.getElementById("userId");
const choiceInput = document.getElementById("choice");

// ----------------------------------------
// 1. Carregar dados da votação
// ----------------------------------------
async function loadPoll() {
    const poll = await getPoll(pollId);
    pollTitle.textContent = `${poll.title} (${poll.status})`;
}

// ----------------------------------------
// 2. Carregar votos iniciais
// ----------------------------------------
async function loadVotes() {
    const votes = await listVotes(pollId);
    voteList.innerHTML = "";
    votes.forEach(addVoteToList);
}

function addVoteToList(vote) {
    const li = document.createElement("li");
    li.textContent = `${vote.userId} → ${vote.choice}`;
    voteList.appendChild(li);
}

// ----------------------------------------
// 3. Abrir SSE
// ----------------------------------------
function startSSE() {
    const es = new EventSource(`/poll/${pollId}/stream`);

    es.addEventListener("vote-created", (event) => {
        const vote = JSON.parse(event.data);
        addVoteToList(vote);
    });

    es.addEventListener("poll-closed", () => {
        pollTitle.textContent += " (ENCERRADA)";
    });
}

// ----------------------------------------
// 4. Enviar voto
// ----------------------------------------
voteForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    await sendVote(pollId, userIdInput.value, choiceInput.value);

    userIdInput.value = "";
    choiceInput.value = "";
});

// ----------------------------------------

loadPoll();
loadVotes();
startSSE();

import { createPoll, listPolls } from "./api.js";

const pollList = document.getElementById("pollList");
const createPollForm = document.getElementById("createPollForm");
const pollTitleInput = document.getElementById("pollTitle");

async function loadPolls() {
    const polls = await listPolls();
    pollList.innerHTML = "";

    polls.forEach((poll) => {
        const li = document.createElement("li");

        const link = document.createElement("a");
        link.href = `/public/poll.html?id=${poll.id}`;
        link.textContent = `${poll.title} (${poll.status})`;

        li.appendChild(link);
        pollList.appendChild(li);
    });
}

createPollForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = pollTitleInput.value.trim();
    if (!title) return;

    await createPoll(title);
    pollTitleInput.value = "";

    loadPolls();
});

loadPolls();

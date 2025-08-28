"use strict";
console.log("Playlist Builder startar...");
const form = document.querySelector("#track-form");
const titleInput = document.querySelector("#title");
const durationInput = document.querySelector("#duration");
const list = document.querySelector("#list");
const totalEl = document.querySelector("#total");
const tracks = [];
function parseDuration(input) {
    const parts = input.split(":");
    if (parts.length !== 2)
        return null;
    const minutes = parseInt(parts[0] ?? "", 10);
    const seconds = parseInt(parts[1] ?? "", 10);
    if (isNaN(minutes) || isNaN(seconds) || seconds < 0 || seconds >= 60) {
        return null;
    }
    return minutes * 60 + seconds;
}
function formatDuration(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const durationStr = durationInput.value.trim();
    const duration = parseDuration(durationStr);
    if (!title || duration === null) {
        alert("Fyll i giltig titel och längd (t.ex. 3:45)");
        return;
    }
    const track = { title, duration };
    tracks.push(track);
    titleInput.value = "";
    durationInput.value = "";
    render();
});
function render() {
    list.innerHTML = "";
    let totalDuration = 0;
    tracks.forEach((track, index) => {
        const li = document.createElement("li");
        li.textContent = `${track.title} — ${formatDuration(track.duration)}`;
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "🗑️";
        removeBtn.addEventListener("click", () => {
            tracks.splice(index, 1);
            render();
        });
        li.appendChild(removeBtn);
        list.appendChild(li);
        totalDuration += track.duration;
    });
    totalEl.textContent = formatDuration(totalDuration);
}

// 1. Button changes content
const vibeBtn = document.querySelector("#vibe-btn");
const vibeText = document.querySelector("#vibe-text");
const vibes = [
  "Current Mood: Late Night VHS Static",
  "Current Mood: 1989 Tokyo Mall Atrium",
  "Current Mood: Sunset Grid Highway",
  "Current Mood: Pastel Windows 95 Startup"
];
let vibeIndex = 0;

vibeBtn.addEventListener("click", () => {
  vibeIndex = (vibeIndex + 1) % vibes.length;
  vibeText.textContent = vibes[vibeIndex];
});

// 2. Style changes on input in real time
const moodInput = document.querySelector("#mood-input");
const previewBox = document.querySelector("#preview-box");
const previewOutput = document.querySelector("#preview-output");

moodInput.addEventListener("input", () => {
  const value = moodInput.value.trim();
  if (value.length > 0) {
    previewBox.classList.add("neon-active");
    previewBox.style.borderWidth = "3px";
    previewOutput.textContent = `Now Playing: ${value}`;
  } else {
    previewBox.classList.remove("neon-active");
    previewBox.style.borderWidth = "2px";
    previewOutput.textContent = "Waiting for input...";
  }
});

// 3. Dynamic list (createElement + appendChild + remove bonus)
const trackInput = document.querySelector("#track-input");
const addTrackBtn = document.querySelector("#add-track-btn");
const trackList = document.querySelector("#track-list");

addTrackBtn.addEventListener("click", () => {
  const trackName = trackInput.value.trim();
  if (!trackName) return;

  const listItem = document.createElement("li");
  listItem.textContent = `${trackName} `;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");
  removeBtn.addEventListener("click", () => {
    listItem.remove();
  });

  listItem.appendChild(removeBtn);
  trackList.appendChild(listItem);
  trackInput.value = "";
});

// Enable remove button on the initial starter item
document.querySelectorAll(".remove-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.remove();
  });
});

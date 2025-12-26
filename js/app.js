
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const castBtn = document.getElementById("castBtn");
const castsList = document.getElementById("castsList");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let castCount = 0;


function formatTime(ms) {
  let hours = Math.floor(ms / 3600000);
  let minutes = Math.floor((ms % 3600000) / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + ":" +
    String(milliseconds).padStart(3, "0")
  );
}


function startTimer() {
  if (isRunning) return;

  isRunning = true;
  startBtn.disabled = true;
  pauseBtn.disabled = false;

  startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
  }, 10);
}


function pauseTimer() {
  if (!isRunning) return;

  clearInterval(timerInterval);
  isRunning = false;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}


function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  elapsedTime = 0;
  castCount = 0;

  display.textContent = "- 00:00:00:000";
  castsList.innerHTML = "";

  startBtn.disabled = false;
  pauseBtn.disabled = true;
}


function castTime() {
  let currentTime = display.textContent.replace("- ", "");
  castCount++;

  const li = document.createElement("li");
  li.textContent = `CAST ${castCount} - ${currentTime}`;
  castsList.appendChild(li);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
castBtn.addEventListener("click", castTime);

// =====================
// INITIAL STATE
// =====================
display.textContent = "00:00:00:000";
pauseBtn.disabled = true;

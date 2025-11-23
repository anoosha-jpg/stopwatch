let startTime = 0;
let timePassed = 0;
let timer = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

// Convert milliseconds to MM:SS.ms format
// function formatTime(ms) {
//     const totalSeconds = ms / 1000;
//     const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
//     const seconds = Math.floor(totalSeconds % 60).toString().padStart(2, "0");
//     const milliseconds = Math.floor((ms % 1000) / 10).toString().padStart(2, "0");
//     return `${minutes}:${seconds}.${milliseconds}`;
// }

function formatTime(ms) {
  let totalSeconds = ms / 1000;
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = Math.floor(totalSeconds % 60);
  let milliseconds = Math.floor((ms % 1000) / 10);

  // add leading zero if needed
  if (minutes < 10) minutes = "0" + minutes;
  if (seconds < 10) seconds = "0" + seconds;
  if (milliseconds < 10) milliseconds = "0" + milliseconds;

  return minutes + ":" + seconds + "." + milliseconds;
}


function updateDisplay() {
    const now = Date.now();
    timePassed = now - startTime;
    display.textContent = formatTime(timePassed);
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (!timer) {
        startTime = Date.now() - timePassed;
        timer = setInterval(updateDisplay, 10);
    }
});

document.getElementById("stopBtn").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});

document.getElementById("resetBtn").addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    timePassed = 0;
    display.textContent = "00:00.00";
    laps.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
    if (timePassed > 0) {
        const lap = document.createElement("div");
        lap.classList.add("lap");
        lap.innerHTML = `<span>Lap ${laps.children.length + 1}</span> ${formatTime(timePassed)}`;
        laps.prepend(lap);
    }
});
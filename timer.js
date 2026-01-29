let interval = null;
let seconds = 0;

function startTimer(onTick) {
  if (interval) return;
  interval = setInterval(() => {
    seconds++;
    onTick(seconds);
  }, 1000);
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
  const t = seconds;
  seconds = 0;
  return t;
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}
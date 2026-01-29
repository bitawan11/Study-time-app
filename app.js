const records = load("records", []);
const subjects = load("subjects", { 勉強: "#4fc3f7" });

const select = document.getElementById("subjectSelect");
const display = document.getElementById("timerDisplay");

function refreshSubjects() {
  select.innerHTML = "";
  Object.keys(subjects).forEach(s => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    select.appendChild(o);
  });
}
refreshSubjects();

/* タイマー */
document.getElementById("startBtn").onclick = () => {
  startTimer(sec => {
    display.textContent = formatTime(sec);
  });
};

document.getElementById("pauseBtn").onclick = pauseTimer;

document.getElementById("stopBtn").onclick = () => {
  const sec = stopTimer();
  if (sec > 0) {
    records.push({
      subject: select.value,
      time: sec / 60,
      date: new Date().toISOString()
    });
    save("records", records);
    drawCharts(records, subjects);
  }
  display.textContent = "00:00";
};

/* 科目追加 */
document.getElementById("showAddSubject").onclick = () => {
  addSubjectArea.style.display = "block";
};

document.getElementById("saveSubject").onclick = () => {
  const name = newSubject.value.trim();
  if (!name) return;
  subjects[name] = newColor.value;
  save("subjects", subjects);
  refreshSubjects();
  addSubjectArea.style.display = "none";
  newSubject.value = "";
};

drawCharts(records, subjects);
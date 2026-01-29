let pieChart = null;
let barChart = null;

function drawCharts(records, subjects) {
  drawPie(records, subjects);
  drawBar(records);
}

function drawPie(records, subjects) {
  const sum = {};
  records.forEach(r => {
    sum[r.subject] = (sum[r.subject] || 0) + r.time;
  });

  if (pieChart) pieChart.destroy();

  pieChart = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: Object.keys(sum),
      datasets: [{
        data: Object.values(sum),
        backgroundColor: Object.keys(sum).map(s => subjects[s])
      }]
    }
  });
}

function drawBar(records) {
  const g = {};
  records.forEach(r => {
    const key = r.date.slice(0,10);
    g[key] = (g[key] || 0) + r.time;
  });

  if (barChart) barChart.destroy();

  barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: Object.keys(g),
      datasets: [{
        data: Object.values(g),
        backgroundColor: "#4fc3f7"
      }]
    }
  });
}
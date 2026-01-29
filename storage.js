function load(key, def) {
  const v = localStorage.getItem(key);
  return v ? JSON.parse(v) : def;
}

function save(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}
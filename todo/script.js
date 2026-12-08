const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Date.now() can repeat if two get added in the same ms, so tack on a random bit
function makeId() {
  return Date.now() + "-" + Math.random().toString(36).slice(2, 7);
}

function render() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    list.innerHTML = `<li class="empty">no tasks yet</li>`;
    return;
  }

  for (const task of tasks) {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    if (task.done) li.classList.add("done");

    const check = document.createElement("button");
    check.className = "check";
    check.textContent = task.done ? "✓" : "";
    check.setAttribute("aria-label", task.done ? "mark as not done" : "mark as done");

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = task.text; // textContent so nobody can inject html

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "✕";
    del.setAttribute("aria-label", "delete " + task.text);

    li.append(check, text, del);
    list.appendChild(li);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  tasks.push({ id: makeId(), text: value, done: false });
  save();
  render();
  input.value = "";
});

// one listener on the list instead of one per button
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li || !li.dataset.id) return;
  const id = li.dataset.id;

  if (e.target.classList.contains("check")) {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
  } else if (e.target.classList.contains("delete")) {
    tasks = tasks.filter((t) => t.id !== id);
  } else {
    return;
  }

  save();
  render();
});

render();

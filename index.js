const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "🌙 Тёмная";
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeToggle.textContent = isLight ? "🌙 Тёмная" : "☀️ Светлая";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

document.getElementById("year").textContent = new Date().getFullYear();

const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos") || "null") || [
  { text: "Открыть index.html в браузере", done: true },
  { text: "Протестировать переключение темы", done: false }
];

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (item.done ? " done" : "");

    const span = document.createElement("span");
    span.textContent = item.text;
    span.addEventListener("click", () => {
      todos[index].done = !todos[index].done;
      saveAndRender();
    });

    const del = document.createElement("button");
    del.className = "del-btn";
    del.type = "button";
    del.textContent = "✕";
    del.addEventListener("click", () => {
      todos.splice(index, 1);
      saveAndRender();
    });

    li.append(span, del);
    todoList.appendChild(li);
  });
}

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  todoInput.value = "";
  saveAndRender();
}

addTodoBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo();
});
renderTodos();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  formStatus.textContent = `Спасибо, ${name}! Сообщение принято локально.`;
  contactForm.reset();
});

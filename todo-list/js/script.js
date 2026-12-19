// Les tâches sont stockées dans le navigateur pour rester présentes après rechargement.
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const remainingCount = document.getElementById("remaining-count");
const emptyMessage = document.getElementById("empty-message");
let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
let currentFilter = "all";

// Sauvegarde la liste actuelle dans localStorage.
function saveTasks() {
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// Affiche les tâches selon le filtre sélectionné.
function renderTasks() {
  taskList.innerHTML = "";
  const visibleTasks = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "done") return task.completed;
    return true;
  });

  visibleTasks.forEach(function (task) {
    const item = document.createElement("li");
    item.className = "task-item" + (task.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Marquer comme terminée");
    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Supprimer";
    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (element) { return element.id !== task.id; });
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, deleteButton);
    taskList.appendChild(item);
  });

  const remaining = tasks.filter(function (task) { return !task.completed; }).length;
  remainingCount.textContent = remaining + (remaining > 1 ? " tâches restantes" : " tâche restante");
  emptyMessage.hidden = visibleTasks.length !== 0;
}

// Ajoute une tâche si le champ n'est pas vide.
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === "") {
    taskInput.focus();
    return;
  }
  tasks.push({ id: Date.now(), text: text, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

// Change le filtre actif.
document.querySelectorAll(".filter").forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(function (filterButton) {
      filterButton.classList.toggle("active", filterButton === button);
    });
    renderTasks();
  });
});

// Supprime toutes les tâches déjà terminées.
document.getElementById("clear-done").addEventListener("click", function () {
  tasks = tasks.filter(function (task) { return !task.completed; });
  saveTasks();
  renderTasks();
});

renderTasks();

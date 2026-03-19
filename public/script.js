const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks when page opens
window.addEventListener("DOMContentLoaded", fetchTasks);

// Fetch tasks from backend
async function fetchTasks() {
  try {
    const res = await fetch("/api/tasks");
    const tasks = await res.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {
      renderTask(task);
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
  }
}

// Add task
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

async function addTask() {
  const text = taskInput.value.trim();

  if (!text) return;

  try {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    const newTask = await res.json();

    if (!res.ok) {
      alert(newTask.error || "Failed to add task");
      return;
    }

    renderTask(newTask, true);
    taskInput.value = "";
  } catch (error) {
    console.error("Error adding task:", error);
  }
}

// Render task in UI
function renderTask(task, prepend = false) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;

  li.innerHTML = `
    <span class="task-text">${task.text}</span>
    <button class="delete-btn">Delete</button>
  `;

  li.querySelector(".delete-btn").addEventListener("click", () => deleteTask(task.id, li));

  if (prepend) {
    taskList.prepend(li);
  } else {
    taskList.appendChild(li);
  }
}

// Delete task
async function deleteTask(id, element) {
  try {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "DELETE"
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to delete task");
      return;
    }

    element.remove();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
}
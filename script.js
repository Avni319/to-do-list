const todoInput = document.getElementById("todo-input");
const addTaskBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add task
addTaskBtn.addEventListener("click", addTask);

// Add task using Enter key
todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskText = todoInput.value.trim();

    // prevent empty + duplicate tasks
    if (taskText && !tasks.some(t => t.text === taskText)) {
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(task);
        todoInput.value = "";
        todoInput.focus();
        saveTasks();
        renderTasks();
    }
}

function updateTaskCount() {
    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    taskCount.textContent = total === 0
        ? "No tasks yet"
        : `${done} of ${total} task${total === 1 ? "" : "s"} completed`;
}

// Render tasks
function renderTasks() {
    todoList.innerHTML = "";

    if (tasks.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty-state";
        empty.textContent = "Your list is empty. Add a task above!";
        todoList.appendChild(empty);
        updateTaskCount();
        return;
    }

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.setAttribute("data-id", task.id);

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn">Delete</button>
        `;

        // Toggle complete
        li.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Delete task
        const deleteBtn = li.querySelector(".delete-btn");
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks = tasks.filter((t) => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        todoList.appendChild(li);
    });

    updateTaskCount();
}

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Initial render on page load
renderTasks();

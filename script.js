const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const priorityInput = document.getElementById("priorityInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");

const searchInput = document.getElementById("searchInput");
const darkModeBtn = document.getElementById("darkModeBtn");

let currentFilter = "all";

let tasks;

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (error) {
    localStorage.removeItem("tasks");
    tasks = [];
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    taskCount.textContent = "Tasks: " + tasks.length;
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    let searchText = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    filteredTasks.forEach(function(task) {

        let originalIndex = tasks.indexOf(task);

        let li = document.createElement("li");

        let priority = task.priority || "Medium";

        let taskInfo = document.createElement("div");
        taskInfo.style.display = "flex";
        taskInfo.style.alignItems = "center";
        taskInfo.style.gap = "12px";
        taskInfo.style.flexWrap = "wrap";

        let taskText = document.createElement("span");
        taskText.textContent = task.text;

        let badge = document.createElement("span");
        badge.classList.add("priority-badge");

        if (priority === "High") {
            badge.textContent = "HIGH";
            badge.classList.add("high");
        }

        if (priority === "Medium") {
            badge.textContent = "MEDIUM";
            badge.classList.add("medium");
        }

        if (priority === "Low") {
            badge.textContent = "LOW";
            badge.classList.add("low");
        }

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "#888";
            taskText.style.opacity = "0.7";
        }

        taskText.addEventListener("click", function() {

            tasks[originalIndex].completed =
                !tasks[originalIndex].completed;

            saveTasks();
            renderTasks();

        });

        taskInfo.appendChild(taskText);
        taskInfo.appendChild(badge);

        if (task.dueDate) {

            let dateText = document.createElement("span");

            dateText.textContent = "📅 " + task.dueDate;

            dateText.style.fontSize = "14px";
            dateText.style.color = "#666";

            taskInfo.appendChild(dateText);
        }

        let editBtn = document.createElement("button");
        editBtn.textContent = "✏️";

        editBtn.addEventListener("click", function() {

            let updatedTask = prompt(
                "Edit your task:",
                task.text
            );

            if (
                updatedTask !== null &&
                updatedTask.trim() !== ""
            ) {

                tasks[originalIndex].text =
                    updatedTask.trim();

                saveTasks();
                renderTasks();
            }

        });

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";

        deleteBtn.addEventListener("click", function() {

            if (confirm("Delete this task?")) {

                tasks.splice(originalIndex, 1);

                saveTasks();
                renderTasks();
            }

        });

        let actions = document.createElement("div");
        actions.className = "actions";

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(taskInfo);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

    updateCounter();
}

allBtn.addEventListener("click", function() {
    currentFilter = "all";
    renderTasks();
});

completedBtn.addEventListener("click", function() {
    currentFilter = "completed";
    renderTasks();
});

pendingBtn.addEventListener("click", function() {
    currentFilter = "pending";
    renderTasks();
});

searchInput.addEventListener("input", function() {
    renderTasks();
});

darkModeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

addBtn.addEventListener("click", function() {

    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false,
        priority: priorityInput.value,
        dueDate: dateInput.value
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    dateInput.value = "";
});

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addBtn.click();
    }

});

renderTasks();
// Task array
let tasks = [];

// Event Listener
document.getElementById("addTaskBtn").addEventListener("click", addTask);

// Add Task Function
function addTask() {
    let taskName = document.getElementById("taskName").value.trim();
    let employeeName = document.getElementById("employeeName").value.trim();
    let message = document.getElementById("message");

    // Validation
    if (taskName === "" || employeeName === "") {
        message.innerHTML = "❌ Please enter task and employee name!";
        message.style.color = "red";
        return;
    }

    // Task object
    let task = {
        name: taskName,
        employee: employeeName,
        status: "Pending"
    };

    tasks.push(task);

    message.innerHTML = "✅ Task added successfully!";
    message.style.color = "green";

    // Clear inputs
    document.getElementById("taskName").value = "";
    document.getElementById("employeeName").value = "";

    displayTasks();
}

// Display tasks
function displayTasks() {
    let table = document.getElementById("taskTable");
    table.innerHTML = "";

    tasks.forEach(function(task, index) {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${task.name}</td>
            <td>${task.employee}</td>
            <td>${task.status}</td>
            <td>
                <button class="doneBtn" onclick="markDone(${index})">Done</button>
                <button class="deleteBtn" onclick="deleteTask(${index})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

// Mark task completed
function markDone(index) {
    tasks[index].status = "Completed";
    displayTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

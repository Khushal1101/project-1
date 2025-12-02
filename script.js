const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");


// Dark Mode Toggle
themeToggle.addEventListener("click", () => {
document.body.classList.toggle("dark");
themeToggle.textContent = document.body.classList.contains("dark")
? "☀️ Light Mode"
: "🌙 Dark Mode";
});


addTaskBtn.addEventListener("click", () => {
const task = taskInput.value.trim();
if (task === "") return;
createTask(task);
taskInput.value = "";
});

function createTask(task){
const li = document.createElement("li");


const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.className = "task-checkbox";


const taskText = document.createElement("span");
taskText.textContent = task;


// Edit Button
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.className = "edit-btn";
editBtn.addEventListener("click", () => {
const newTask = prompt("Edit Task:", taskText.textContent);
if (newTask) taskText.textContent = newTask;
});


// Delete Button
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.className = "delete-btn";
deleteBtn.addEventListener("click", () => li.remove());

checkbox.addEventListener("change", () => {
if (checkbox.checked) {
li.classList.add("completed");
taskList.appendChild(li); // move to bottom
} else {
li.classList.remove("completed");
}
});


li.appendChild(checkbox);
li.appendChild(taskText);
li.appendChild(editBtn);
li.appendChild(deleteBtn);
taskList.appendChild(li);
}


// Filters
filterButtons.forEach(btn => {
btn.addEventListener("click", () => {
document.querySelector(".filter-btn.active").classList.remove("active");
btn.classList.add("active");
filterTasks(btn.dataset.filter);
});
});

function filterTasks(filter){
const tasks = document.querySelectorAll("li");
tasks.forEach(task => {
switch(filter){
case "all":
task.style.display = "flex";
break;
case "completed":
task.style.display = task.classList.contains("completed") ? "flex" : "none";
break;
case "pending":
task.style.display = task.classList.contains("completed") ? "none" : "flex";
break;
}
});
}
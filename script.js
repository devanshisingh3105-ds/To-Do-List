var taskInput = document.getElementById("taskInput");
var addButton = document.getElementById("addButton");
var taskList = document.getElementById("taskList");

addButton.onclick = function () {
  var taskText = taskInput.value;

  if (taskText === "") {
    return;
  }

  var newTask = document.createElement("li");
  newTask.textContent = taskText;

  var deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "deleteButton";

  deleteButton.onclick = function () {
    taskList.removeChild(newTask);
  };

  newTask.appendChild(deleteButton);
  taskList.appendChild(newTask);

  taskInput.value = "";
};
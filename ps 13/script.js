function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") {
    alert("Enter a task!");
    return;
  }

  // Create list item
  let li = document.createElement("li");
  li.textContent = taskText;

  // Create delete button
  let btn = document.createElement("button");
  btn.textContent = "Delete";
  btn.className = "deleteBtn";

  // Delete functionality
  btn.onclick = function () {
    li.remove();
  };

  li.appendChild(btn);

  document.getElementById("taskList").appendChild(li);

  input.value = ""; // clear input
}
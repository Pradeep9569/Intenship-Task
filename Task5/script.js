let task = document.getElementById("inputItem");
let taskList = document.getElementById("inputlist");

function addTask() {
    const taskText = task.value.trim();

    if(taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;

    const actions = document.createElement("div");
    actions.className = "actions";

    const doneBtn = document.createElement("button");
     doneBtn.textContent = "✔";
     doneBtn.className = "done";
     doneBtn.onclick = () => {
        li.classList.toggle("completed");
     };

     const editBtn = document.createElement("button");

      editBtn.textContent = "✏";
      editBtn.className = "edit";

     editBtn.onclick = () =>  {
        const newTask = prompt("Edit task:", span.textContent);
        if(newTask !== null && newTask.trim() !== "") {
            span.textContent = newTask;
        }
     };

     const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => {
        taskList.removeChild(li);
    };

     actions.appendChild(doneBtn);
     actions.appendChild(editBtn);
     actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);

    task.value = "";
}




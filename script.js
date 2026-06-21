let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);
}

function addTask(){

const taskInput =
document.getElementById("taskInput");

const priority =
document.getElementById("priority").value;

if(taskInput.value.trim()===""){
alert("Enter a task");
return;
}

tasks.push({
text:taskInput.value,
priority:priority,
completed:false
});

taskInput.value="";

renderTasks();
}

function renderTasks(){

const taskList =
document.getElementById("taskList");

const search =
document.getElementById("search")
.value.toLowerCase();

taskList.innerHTML="";

let filtered =
tasks.filter(task =>
task.text.toLowerCase()
.includes(search)
);

filtered.forEach((task,index)=>{

taskList.innerHTML += `
<li>

<div>

<span class="${
task.completed ? 'completed' : ''
}">
${task.text}
</span>

<br>

<small class="${
task.priority.toLowerCase()
}">
${task.priority}
Priority
</small>

</div>

<div class="actions">

<button onclick="toggleTask(${index})">
✔
</button>

<button onclick="editTask(${index})">
✏
</button>

<button onclick="deleteTask(${index})">
🗑
</button>

</div>

</li>
`;
});

document.getElementById("taskCount")
.innerText =
`Total Tasks: ${tasks.length}`;

saveTasks();
}

function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

renderTasks();
}

function editTask(index){

let newTask =
prompt(
"Edit Task",
tasks[index].text
);

if(newTask){

tasks[index].text = newTask;

renderTasks();
}
}

function deleteTask(index){

tasks.splice(index,1);

renderTasks();
}

renderTasks();
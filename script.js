const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

// an array of task
let task=[];

addTaskButton.addEventListener('click',()=>{
    let taskText=todoInput.value.trim();
    if(taskText==="")return;

    const newTask={
        id : Date.now(),
        text : taskText,
        completed : false,
    };
    task.push(newTask);
    todoInput.value="";//clear input
    
})


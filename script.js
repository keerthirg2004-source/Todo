document.addEventListener("DOMContentLoaded",()=>
{
    const storedTasks=JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks)
    {
        storedTasks.forEach((task)=>tasks.push(task))
        updateTaskList();
        updatestats();
    }
})


let tasks=[];
const saveTasks=()=>
{
    localStorage.setItem('taks',JSON.stringify(tasks))
}

const addTask= () => {
    const taskInput=document.getElementById("taskInput");
    const text=taskInput.value.trim();
    if(text)
    {
        tasks.push({ text: text, completed:false});
        taskInput.value="";
        updateTaskList();
        updatestats();
        saveTasks();
    }
 
};
const toggleTaskComplete=(index)=>{
    tasks[index].completed= !tasks[index].completed;
    updateTaskList();
    updatestats();
    saveTasks();
  
};
const deleteTask=(index)=>
{
    tasks.splice(index,1);
    updateTaskList();
    updatestats();
    saveTasks();

};
const editTask=(index)=>{
    const taskInput=document.getElementById('taskInput')
    taskInput.value=tasks[index].text;

    tasks.splice(index,1)
    updateTaskList();
    updatestats();
    saveTasks();
};
const updatestats=()=>{
    const completeTasks=tasks.filter(task=>task.completed).length
    const totalTasks=tasks.length
    const progress=(completeTasks/totalTasks)*100;
    const progressbar=document.getElementById('progress')

    progressbar.style.width=`${progress}%`;
    document.getElementById("number").innerText=`${completeTasks}/${totalTasks}`;
 
    if (tasks.length && completeTasks === totalTasks) {
    launchConfetti();
}

};



const updateTaskList=()=>{

    const tasklist =document.getElementById("task-list");
    tasklist.innerHTML='';

    tasks.forEach((task,index)=>
    {
        const listItem=document.createElement('li')
       listItem.innerHTML = `
    <div class="taskItem">
        <div class="task ${task.completed ? 'completed' : ''}">
            <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""} />
            <p>${task.text}</p>
        </div>
        <div class="icons">
            <img src="edit.png" onClick="editTask(${index})" />
            <img src="bin.png" onClick="deleteTask(${index})" />
        </div>
    </div>
`;

        listItem.addEventListener("change",()=>toggleTaskComplete(index));
        tasklist.append(listItem);
    }
    )
}
document.getElementById("newTask").addEventListener("click",function(e){
    e.preventDefault()

    addTask();
});

const launchConfetti=()=>
{
    const defaults = {
  spread: 360,
  ticks: 50,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
  shapes: ["star"],
  colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
};

function shoot() {
  confetti({
    ...defaults,
    particleCount: 40,
    scalar: 1.2,
    shapes: ["star"],
  });

  confetti({
    ...defaults,
    particleCount: 10,
    scalar: 0.75,
    shapes: ["circle"],
  });
}

setTimeout(shoot, 0);
setTimeout(shoot, 100);
setTimeout(shoot, 200);
}

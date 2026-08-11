let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Add Task
function addTask(){

    let taskInput = document.getElementById("taskInput");
    let category = document.getElementById("category");
    let deadline = document.getElementById("deadline");


    if(taskInput.value === ""){
        alert("Please enter task!");
        return;
    }


    let task = {
        id: Date.now(),
        name: taskInput.value,
        category: category.value,
        deadline: deadline.value,
        completed:false
    };


    tasks.push(task);

    saveTasks();

    displayTasks();


    taskInput.value="";
    deadline.value="";
}



// Display Tasks
function displayTasks(filter="All"){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML="";


    tasks.forEach(task=>{


        if(filter=="Completed" && !task.completed)
            return;


        if(filter=="Pending" && task.completed)
            return;



        let div=document.createElement("div");

        div.className="task";

        if(task.completed){
            div.classList.add("completed");
        }



        div.innerHTML=`

        <div class="task-info">

            <h3>${task.name}</h3>

            <p>
            📌 ${task.category}
            </p>

            <p>
            ⏰ ${task.deadline ? 
            getTimer(task.deadline,task.id) 
            :"No Deadline"}
            </p>

        </div>


        <div class="actions">

            <button class="complete" onclick="completeTask(${task.id})">
            ✔
            </button>


            <button class="delete" onclick="deleteTask(${task.id})">
            🗑
            </button>

        </div>

        `;


        taskList.appendChild(div);


    });

}



// Timer Function

function getTimer(date,id){

    let end = new Date(date).getTime();

    let now = new Date().getTime();


    let distance = end-now;


    if(distance<0){
        return "⛔ Time Over";
    }


    let days=Math.floor(distance/(1000*60*60*24));

    let hours=Math.floor(
        (distance%(1000*60*60*24))/(1000*60*60)
    );


    let minutes=Math.floor(
        (distance%(1000*60*60))/(1000*60)
    );


    let seconds=Math.floor(
        (distance%(1000*60))/1000
    );


    return `${days}d ${hours}h ${minutes}m ${seconds}s`;

}



// Complete Task

function completeTask(id){

    tasks=tasks.map(task=>{

        if(task.id===id){
            task.completed=!task.completed;
        }

        return task;

    });


    saveTasks();

    displayTasks();

}



// Delete Task

function deleteTask(id){

    tasks=tasks.filter(task=>task.id!==id);

    saveTasks();

    displayTasks();

}



// Save Data

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



// Filter

function filterTasks(){

    let filter=document.getElementById("filterTask").value;

    displayTasks(filter);

}



// Auto Refresh Timer

setInterval(()=>{

    displayTasks();

},1000);



// Load Tasks

displayTasks();
// Dark Mode

function darkMode(){

    document.body.classList.toggle("dark");

}



// Progress Bar

function updateProgress(){

    let completed =
    tasks.filter(task=>task.completed).length;


    let total=tasks.length;


    let percent=0;


    if(total>0){
        percent=(completed/total)*100;
    }


    document.getElementById("progressBar")
    .style.width=percent+"%";


    document.getElementById("progressText")
    .innerHTML=
    `${Math.round(percent)}% Completed`;

}



// Notification

function checkDeadline(){

    let now=new Date().getTime();


    tasks.forEach(task=>{

        if(task.deadline && !task.completed){

            let time=
            new Date(task.deadline).getTime()-now;


            if(time < 60000 && time > 0){

                alert(
                "⏰ Task Deadline Near: "+
                task.name
                );

            }

        }

    });

}


// Drag Drop

let draggedTask=null;


function dragTask(event,id){

    draggedTask=id;

}


function allowDrop(event){

    event.preventDefault();

}


function dropTask(event){

    event.preventDefault();

    console.log("Task moved");

}



// Refresh

setInterval(()=>{

    updateProgress();

    checkDeadline();

},1000);
// Date & Time

function updateClock(){

    let now = new Date();


    document.getElementById("time")
    .innerHTML =
    now.toLocaleTimeString();


    document.getElementById("currentDate")
    .innerHTML =
    now.toDateString();

}


setInterval(updateClock,1000);

updateClock();



// Statistics

function updateStats(){

    let total = tasks.length;


    let completed =
    tasks.filter(t=>t.completed).length;


    let pending =
    total-completed;



    document.getElementById("totalTask")
    .innerHTML=total;


    document.getElementById("completeTask")
    .innerHTML=completed;


    document.getElementById("pendingTask")
    .innerHTML=pending;

}



setInterval(updateStats,1000);

updateStats();
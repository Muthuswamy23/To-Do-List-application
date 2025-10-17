let tasks=JSON.parse(localStorage.getItem('tasks')) || [];


function saveTask(){
    localStorage.setItem('tasks',JSON.stringify(tasks));
}


let showImportantOnly = false;


function displayTask(){
        const list=document.getElementById('tasklist');
        const mainTitle = document.querySelector('.Logo');
        const important=document.getElementById('important-count');
        const Total=document.getElementById('total-count');
        const Totalcompleted=document.getElementById('completed-count');
        const emptyIcon=document.getElementById('emptyIcon');
        list.innerHTML='';


        let importantTask=tasks.filter(task=>task.important).length;
        important.textContent=importantTask > 0 ?`${importantTask}`:'';
        
        let totalTask=tasks.length
        Total.textContent=totalTask > 0 ?`${totalTask}`:'';

        let completedTask=tasks.filter(task=>task.completed).length;
        Totalcompleted.textContent=completedTask > 0 ?`${completedTask}`:'';

        
        const tasksToDisplay = showImportantOnly ? importantTask : tasks;
        mainTitle.textContent = showImportantOnly ? 'Important Tasks' : 'Tasks';


        if(tasksToDisplay.length !== 0){
            emptyIcon.classList.add('hidden')
        } else{
            emptyIcon.classList.remove('hidden')
        }


        tasksToDisplay.forEach(task => {
            const li=document.createElement('li');
            li.className="listItem";
            if(task.completed){
                li.classList.add('completed');
            }

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.completed;
            checkbox.className="check";
            checkbox.addEventListener('change', () => toggleComplete(task.id));

   
            const label = document.createElement('span');
            label.textContent = task.name;
            label.className="span";
            label.contentEditable = true;


            const star = document.createElement('i');
            star.className = task.important ? 'bx bxs-star star-icon' : 'bx bx-star star-icon';
            star.addEventListener('click', (event) => {
                event.stopPropagation();
                toggleImportant(task.id);
            });



            const deleteBtn=document.createElement('i');
            deleteBtn.textContent="";
            deleteBtn.className='bx bx-trash';

            deleteBtn.addEventListener('click',(event)=>{
                event.stopPropagation();
                deleteTask(task.id);
            });
            li.appendChild(checkbox);
            li.appendChild(star);
            li.appendChild(label);
            li.appendChild(deleteBtn);



            list.appendChild(li);

        });
}




function addTask(){
    let input=document.getElementById('InputBox');
    let taskName=input.value.trim();
    if(taskName === '') return;
    const newTask={
        id:Date.now(),
        name:taskName, 
        completed:false,
        important:false
    }

    tasks.push(newTask);
    saveTask();
    displayTask();

    input.value='';
}
let input=document.getElementById('InputBox');
input.addEventListener('keypress', function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // prevent default form submission
        addTask(); // call the addTask function
    }
});



function toggleComplete(taskId){
    tasks=tasks.map(task=>{
        if(task.id === taskId){
            task.completed=!task.completed
        }
        return task;
    });
    saveTask();
    displayTask();
}

function toggleImportant(taskId) {
    tasks = tasks.map(task => {
        if(task.id === taskId){
            task.important = !task.important;
        }
        return task;
    });
    saveTask();
    displayTask();
}

function deleteTask(taskId){
    tasks=tasks.filter(task=>task.id !== taskId);
    saveTask();
    displayTask();
}

document.getElementById('important-link').addEventListener('click', (event) => {
    event.preventDefault();
    showImportantOnly = !showImportantOnly;
    displayTask();
});
function toggleDarkMode() {
    const body = document.body;
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    body.classList.toggle('dark-mode');

    if(body.classList.contains('dark-mode')) {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'inline';
        localStorage.setItem('darkMode', 'enabled');
    } else {
        moonIcon.style.display = 'inline';
        sunIcon.style.display = 'none';
        localStorage.setItem('darkMode', 'disabled');
    }
}

// Load saved mode on page load
window.onload = () => {
    if(localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        document.getElementById('moon-icon').style.display = 'none';
        document.getElementById('sun-icon').style.display = 'inline';
    }
};
displayTask();

// UI 
let getInput = document.querySelector('.inputtext');
const getBtn = document.querySelector('.addbtn');
const list = document.querySelector('.group-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let editIndex = null;

getBtn.addEventListener('click',()=>{
    addTask();
});

getInput.addEventListener('keydown',(event)=>{
    if(event.key === 'Enter'){
        addTask();
    }
});

taskToDom();

function addTask(){
    let getValue = getInput.value.trim();
    if(getValue === ''){
        alert('Write something in the box!!!');
        return;
    }

    if(editIndex !== null){
        todos[editIndex].task = getValue;
        editIndex = null;
    }else{
        todos.push({
        task: getValue,
        completed: false
        });
    }
    
    getInput.value = '';
    getInput.focus();
    saveToLocalstorage();
    taskToDom();
}

function saveToLocalstorage(){
    localStorage.setItem('todos',JSON.stringify(todos));
}

function taskToDom(){
    list.innerHTML = ''; // clear old html first. If not, it will repeat again

    todos.forEach((todo,idx)=>{
        let html = `
        <li data-index=${idx} class="${todo.completed ? 'completed': ''}">
            <span class="task-text">${todo.task}</span>
            <div>
                <i class="fa-solid fa-trash"></i>
                <i class="fa-solid fa-pen-to-square"></i>
            </div>
        </li>
        `;
        list.innerHTML += html;
    });
}

list.addEventListener('click',(e)=>{
    e.preventDefault();
    const li = e.target.closest('li');
    if(!li) return;
    
    const index = li.dataset.index;

    todos[index].completed = !todos[index].completed;
    saveToLocalstorage();
    taskToDom();

    if(e.target.classList.contains('fa-trash')){
        deletTask(index);
    }else if(e.target.classList.contains('fa-pen-to-square')){
        editTask(index);
    }
});

function deletTask(idx){
    todos.splice(idx,1);
    saveToLocalstorage();
    taskToDom();
}

function editTask(idx){
    const getTask = todos[idx].task;
    editIndex = idx;
    getInput.value = getTask;
    getInput.focus();
}
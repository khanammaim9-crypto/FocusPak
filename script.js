const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const darkModeBtn = document.getElementById('darkModeBtn');

addTaskBtn.onclick = function(){
    if(taskInput.value === '') return;
    let li = document.createElement('li');
    li.innerHTML = taskInput.value + ' <button style="float:right" onclick="this.parentElement.remove()">X</button>';
    taskList.appendChild(li);
    taskInput.value = '';
}

darkModeBtn.onclick = function(){
    document.body.classList.toggle('dark');
}
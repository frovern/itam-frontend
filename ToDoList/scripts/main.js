const todoInput = document.querySelector('.todo_input');
const Btn = document.querySelector('.btn');
const todoList = document.querySelector('.todo_list');

Btn.addEventListener('click', function() {
    addTask()
})

function addTask() {
    if (todoInput.value === '') {
        alert("Нужно написать задачу!");
    } else {
        let li = document.createElement('li');
        li.innerHTML = todoInput.value;
        todoList.appendChild(li);

        let del = document.createElement('span')
        del.innerHTML = '✕';
        li.appendChild(del); 
    } 
    todoInput.value = '';
}

todoList.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
    }
    else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
    }
})
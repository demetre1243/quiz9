const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoDeadline = document.getElementById('todo-deadline');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

const saveToLocalStorage = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
}

const renderTodos = () => {
    todoList.innerHTML = '';

    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <p class="todo-text">${todo.text}</p>
            <p class="todo-deadline">${todo.deadline}</p>
            <div class="actions">
                <button class="btn-check" onclick="toggleComplate(${todo.id})">done</button>
                <button class="btn-delete" onclick="deleteTodo(${todo.id})">delete</button>
            </div>
        `;

        todoList.appendChild(li);
    });
}

window.toggleComplate = function (id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveToLocalStorage();
    renderTodos();
}

window.deleteTodo = function (id) {
    todos = todos.filter(todo => todo.id !== id);
    saveToLocalStorage();
    renderTodos();
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    const deadlineValue = todoDeadline.value;

    if (inputValue === '' || deadlineValue === '') return;

    const newTodo = {
        id: Date.now(),
        text: inputValue,
        deadline: deadlineValue,
        completed: false
    };

    todos.push(newTodo);
    saveToLocalStorage();
    renderTodos();

    todoInput.value = '';
    todoDeadline.value = '';
});

renderTodos();
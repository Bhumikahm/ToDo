const API_BASE = '/todos';

document.addEventListener('DOMContentLoaded', () => {
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');

  // Load todos on page load
  loadTodos();

  // Add todo
  todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = todoInput.value.trim();
    if (title) {
      await addTodo(title);
      todoInput.value = '';
      loadTodos();
    }
  });

  // Load todos from API
  async function loadTodos() {
    try {
      const response = await fetch(API_BASE);
      const todos = await response.json();
      renderTodos(todos);
    } catch (error) {
      console.error('Error loading todos:', error);
    }
  }

  // Add todo via API
  async function addTodo(title) {
    try {
      await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      });
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  }

  // Toggle todo completion
  async function toggleTodo(id, completed) {
    try {
      await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed })
      });
      loadTodos();
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  }

  // Delete todo
  async function deleteTodo(id) {
    try {
      await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE'
      });
      loadTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  }

  // Render todos in the DOM
  function renderTodos(todos) {
    todoList.innerHTML = '';
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo-item';
      if (todo.completed) li.classList.add('completed');

      li.innerHTML = `
        <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
        <span class="todo-text">${todo.title}</span>
        <button class="delete-btn">Delete</button>
      `;

      const checkbox = li.querySelector('.todo-checkbox');
      const deleteBtn = li.querySelector('.delete-btn');

      checkbox.addEventListener('change', () => toggleTodo(todo.id, checkbox.checked));
      deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

      todoList.appendChild(li);
    });
  }
});

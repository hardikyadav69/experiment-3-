Code: 
// Select elements by ID 
const taskInput = document.getElementById("taskInput"); 
const addBtn = document.getElementById("addBtn"); 
const taskList = document.getElementById("taskList");

// Add counter and filter elements
const counter = document.createElement('div');
counter.id = 'counter';
counter.className = 'counter';
taskList.parentNode.insertBefore(counter, taskList.nextSibling);

const filterSection = document.createElement('div');
filterSection.className = 'filter-section';
const filters = ['All', 'Active', 'Completed'];
filters.forEach(filter => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn';
  btn.textContent = filter;
  btn.dataset.filter = filter.toLowerCase();
  filterSection.appendChild(btn);
});
taskList.parentNode.appendChild(filterSection);

const clearBtn = document.createElement('button');
clearBtn.id = 'clearCompleted';
clearBtn.textContent = 'Clear Completed';
clearBtn.className = 'clear-btn';
taskList.parentNode.appendChild(clearBtn);

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Task class for better structure
class Task {
  constructor(text, completed = false) {
    this.text = text;
    this.completed = completed;
  }
}

// Load tasks on page load
function loadTasks(filter = 'all') {
  taskList.innerHTML = '';
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });
  
  filteredTasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.dataset.index = index;
    li.innerHTML = `
      <span>${task.text}</span>
      <button class="delete-btn">Delete</button>
    `;
    
    li.querySelector('span').addEventListener('click', () => toggleTask(index));
    li.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTask(index);
    });
    
    taskList.appendChild(li);
  });
  updateCounter();
}

// Toggle task completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  loadTasks(currentFilter);
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  loadTasks(currentFilter);
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update counter
function updateCounter() {
  const activeCount = tasks.filter(t => !t.completed).length;
  counter.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`;
}

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText !== '') {
    tasks.push(new Task(taskText));
    saveTasks();
    loadTasks(currentFilter);
    taskInput.value = '';
  }
}

// Filter tasks (set first filter active)
document.querySelectorAll('.filter-btn')[0].classList.add('active');

// Clear completed
document.getElementById('clearCompleted').addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  loadTasks(currentFilter);
});

// Event listeners
addBtn.addEventListener('click', addTask);

// Enter key support
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// Clear completed
clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  loadTasks(currentFilter);
});

// Filter tasks
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    loadTasks(currentFilter);
  });
});
document.querySelectorAll('.filter-btn')[0].classList.add('active');

// Initial load
loadTasks(); 
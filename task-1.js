// Task Manager
class Task {
  constructor(description, dueDate) {
    this.description = description;
    this.dueDate = dueDate;
    this.isCompleted = false;
  }
}

let tasks = [];

const taskInput = document.getElementById('task-input');
const taskDueDate = document.getElementById('task-due-date');
const taskList = document.getElementById('task-list');
const addTaskBtn = document.getElementById('add-task-btn');

function saveTasks() {
  localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem('myTasks');
  if (stored) {
    const parsed = JSON.parse(stored);
    tasks = parsed.map(t => new Task(t.description, t.dueDate));
    tasks.forEach((t, i) => t.isCompleted = parsed[i].isCompleted);
    renderTasks();
  }
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = `${task.description} (Due: ${task.dueDate})`;
    if (task.isCompleted) li.classList.add('completed');
    li.addEventListener('click', () => {
      tasks[index].isCompleted = !tasks[index].isCompleted;
      saveTasks();
      renderTasks();
    });
    taskList.appendChild(li);
  });
}

addTaskBtn.addEventListener('click', () => {
  const description = taskInput.value.trim();
  const dueDate = taskDueDate.value;
  if (description && dueDate) {
    tasks.push(new Task(description, dueDate));
    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskDueDate.value = '';
  }
});

window.addEventListener('load', loadTasks);

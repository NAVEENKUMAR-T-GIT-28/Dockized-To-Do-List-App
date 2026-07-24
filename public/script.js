// ============================================
// Containerized ToDo - Frontend Logic
// ============================================

const API = '/api/tasks';

// DOM elements
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const saveBtn = document.getElementById('saveBtn');
const addTaskRow = document.getElementById('addTaskRow');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
const darkToggle = document.getElementById('darkToggle');
const currentDate = document.getElementById('currentDate');

// Stats elements
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const pendingCount = document.getElementById('pendingCount');
const percentValue = document.getElementById('percentValue');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// State
let tasks = [];
let currentFilter = 'all';

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  setDate();
  loadDarkMode();
  fetchTasks();
  setupListeners();
});

// ---- Display current date ----
function setDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  currentDate.textContent = '📅 ' + now.toLocaleDateString('en-US', options);
}

// ---- Dark mode ----
function loadDarkMode() {
  const dark = localStorage.getItem('darkMode') === 'true';
  document.body.classList.toggle('dark', dark);
  darkToggle.checked = dark;
}

darkToggle?.addEventListener('change', () => {
  document.body.classList.toggle('dark', darkToggle.checked);
  localStorage.setItem('darkMode', darkToggle.checked);
});

// ---- Fetch tasks from API ----
async function fetchTasks() {
  try {
    const res = await fetch(API);
    tasks = await res.json();
    renderTasks();
  } catch (err) {
    console.error('Failed to fetch tasks:', err);
  }
}

// ---- Render tasks ----
function renderTasks() {
  const search = searchInput.value.toLowerCase();

  // Apply filter and search
  const filtered = tasks.filter(t => {
    const matchFilter =
      currentFilter === 'all' ||
      (currentFilter === 'completed' && t.completed) ||
      (currentFilter === 'pending' && !t.completed);
    const matchSearch = t.title.toLowerCase().includes(search);
    return matchFilter && matchSearch;
  });

  // Clear list
  taskList.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    filtered.forEach(task => {
      taskList.appendChild(createTaskElement(task));
    });
  }

  updateStats();
}

// ---- Create task DOM element ----
function createTaskElement(task) {
  const item = document.createElement('div');
  item.className = 'task-item';

  const date = new Date(task.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });

  item.innerHTML = `
    <div class="task-checkbox ${task.completed ? 'checked' : ''}" data-id="${task.id}">
      ${task.completed ? '✓' : ''}
    </div>
    <div class="task-info">
      <div class="task-title ${task.completed ? 'done' : ''}">${escapeHtml(task.title)}</div>
      <div class="task-date">📅 ${date}</div>
    </div>
    <span class="task-status ${task.completed ? 'status-completed' : 'status-pending'}">
      <span class="status-dot ${task.completed ? 'green' : 'orange'}"></span>
      ${task.completed ? 'Completed' : 'Pending'}
    </span>
    <button class="delete-btn" data-id="${task.id}" title="Delete task">🗑️</button>
  `;

  // Toggle complete
  item.querySelector('.task-checkbox').addEventListener('click', () => toggleTask(task.id));

  // Delete
  item.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

  return item;
}

// ---- Add task ----
async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const newTask = await res.json();
    tasks.push(newTask);
    taskInput.value = '';
    addTaskRow.classList.add('hidden');
    renderTasks();
  } catch (err) {
    console.error('Failed to add task:', err);
  }
}

// ---- Toggle task ----
async function toggleTask(id) {
  try {
    const res = await fetch(`${API}/${id}`, { method: 'PUT' });
    const updated = await res.json();
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) tasks[index] = updated;
    renderTasks();
  } catch (err) {
    console.error('Failed to toggle task:', err);
  }
}

// ---- Delete task ----
async function deleteTask(id) {
  try {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
  } catch (err) {
    console.error('Failed to delete task:', err);
  }
}

// ---- Update statistics ----
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
  percentValue.textContent = percent + '%';
  progressFill.style.width = percent + '%';
  progressText.textContent = `${completed} of ${total} tasks completed`;
}

// ---- Setup event listeners ----
function setupListeners() {
  // Show/hide add task input
  addBtn.addEventListener('click', () => {
    addTaskRow.classList.toggle('hidden');
    if (!addTaskRow.classList.contains('hidden')) {
      taskInput.focus();
    }
  });

  // Save button
  saveBtn.addEventListener('click', addTask);

  // Enter key to add task
  taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
  });

  // Search
  searchInput.addEventListener('input', renderTasks);

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTasks();
    });
  });
}

// ---- Escape HTML to prevent XSS ----
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

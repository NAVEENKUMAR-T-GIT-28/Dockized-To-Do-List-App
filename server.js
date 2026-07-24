// ============================================
// Containerized To-Do Application - Server
// Single file Express server
// ============================================

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'todos.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper: Read todos from JSON file
function readTodos() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper: Write todos to JSON file
function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// GET /api/tasks - Return all tasks
app.get('/api/tasks', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const todos = readTodos();
  const newTask = {
    id: Date.now(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  todos.push(newTask);
  writeTodos(todos);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Toggle completed status
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todos = readTodos();
  const task = todos.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = !task.completed;
  writeTodos(todos);
  res.json(task);
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  let todos = readTodos();
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  todos.splice(index, 1);
  writeTodos(todos);
  res.json({ message: 'Task deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Todo app running at http://localhost:${PORT}`);
});

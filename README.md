# Containerized ToDo Application

A simple, modern to-do application built with Node.js, Express, and Docker. Designed to demonstrate full-stack web development and containerization skills.

## Features

- ✅ Add, complete, and delete tasks
- 🔍 Search and filter tasks (All / Pending / Completed)
- 📊 Real-time statistics (total, completed, pending, completion %)
- 🌙 Dark mode toggle
- 📱 Fully responsive design
- 🎨 Modern glassmorphism UI
- 🐳 Dockerized single-container deployment

## Folder Structure

```
todo-docker-app/
├── public/
│   ├── index.html       # Frontend HTML
│   ├── style.css        # Styles
│   └── script.js        # Frontend logic
├── server.js            # Express server (single file)
├── todos.json           # JSON file storage
├── package.json         # Dependencies
├── Dockerfile           # Docker image
├── docker-compose.yml   # Docker Compose config
└── README.md
```

## Installation & Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

## Docker Build & Run

```bash
# Build the image
docker build -t todo-app .

# Run the container
docker run -p 3000:3000 todo-app
```

## Docker Compose

```bash
docker compose up
```

Open `http://localhost:3000`.

## API Documentation

| Method | Endpoint         | Description           |
|--------|------------------|-----------------------|
| GET    | /api/tasks       | Get all tasks         |
| POST   | /api/tasks       | Create a new task     |
| PUT    | /api/tasks/:id   | Toggle task completed |
| DELETE | /api/tasks/:id   | Delete a task         |

### Example: Create a task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Docker"}'
```

## Screenshots

> Add screenshots here after running the application.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Storage**: JSON file (todos.json)
- **Container**: Docker, Docker Compose

## Future Improvements

- Add due dates and priority levels
- User authentication
- Database integration (MongoDB/PostgreSQL)
- Drag-and-drop task reordering
- Task categories and tags

# MERN CRUD Starter

Production-ready full-stack starter: **MongoDB + Express + React + Node.js**

## Stack
- **Backend**: Node.js, Express 5, Mongoose, Zod
- **Frontend**: React 19 + Vite
- **Database**: MongoDB Atlas (or local MongoDB)
- **HTTP client**: Axios

## Quick Start

### 1. Configure the backend
```bash
cd server
cp .env.example .env
# Edit .env and set your MONGODB_URI
npm install
npm run dev
```

### 2. Start the frontend
```bash
cd client
npm install
npm run dev
```

### URLs
| Service   | URL                              |
|-----------|----------------------------------|
| Frontend  | http://localhost:5173            |
| Backend   | http://localhost:5000            |
| Health    | http://localhost:5000/api/health |

## API Routes

```
GET    /api/v1/tasks
GET    /api/v1/tasks/:id
POST   /api/v1/tasks
PUT    /api/v1/tasks/:id
DELETE /api/v1/tasks/:id
GET    /api/health
```

## Project Structure

```
mern-crud/
  server/
    src/
      config/       → env.js, db.js
      controllers/  → task.controller.js
      middlewares/  → error, not-found, validate
      models/       → task.model.js
      routes/       → health.routes.js, task.routes.js
      schemas/      → task.schema.js (Zod)
      utils/        → app-error.js
      app.js
      server.js
    .env            ← add your MongoDB URI here
    .env.example

  client/
    src/
      api/          → tasks.js (Axios)
      components/   → TaskForm.jsx, TaskList.jsx
      App.jsx
      main.jsx
      index.css
    .env
    index.html
```

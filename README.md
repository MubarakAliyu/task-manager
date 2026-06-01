# Task Manager API

A simple Task Manager REST API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**. This project demonstrates the fundamentals of backend development, RESTful API design, CRUD operations, database integration, and API testing.

## Features

* Create a new task
* Retrieve all tasks
* Update task completion status
* Delete a task
* MongoDB database integration
* RESTful API architecture
* Error handling and validation
* Environment variable configuration

---

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* dotenv

### Tools

* MongoDB Compass
* Thunder Client / Postman
* Git & GitHub
* VS Code

---

## Project Structure

```text
server/
│
├── config/
│   └── DB.js
│
├── controllers/
│   └── taskController.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── .env
├── index.js
├── package.json
│
└── node_modules/
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd task-manager
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskDB
```

---

## Run Development Server

```bash
npm run dev
```

Server should start on:

```text
http://localhost:5000
```

---

## Database Schema

### Task

```json
{
  "_id": "ObjectId",
  "title": "Learn React",
  "completed": false,
  "createdAt": "2026-06-01T10:00:00Z",
  "updatedAt": "2026-06-01T10:00:00Z"
}
```

### Fields

| Field     | Type    | Description       |
| --------- | ------- | ----------------- |
| title     | String  | Task title        |
| completed | Boolean | Completion status |
| createdAt | Date    | Auto-generated    |
| updatedAt | Date    | Auto-generated    |

---

## API Endpoints

### Get All Tasks

```http
GET /tasks
```

Response:

```json
[
  {
    "_id": "685123abc",
    "title": "Learn React",
    "completed": false
  }
]
```

---

### Create Task

```http
POST /tasks
```

Request Body:

```json
{
  "title": "Learn Express",
  "completed": false
}
```

Response:

```json
{
  "_id": "685123abc",
  "title": "Learn Express",
  "completed": false
}
```

---

### Update Task Status

```http
PATCH /tasks/:id
```

Example:

```http
PATCH /tasks/685123abc
```

Response:

```json
{
  "_id": "685123abc",
  "title": "Learn Express",
  "completed": true
}
```

---

### Delete Task

```http
DELETE /tasks/:id
```

Example:

```http
DELETE /tasks/685123abc
```

Response:

```json
{
  "message": "Task deleted successfully"
}
```

---

## Status Codes

| Status Code | Description           |
| ----------- | --------------------- |
| 200         | Success               |
| 201         | Resource Created      |
| 400         | Bad Request           |
| 404         | Resource Not Found    |
| 500         | Internal Server Error |

---

## REST API Principles Used

* Resource-based URLs
* HTTP methods as actions
* Stateless communication
* JSON request and response format
* Separation of concerns

Example:

```http
GET    /tasks
POST   /tasks
PATCH  /tasks/:id
DELETE /tasks/:id
```

---

## Learning Objectives

This project demonstrates:

* REST API development
* CRUD operations
* MongoDB integration
* Express routing
* Controller architecture
* Mongoose models and schemas
* Error handling
* API testing
* Backend project structure

---

## Future Improvements

* React Frontend
* User Authentication
* JWT Authorization
* Google Login
* Task Categories
* Search and Filtering
* Pagination
* Role-Based Access Control
* Real-Time Updates
* Deployment

---

## Author

Developed as part of a Full Stack MERN learning project focused on backend development fundamentals, REST APIs, and MongoDB integration.

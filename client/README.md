# Student Management System

React frontend for the Student Management System. It uses Vite for local development and sends `/api` requests through a proxy to the Express backend at `http://localhost:5000`.

## Run the application

Start MongoDB, then open a terminal in the project root and start the backend:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `server/.env` to your MongoDB connection string, then run:

```powershell
npm run dev
```

Open a second terminal in the project root and start the frontend:

```powershell
cd client
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Student API

The dashboard uses the existing backend routes:

- `GET /api/students` and `GET /api/students?q=...` to list and search students
- `POST /api/students` to add a student
- `PUT /api/students/:id` to edit a student
- `DELETE /api/students/:id` to delete a student
- `GET /api/students/count` to show the total student count

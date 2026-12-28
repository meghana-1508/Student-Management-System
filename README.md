# Student Management System

A full-stack student directory for adding, viewing, editing, deleting, and searching student records. The React dashboard talks to an Express API, which stores records in MongoDB.

## Features 

- **Add students** with a name, email, phone number, and course.
- **View students** in a searchable directory table.
- **Edit student details** from the directory.
- **Delete students** after confirming the action.
- **Search students** by name, email, or course.
- **View the total student count** on the dashboard.

## Technologies

- **Frontend:** React and Vite
- **Backend:** Node.js and Express.js
- **Database:** MongoDB with Mongoose

## Project structure

```text
Student-Management-System/
├── client/                         # React and Vite frontend
│   ├── src/
│   │   ├── App.jsx                 # Dashboard and student interactions
│   │   ├── App.css                 # Dashboard styles
│   │   ├── index.css               # Global styles
│   │   └── main.jsx                # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js               # Proxies /api requests to the backend
├── server/                         # Express and MongoDB backend
│   ├── src/
│   │   ├── config/db.js             # MongoDB connection
│   │   ├── controllers/             # Student API operations
│   │   ├── middleware/              # API error handling
│   │   ├── models/Student.js        # Student database model
│   │   ├── routes/                  # Student API routes
│   │   ├── app.js                   # Express app configuration
│   │   └── server.js                # Backend entry point
│   ├── .env.example                 # Example local configuration
│   └── package.json
└── README.md
```

## Installation and setup

Before starting, install Node.js and make sure MongoDB is available locally or through a MongoDB hosting provider.

### 1. Configure and install the backend

Open PowerShell in the project folder:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Open `server/.env` and set its MongoDB connection setting for your own database. Keep this local configuration private and do not commit it.

### 2. Install the frontend

Open a second PowerShell terminal in the project folder:

```powershell
cd client
npm install
```

## Run the application

Keep both processes running in separate terminals.

### Backend

From the `server` folder:

```powershell
npm run dev
```

The API listens on `http://localhost:5000`. The backend connects to MongoDB before it starts listening.

### Frontend

From the `client` folder:

```powershell
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Vite forwards the frontend's `/api` requests to `http://localhost:5000`.

## API endpoints

All student routes use the `/api/students` base path.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check whether the backend is responding |
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students?q=search-term` | Search by student name, email, or course |
| `GET` | `/api/students/count` | Get the total number of students |
| `POST` | `/api/students` | Add a student |
| `PUT` | `/api/students/:id` | Update a student by their MongoDB ID |
| `DELETE` | `/api/students/:id` | Delete a student by their MongoDB ID |

Student create and update requests use JSON with `fullName`, `email`, `phone`, and `course` fields. The name, email, and course are required.

## Testing

Run these checks from the `client` folder:

```powershell
npm run lint
npm run build
```

The lint command checks the frontend code. The build command verifies that Vite can produce the production frontend.

There is no automated backend test script configured yet. To manually check the running application:

1. Visit `http://localhost:5000/api/health` and confirm it returns a healthy status.
2. Visit `http://localhost:5000/api/students/count` to check the API and database connection.
3. Use the dashboard to add a student, find them with search, edit their details, and delete them.
   
## Code0 AI Development Experience

I used the Code0 VS Code extension during the development of my Student Management System.

Development Activities

1. Frontend Development: Used Code0 to assist in developing React components and designing the user interface.

2. Backend Development: Used Code0 to assist in creating Node.js and Express.js APIs for student management operations.

3. Database Integration: Used Code0 to assist with MongoDB connection and student data management.

4. Debugging: Used Code0 to identify and resolve errors during frontend and backend development.

5. Testing: Used Code0 to assist with checking application functionality and API operations.

Independent Verification

I independently tested the application by adding, viewing, updating, searching and deleting student records. I also verified database connectivity and data persistence after refreshing the application.

Outcome

Successfully developed a functional Student Management System using MongoDB, Express.js, React.js and Node.js.
## Screenshots
###1.Student list
###2.Edit new Student 
###3.Delete Student Details

<img width="1920" height="1080" alt="Screenshot 2026-12-28 170429" src="https://github.com/user-attachments/assets/f8e1cad3-7178-41c0-9b9a-74837265704f" />
<img width="1920" height="1080" alt="Screenshot 2026-12-28 170516" src="https://github.com/user-attachments/assets/3a3b3198-2f55-4a2b-a21f-1fa3029ee2d7" />
<img width="1920" height="1080" alt="Screenshot 2026-12-28 170625" src="https://github.com/user-attachments/assets/6fb114f1-838b-41cf-8ffe-d9903510c580" />
<img width="1920" height="1080" alt="Screenshot 2026-12-28 170640" src="https://github.com/user-attachments/assets/6aec8389-0a8f-4966-af11-5058c8f56810" />
<img width="1920" height="1080" alt="Screenshot 2026-12-28 170703" src="https://github.com/user-attachments/assets/a2deeea0-80c6-40a2-b1b0-65851b0223a3" />



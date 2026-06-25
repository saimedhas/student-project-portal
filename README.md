# Student Mini Project Management Portal

A highly attractive, modern, and fully responsive Full-Stack Student Mini Project Management Portal. This application is designed to help students track and organize their mini-project tasks seamlessly.

---

## 🌟 Key Features

1. **Dashboard Metrics Grid**: Real-time counter metrics displaying Total Projects, Pending Tasks, In Progress Tasks, and Completed Tasks.
2. **Hybrid Storage & Auto-Fallback**:
   - The backend attempts to connect to MongoDB using the configured `MONGO_URI`.
   - If the connection fails or drops, the backend gracefully switches to an in-memory repository fallback using local JavaScript arrays without crashing.
   - The frontend displays a live connection status badge indicating whether it is operating in **Database (MongoDB)** or **In-Memory Fallback** mode.
3. **Advanced Control Center**:
   - Live debounced search (matches Title and Description case-insensitively).
   - Status filtering (All, Pending, In Progress, Completed).
   - Dynamic date sorting toggle (Newest First vs. Oldest First).
   - Interactive Dark Mode with persistent theme settings saved to `localStorage` (prevents theme flickering).
4. **Intuitive UX**:
   - High-fidelity visual cards with status badges and micro-interactions.
   - Custom animated CSS loading spinners.
   - Elegant stylized Empty State panels.
   - React Hot Toast popup alerts for success and error CRUD feedback.
   - Custom overlay Confirmation Modal for task deletions.
   - Client-side form input validation.

---

## 🛠️ Technology Stack

- **Backend**: Node.js, Express, Cors, Mongoose, Dotenv, Nodemon
- **Frontend**: React (Vite), Tailwind CSS, Axios, Lucide React, React Hot Toast

---

## 📂 Project Structure

```text
student-project-portal/
├── backend/
│   ├── config/db.js           # Mongoose DB connection & dynamic fallback trigger
│   ├── controllers/           # API business logic handlers
│   ├── models/Task.js         # Mongoose Task Schema
│   ├── routes/taskRoutes.js   # Express API routing definition
│   ├── services/              # Unified database / in-memory data store abstraction
│   ├── middleware/            # Centralized 404 & 500 error handlers
│   ├── server.js              # Node.js Express entry point
│   └── .env                   # Environment variables config
├── frontend/
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── components/        # MetricsGrid, ControlCenter, TaskCard, TaskModal, Modals, Spinner
│   │   ├── App.jsx            # Main app shell & API integration logic
│   │   ├── main.jsx           # React app entry loader
│   │   └── index.css          # Tailwind CSS stylesheet & animations
│   ├── tailwind.config.js     # Tailwind setup (class-based dark mode)
│   ├── postcss.config.js      # PostCSS integrations
│   ├── index.html             # Entry HTML with SEO keywords & descriptions
│   └── package.json           # Frontend packages list
└── README.md                  # Project documentation guide
```

---

## 🚀 Step-by-Step Installation & Local Launch

Follow these steps to spin up the application on your local machine:

### Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed (v16+ recommended).

### 1. Run the Backend Server
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. (Optional) Edit the environment configuration file `.env` to customize your port or Mongo URI:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/student_projects
   ```
4. Start the server in development mode (using nodemon):
   ```bash
   npm run dev
   ```
   *Note: If MongoDB is not running on your local machine, the server will log a connection failure and automatically switch to **In-Memory Fallback Mode**.*

---

### 2. Run the Frontend Client
1. Open a *new* terminal window/tab and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL in your web browser (usually [http://localhost:5173](http://localhost:5173)).

---

## 📡 REST API Blueprints

All routes are prefixed with `/api/tasks`.

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/tasks` | Returns all tasks. | `search` (text), `status` (Pending/In Progress/Completed), `sort` (newest/oldest) |
| **GET** | `/api/tasks/:id` | Returns a single task detail. | None |
| **POST** | `/api/tasks` | Creates a new task (Validates title/description are not empty). | None |
| **PUT** | `/api/tasks/:id` | Updates task fields. | None |
| **DELETE** | `/api/tasks/:id` | Deletes a task. | None |

---

## 💻 Developer Notes

### Active Workspace Recommendation
We highly recommend opening the root folder `C:/Users/pilli/.gemini/antigravity/scratch/student-project-portal` as your active workspace in your IDE to navigate and execute files efficiently.

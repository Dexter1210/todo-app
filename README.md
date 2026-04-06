# Taskline — Todo App UI

A React frontend for the FastAPI todo backend. Covers authentication, task CRUD, and profile management.

---

## Tech Stack

- **React 18** with React Router v6
- **Axios** for API calls with JWT interceptor
- **CSS Modules** (plain CSS with CSS variables — no extra deps)

---

## Project Structure

```
src/
├── api/
│   └── client.js          # All axios calls (auth, users, tasks)
├── context/
│   └── AuthContext.js     # Global auth state + token persistence
├── hooks/
│   └── useTasks.js        # Task CRUD with local state sync
├── components/
│   ├── PrivateRoute.js    # Route guard (redirects to /login)
│   ├── TaskItem.js        # Single task row
│   └── TaskModal.js       # Create / edit task modal
├── pages/
│   ├── AuthPage.js        # Login + Register (tabbed)
│   ├── Dashboard.js       # Main task list with sidebar filters
│   └── ProfilePage.js     # Update / delete account
├── styles/
│   ├── global.css         # CSS variables, resets, shared field styles
│   ├── auth.css
│   ├── dashboard.css
│   ├── taskitem.css
│   ├── modal.css
│   └── profile.css
└── App.js                 # Router setup
```

---

## API Routes Used

### Auth
| Method | Endpoint     | Description          |
|--------|-------------|----------------------|
| POST   | `/users/`   | Register new user    |
| POST   | `/token`    | Login → get JWT      |

### Users
| Method | Endpoint          | Description          |
|--------|------------------|----------------------|
| GET    | `/users/{id}`    | Fetch profile        |
| PUT    | `/users/{id}`    | Update profile       |
| DELETE | `/users/{id}`    | Delete account       |

### Tasks *(all require Bearer token)*
| Method | Endpoint          | Description          |
|--------|------------------|----------------------|
| GET    | `/tasks/`        | List user's tasks    |
| POST   | `/tasks/`        | Create task          |
| GET    | `/tasks/{id}`    | Get single task      |
| PUT    | `/tasks/{id}`    | Update task          |
| DELETE | `/tasks/{id}`    | Delete task          |

---

## Setup

### 1. Prerequisites

- Node.js 16+
- Your FastAPI backend running (see backend repo)

### 2. Clone & install

```bash
git clone <this-repo>
cd todo-app
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env and set REACT_APP_API_URL to your FastAPI URL
```

### 4. Enable CORS on your FastAPI backend

Make sure your FastAPI `main.py` includes:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # or ["*"] for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 5. Run

```bash
npm start
# Opens at http://localhost:3000
```
![alt text](image.png)
![alt text](image-1.png)
---

## Expected Backend Schema

The app assumes these fields on your FastAPI schemas:

**Task**
```json
{
  "id": 1,
  "title": "Buy milk",
  "description": "Optional notes",
  "completed": false,
  "owner_id": 3
}
```

**User**
```json
{
  "id": 3,
  "name": "Alice",
  "email": "alice@example.com"
}
```

---

## Build for Production

```bash
npm run build
# Output in /build — serve with any static host (Vercel, Nginx, etc.)
```

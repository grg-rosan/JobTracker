# JobTracker 

JobTracker is a modern, responsive single-page application built to help developers and job seekers track their application pipelines. The system supports drag-and-drop visual columns, a spreadsheet-style list view, live search/filtering, and detailed read-edit workflows.

---
## -Screenshots & Demo

### Kanban Board Pipeline
![Initial board view](./assets/initial_load.png)

### Application Card
![Job application card](./assets/job_card.png)

### Add / Edit Application Form
![Application form modal](./assets/form.png)

### Delete Confirmation
![Delete application card](./assets/delete_card.png)

## -Demo

![App demo](./assets/demo.gif)

## Features

- **Visual Kanban Board**: Drag and drop applications across status columns (`Applied`, `Interviewing`, `Offer`, `Rejected`) with optimistic updates and automatic rollback on network failure.
- **Spreadsheet-style List View**: View applications in a structured table layout with pagination controls.
- **Summary Statistics**: Real-time counter cards showing the distribution of job statuses.
- **Debounced Server-side Filtering**: Instant filtering by status category pills, alongside a debounced (350ms) query search matching company names and job titles.
- **Application Detail View**: Slide-in right-side detail drawer providing a read-only field overview, live database synchronization in the background, and direct modal integration.
- **Modal CRUD Forms**: Dedicated creation and edit forms pre-populated with dates, notes, and statuses.

---

##  Technology Stack

### Frontend
- **Framework**: React 18+ (using hooks and functional components)
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

### Backend
- **Framework**: Node.js & Express.js
- **ORM**: Prisma Client
- **Database**: PostgreSQL (Postgres 15-alpine)
- **Validation**: Zod (schema verification)

### DevOps / Infrastructure
- **Containerization**: Docker & Docker Compose

---

## -Prerequisites

Before running this project, make sure you have the following installed:

| Tool | Version | Required For |
| :--- | :--- | :--- |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Latest | Option A (recommended) — runs db, backend, and frontend in containers |
| [Node.js](https://nodejs.org/) | 18.x or higher | Option B — running backend/frontend locally without Docker |
| [npm](https://www.npmjs.com/) | 9.x or higher | Installing dependencies (ships with Node.js) |
| [PostgreSQL](https://www.postgresql.org/) | 15.x | Option B only — Docker setup already includes this |
| [Git](https://git-scm.com/) | Any recent version | Cloning the repository |

You do **not** need Node.js or PostgreSQL installed locally if you're using Docker (Option A) — Docker Compose handles all of it.

---

## -Project Structure

```
jobTracker/
├── backend/                   # Express.js REST API
│   ├── prisma/                # Database schema definition
│   └── src/
│       ├── controllers/       # Route business logic
│       ├── middleware/        # Error handlers & validation middleware
│       ├── routes/            # Express route routers
│       └── validation/        # Zod validation schemas
├── frontend/                  # React & Vite application
│   ├── src/
│   │   ├── components/        # Layout and reusable UI components
│   │   ├── hooks/             # Custom React Hooks (useApplications.js)
│   │   └── main.jsx           # App mounting entry point
│   └── Dockerfile             # Production node-alpine build config
├── .env.example                # Template for required environment variables
└── docker-compose.yml          # Container configuration (db, backend, frontend)
```

---

## 🔑 Environment Variables

This project uses a single `.env` file at the **project root** (next to `docker-compose.yml`) for Docker Compose, and a separate backend `.env` if running services outside Docker.

A template is provided as **`.env.example`** — copy it before running the project:

```bash
cp .env.example .env
```

### Root `.env` (used by Docker Compose)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `POSTGRES_USER` | Database username | `postgres` |
| `POSTGRES_PASSWORD` | Database password | `password` |
| `POSTGRES_DB` | Database name | `jobtracker` |
| `POSTGRES_PORT` | Host port mapped to Postgres container | `5432` |
| `BACKEND_PORT` | Host port mapped to backend container | `5000` |
| `DATABASE_URL` | Full Prisma connection string (must match the Postgres credentials above) | `postgresql://postgres:password@db:5432/jobtracker?schema=public` |
| `FRONTEND_PORT` | Host port mapped to frontend container | `5173` |

> ⚠️ **Note:** `DATABASE_URL` duplicates the individual Postgres credentials above it. If you change `POSTGRES_PASSWORD` (or user/db name), update `DATABASE_URL` to match, or the backend container will fail to connect to the database.

### Backend-only `.env` (only needed for Option B — running without Docker)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | Connection string pointing to your local Postgres instance | `postgresql://postgres:password@localhost:5432/jobtracker?schema=public` |
| `PORT` | Port the Express server listens on | `5000` |

All variables above are **required** — the app will not start correctly without them.

---

## -Run the Application

### Option A: Using Docker (Recommended)

1. Make sure you have Docker Desktop installed and running.
2. Copy the environment file template:
   ```bash
   cp .env.example .env
   ```
3. In the root directory, run:
   ```bash
   docker compose up --build -d
   ```
4. Once running, open the application in your browser:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:5000](http://localhost:5000)

To stop the containers:
```bash
docker compose down
```

---

### Option B: Local Development Setup

If you wish to run the app outside Docker (development mode, with hot-reload on both frontend and backend):

#### 1. Database Setup
- Set up a PostgreSQL instance locally.
- Create a database called `jobtracker`.

#### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/` with your connection string:
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/jobtracker?schema=public"
   PORT=5000
   ```
4. Run migrations and generate the Prisma client:
   ```bash
   npx prisma migrate dev
   ```
5. Start the backend in development mode (auto-restarts on file changes):
   ```bash
   npm run dev
   ```

#### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (hot module reload enabled):
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🧪 Running Tests

This project does not currently include an automated test suite (unit, integration, or end-to-end tests).

Manual verification is recommended via:
- The REST API endpoints listed below (e.g. using Postman or `curl`)
- Walking through the core flows in the UI: create, edit, delete, drag-and-drop status change, search, and filter

> Adding test coverage (e.g. Jest/Vitest for unit tests, Supertest for API integration tests) is a planned improvement and not yet implemented.

---

## 🔌 API Documentation

| Method | Endpoint | Query Params | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/applications` | `?status=&search=` | Retrieves all applications matching optional filter/search queries. Ordered by `applied_date DESC`. |
| **GET** | `/applications/:id` | None | Returns full details of a single application by ID. |
| **POST** | `/applications` | None | Creates a new application. |
| **PATCH** | `/applications/:id` | None | Updates parts of an application (e.g. status, notes, title). |
| **DELETE** | `/applications/:id` | None | Deletes an application from the pipeline database. |

No live API playground (e.g. Swagger/OpenAPI UI) is currently hosted — the table above reflects the full set of available endpoints. The backend can be queried directly at `http://localhost:5000` once running.
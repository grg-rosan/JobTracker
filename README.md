# JobTracker — Pipeline Management App

JobTracker is a modern, responsive single-page application built to help developers and job seekers track their application pipelines. The system supports drag-and-drop visual columns, a spreadsheet-style list view, live search/filtering, and detailed read-edit workflows.

---

## 🖼️ Screenshots & Demo

### Kanban Board Pipeline
![Initial Board View](./assets/initial_load_1781842477541.png)

### Interactive Application Details Panel (Drawer)
![Application Detail Drawer](./assets/click_jobcard_1781842506626.png)

### Web Demo Flow
![Demo Flow](./assets/inspect_ui_1781842443814.webp)

---

## 🚀 Features

- **Visual Kanban Board**: Drag and drop applications across status columns (`Applied`, `Interviewing`, `Offer`, `Rejected`) with optimistic updates and automatic rollback on network failure.
- **Spreadsheet-style List View**: View applications in a structured table layout with pagination controls.
- **Summary Statistics**: Real-time counter cards showing the distribution of job statuses.
- **Debounced Server-side Filtering**: Instant filtering by status category pills, alongside a debounced (350ms) query search matching company names and job titles.
- **Application Detail View**: Slide-in right-side detail drawer providing a read-only field overview, live database synchronization in the background, and direct modal integration.
- **Modal CRUD Forms**: Dedicated creation and edit forms pre-populated with dates, notes, and statuses.

---

## 🛠️ Technology Stack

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

## 📁 Project Structure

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
└── docker-compose.yml         # Container configuration (db, backend, frontend)
```

---

## 🏃 Run the Application

### Option A: Using Docker (Recommended)

To launch the database, backend, and frontend containers automatically:

1. Make sure you have Docker Desktop installed and running.
2. In the root directory, run:
   ```bash
   docker compose up --build -d
   ```
3. Once running, open the application in your browser:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:5000](http://localhost:5000)

To stop the containers:
```bash
docker compose down
```

---

### Option B: Local Development Setup

If you wish to run the app outside Docker:

#### 1. Database Setup
- Set up a PostgreSQL instance.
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
3. Create a `.env` file with your connection string:
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/jobtracker?schema=public"
   PORT=5000
   ```
4. Run migrations and generate the client:
   ```bash
   npx prisma migrate dev
   ```
5. Start the backend:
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
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 API Documentation

| Method | Endpoint | Query Params | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/applications` | `?status=&search=` | Retrieves all applications matching optional filter/search queries. Ordered by `applied_date DESC`. |
| **GET** | `/applications/:id` | None | Returns full details of a single application by ID. |
| **POST** | `/applications` | None | Creates a new application. |
| **PATCH** | `/applications/:id` | None | Updates parts of an application (e.g. status, notes, title). |
| **DELETE** | `/applications/:id` | None | Deletes an application from the pipeline database. |

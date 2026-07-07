# Liftix

## Project Overview

Liftix is a competitive strength platform for colleges. Students will eventually upload video-based personal records for compound lifts, the community will help verify whether the lifts look genuine, moderators will review submissions, and verified lifts will power competitive leaderboards.

This repository currently contains **Phase 1 only**: the project foundation and authentication system. Phase 1 includes user registration, login, logout, JWT-protected routes, a simple dashboard, PostgreSQL persistence, Prisma ORM setup, and frontend authentication state.

Future product features such as profile editing, PR uploads, video verification, leaderboards, badges, notifications, analytics, admin tools, and moderator tools are intentionally not implemented yet.

## Tech Stack

### Frontend

- **React**: Builds the user interface from reusable components.
- **TypeScript**: Adds static typing so data shapes, props, and API payloads are easier to reason about.
- **Vite**: Provides a fast development server and optimized production build.
- **Tailwind CSS**: Handles styling through utility classes, keeping UI work fast and consistent.
- **shadcn-style UI components**: Local reusable primitives such as buttons, inputs, cards, labels, and selects. These keep the UI consistent without adding unnecessary runtime complexity.
- **Framer Motion**: Adds subtle page animations for a polished experience.
- **TanStack Query**: Manages server requests such as login, register, logout, and current-user fetching.
- **Zustand**: Stores client-side authentication state, including the JWT and current user.
- **React Router**: Handles frontend routing for landing, login, register, dashboard, and 404 pages.

### Backend

- **Node.js**: JavaScript runtime for the backend server.
- **Express.js**: Minimal web framework for REST API routing and middleware.
- **TypeScript**: Gives the backend strong typing for request handling, services, utilities, and auth payloads.
- **PostgreSQL**: Production-ready relational database for users and future competition data.
- **Prisma**: Type-safe ORM for database schema management, migrations, and queries.
- **JWT**: Stateless authentication token used to protect private routes.
- **bcrypt**: Hashes passwords before storing them in the database.
- **Zod**: Validates environment variables and incoming API request bodies.
- **Helmet, CORS, Morgan**: Adds basic security headers, controls frontend/backend communication, and logs requests.

## Folder Structure

```text
Liftix/
  backend/
    prisma/
      schema.prisma
    src/
      config/
      controllers/
      middlewares/
      routes/
      services/
      types/
      utils/
      validators/
      app.ts
      server.ts
    .env.example
    package.json
    tsconfig.json

  frontend/
    src/
      components/
      hooks/
      lib/
      pages/
      stores/
      styles/
      types/
      App.tsx
      main.tsx
    .env.example
    index.html
    package.json
    tailwind.config.ts
    tsconfig.json

  docs/
    architecture.md

  README.md
```

### Important folders

- **backend/prisma**: Contains the Prisma database schema. Migrations are created from this schema.
- **backend/src/config**: Loads and validates environment variables and Prisma client setup.
- **backend/src/controllers**: Converts HTTP requests into service calls and sends responses.
- **backend/src/services**: Contains business logic such as registration, login, password hashing, and user lookup.
- **backend/src/routes**: Defines REST API paths.
- **backend/src/middlewares**: Contains reusable request logic such as authentication, validation, logging, not-found handling, and error handling.
- **backend/src/validators**: Contains Zod schemas for request validation.
- **frontend/src/components**: Reusable UI and layout components.
- **frontend/src/pages**: Route-level screens.
- **frontend/src/hooks**: TanStack Query hooks for auth requests.
- **frontend/src/lib**: Shared utilities, including the API client.
- **frontend/src/stores**: Zustand state stores.
- **frontend/src/types**: Frontend TypeScript types.
- **docs**: Additional architecture notes for learning and future maintenance.

## Prerequisites

Install these before running the project:

- **Node.js**: Version 18 or newer is recommended.
- **npm**: Comes with Node.js and is used to install dependencies.
- **PostgreSQL**: Required database server.
- **Git**: Used to clone and manage the repository.
- **Prisma**: Installed through backend npm dependencies; you will run it with `npx prisma ...` or npm scripts.
- **pgAdmin**: Recommended GUI for creating and inspecting PostgreSQL databases.

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Liftix
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## PostgreSQL Setup

### Install PostgreSQL

Download PostgreSQL from the official PostgreSQL website or install it through your operating system package manager. During installation, remember the password you set for the default `postgres` user.

pgAdmin is recommended because it gives you a visual interface for creating databases, checking tables, and inspecting rows.

### Create the Liftix database

Using pgAdmin:

1. Open pgAdmin.
2. Connect to your local PostgreSQL server.
3. Right-click **Databases**.
4. Choose **Create > Database**.
5. Name the database `liftix`.
6. Save.

Using SQL:

```sql
CREATE DATABASE liftix;
```

### Configure `DATABASE_URL`

Create `backend/.env` from the example file:

```bash
cd backend
copy .env.example .env
```

On macOS/Linux, use:

```bash
cp .env.example .env
```

Set `DATABASE_URL` to match your PostgreSQL username, password, host, port, and database name:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/liftix?schema=public"
```

### Verify PostgreSQL is running

Ways to verify:

- Open pgAdmin and confirm the server is connected.
- On Windows, check the PostgreSQL service in the Services app.
- Run `psql` from a terminal if it is available:

```bash
psql -U postgres -d liftix
```

If PostgreSQL is not running, Prisma will not be able to connect or run migrations.

## Prisma Setup

Run Prisma commands from the `backend` folder.

### Generate Prisma Client

```bash
npx prisma generate
```

This reads `backend/prisma/schema.prisma` and generates a type-safe Prisma Client inside `node_modules`. The backend imports this generated client to query PostgreSQL.

Equivalent npm script:

```bash
npm run prisma:generate
```

### Run migrations

```bash
npx prisma migrate dev
```

This compares the Prisma schema with your database, creates a migration if needed, applies it to PostgreSQL, and regenerates Prisma Client.

Equivalent npm script:

```bash
npm run prisma:migrate
```

### Open Prisma Studio

```bash
npx prisma studio
```

This opens a browser-based database UI at:

```text
http://localhost:5555
```

Equivalent npm script:

```bash
npm run prisma:studio
```

Use Prisma Studio to inspect users after registration.

## Environment Variables

### Backend `.env`

Create this file at `backend/.env`.

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/liftix?schema=public"
JWT_SECRET="replace-this-with-a-long-random-secret-at-least-32-characters"
JWT_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:5173"
```

### Backend variables explained

- **PORT**: The port where the Express API runs. Default is `5000`.
- **NODE_ENV**: Runtime environment. Use `development` locally and `production` in deployment.
- **DATABASE_URL**: PostgreSQL connection string used by Prisma.
- **JWT_SECRET**: Secret key used to sign and verify JWTs. It must be private and at least 32 characters.
- **JWT_EXPIRES_IN**: JWT lifetime. Phase 1 uses `7d` by default.
- **FRONTEND_URL**: URL allowed by CORS. Locally this should be `http://localhost:5173`.

### Frontend `.env`

Create this file at `frontend/.env`.

```env
VITE_API_URL="http://localhost:5000/api"
```

### Frontend variable explained

- **VITE_API_URL**: Base URL used by the frontend API client when calling the backend.

## Running the Project

Open two terminals.

### Terminal 1: backend

```bash
cd backend
npm run dev
```

Expected backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### Terminal 2: frontend

```bash
cd frontend
npm run dev
```

Expected frontend URL:

```text
http://localhost:5173
```

### Optional: Prisma Studio

```bash
cd backend
npm run prisma:studio
```

Expected Prisma Studio URL:

```text
http://localhost:5555
```

## Authentication Flow

### Register

1. User fills the registration form.
2. Frontend validates required dropdown fields before submission.
3. Frontend sends the request to `POST /api/auth/register`.
4. Backend validates the request body with Zod.
5. Backend checks whether the email already exists.
6. Backend hashes the password with bcrypt.
7. Prisma stores the new user in PostgreSQL.
8. Backend removes the password from the response.
9. Backend signs a JWT containing the user id and email.
10. Frontend stores the JWT and user in Zustand.
11. User is redirected to the dashboard.

### Login

1. User submits email and password.
2. Frontend sends the request to `POST /api/auth/login`.
3. Backend finds the user by email.
4. bcrypt compares the submitted password with the stored password hash.
5. Backend returns a sanitized user and JWT.
6. Frontend stores the JWT and user.
7. User enters the dashboard.

### Protected routes

1. Frontend stores the JWT after login/register.
2. The API client attaches the token as:

```http
Authorization: Bearer <token>
```

3. Backend `authenticate` middleware verifies the JWT.
4. If valid, the request continues.
5. If missing, invalid, or expired, the backend returns `401`.

### Logout

Phase 1 uses stateless JWT logout:

1. Frontend calls `POST /api/auth/logout`.
2. Backend verifies the token and returns success.
3. Frontend clears the token and user from Zustand/localStorage.

The JWT is not blacklisted in Phase 1. Server-side token revocation can be added later if needed.

## Database

Phase 1 has one model: `User`.

```prisma
model User {
  id             String   @id @default(cuid())
  fullName       String
  email          String   @unique
  password       String
  profilePicture String?
  studentId      String?
  hostel         String?
  branch         String?
  year           Int?
  gender         String?
  bio            String?
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}
```

### Field notes

- **id**: Unique user id generated by Prisma.
- **fullName**: User's display name.
- **email**: Unique login identifier.
- **password**: Hashed password, never plaintext.
- **profilePicture**: Optional URL for a future profile image.
- **studentId**: Optional college student identifier.
- **hostel**: Selected hostel. Phase 1 accepts only `A` through `O`, `PG`, and `Q`.
- **branch**: Optional academic branch.
- **year**: Numeric academic year. The frontend shows `1st Year` through `4th Year`, while the database stores `1`, `2`, `3`, or `4`.
- **gender**: Phase 1 accepts only `Male` or `Female`.
- **bio**: Optional short bio for future profile pages.
- **createdAt / updatedAt**: Automatic timestamps.

Passwords are hashed because databases can leak. Hashing means the application stores a one-way transformed password, not the real password. During login, bcrypt compares the submitted password with the stored hash.

## API Endpoints

Base URL:

```text
http://localhost:5000/api
```

| Method | Endpoint | Protected | Description |
| --- | --- | --- | --- |
| GET | `/health` | No | Confirms that the API server is running. |
| POST | `/auth/register` | No | Creates a user, hashes the password, and returns a JWT. |
| POST | `/auth/login` | No | Verifies email/password and returns a JWT. |
| POST | `/auth/logout` | Yes | Confirms logout; frontend clears local auth state. |
| GET | `/auth/me` | Yes | Returns the authenticated user's safe profile data. |

### Register body

```json
{
  "fullName": "Alex Kumar",
  "email": "alex@example.com",
  "password": "Password123",
  "studentId": "STU001",
  "hostel": "A",
  "branch": "CSE",
  "year": 1,
  "gender": "Male"
}
```

### Login body

```json
{
  "email": "alex@example.com",
  "password": "Password123"
}
```

## Manual Testing Checklist

### Setup checks

- Confirm PostgreSQL is running.
- Confirm the `liftix` database exists.
- Confirm `backend/.env` contains the correct `DATABASE_URL`.
- Run `npm run prisma:migrate` from `backend`.
- Run `npm run prisma:generate` from `backend`.
- Start backend with `npm run dev`.
- Start frontend with `npm run dev`.
- Open `http://localhost:5173`.

### Registration checks

- Register with a valid full name, email, strong password, hostel, year, and gender.
- Confirm the app redirects to `/dashboard`.
- Confirm dashboard displays the user's name and email.
- Open Prisma Studio and confirm the user row exists.
- Confirm the password stored in the database is hashed and not plaintext.
- Try registering with the same email again and confirm an error appears.
- Try a weak password and confirm validation fails.
- Try submitting without selecting a hostel and confirm validation blocks submission.
- Try submitting without selecting a year and confirm validation blocks submission.
- Try submitting without selecting a gender and confirm validation blocks submission.

### Login checks

- Logout.
- Login with the registered email and password.
- Confirm redirect to `/dashboard`.
- Try an incorrect password and confirm an error appears.
- Try an unknown email and confirm an error appears.

### Protected route checks

- Logout and visit `/dashboard`.
- Confirm the app redirects to `/login`.
- Call `GET /api/auth/me` without a token and confirm it returns `401`.
- Call `GET /api/auth/me` with a valid token and confirm it returns the user.

### Dropdown validation checks

- Confirm hostel options are exactly: `A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, PG, Q`.
- Confirm year options are exactly: `1st Year, 2nd Year, 3rd Year, 4th Year`.
- Confirm gender options are exactly: `Male, Female`.
- Try sending an invalid hostel directly through an API client and confirm the backend rejects it.
- Try sending `year: 5` directly through an API client and confirm the backend rejects it.
- Try sending `gender: "Other"` directly through an API client and confirm the backend rejects it.

## Common Errors

### Database connection failed

Cause:
- PostgreSQL is not running.
- `DATABASE_URL` has the wrong username, password, port, or database name.
- The `liftix` database does not exist.

Fix:
- Start the PostgreSQL service.
- Recheck `backend/.env`.
- Create the `liftix` database.
- Try connecting through pgAdmin or `psql`.

### Prisma migration errors

Cause:
- Database is unreachable.
- `DATABASE_URL` is incorrect.
- Existing database state conflicts with migrations.

Fix:
- Confirm PostgreSQL is running.
- Confirm `DATABASE_URL`.
- Run from the `backend` folder.
- Use `npx prisma migrate dev` after the database connection works.

### Prisma Client not generated

Cause:
- `node_modules` is missing.
- `npx prisma generate` has not been run.

Fix:

```bash
cd backend
npm install
npx prisma generate
```

### JWT errors

Cause:
- `JWT_SECRET` is missing or shorter than 32 characters.
- Token is expired.
- Frontend is sending an old token.

Fix:
- Set a strong `JWT_SECRET` in `backend/.env`.
- Restart the backend after changing `.env`.
- Logout and login again to get a new token.

### Port already in use

Cause:
- Another process is using `5000`, `5173`, or `5555`.

Fix:
- Stop the other process.
- Or change `PORT` for the backend.
- If changing the backend port, update `frontend/.env` `VITE_API_URL`.

### PostgreSQL service not running

Cause:
- PostgreSQL did not start automatically.

Fix on Windows:
- Open Services.
- Find PostgreSQL.
- Click Start.

Fix using pgAdmin:
- Open pgAdmin.
- Reconnect to your local server.

### Frontend cannot reach backend

Cause:
- Backend is not running.
- `VITE_API_URL` is incorrect.
- Backend CORS `FRONTEND_URL` does not match the frontend URL.

Fix:
- Start backend on `http://localhost:5000`.
- Confirm `frontend/.env` has `VITE_API_URL="http://localhost:5000/api"`.
- Confirm `backend/.env` has `FRONTEND_URL="http://localhost:5173"`.

## Future Roadmap

Future phases of Liftix will include:

- Profile Management
- PR Uploads
- Video Verification
- Leaderboards
- Badges
- Notifications
- Analytics
- Admin Dashboard
- Moderator Dashboard

These features should be added in separate modules while preserving the current route, controller, service, validator, and middleware architecture.

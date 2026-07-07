# Liftix

Liftix is a competitive strength platform for colleges. Phase 1 builds only the production-ready project foundation and authentication system.

## Tech Stack

Frontend:
- React, TypeScript, Vite
- Tailwind CSS with shadcn-style components
- Framer Motion
- TanStack Query
- Zustand

Backend:
- Node.js, Express, TypeScript
- PostgreSQL
- Prisma
- JWT, bcrypt
- Zod

## Folder Structure

```text
Liftix/
  backend/   Express API, Prisma schema, auth routes, middleware, services
  frontend/  React app, route pages, auth store, API hooks, shared UI
  docs/      Architecture and learning notes
  README.md
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Backend runs on `http://localhost:5000` by default.

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## Environment Variables

Backend `.env`:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/liftix?schema=public"
JWT_SECRET="replace-this-with-a-long-random-secret"
JWT_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:5173"
```

Frontend `.env`:

```env
VITE_API_URL="http://localhost:5000/api"
```

## Database Schema

The only Phase 1 model is `User`.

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

Passwords are hashed with bcrypt before storage. API responses never return the password field.

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Protected | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | No | Checks API health |
| POST | `/auth/register` | No | Creates a user and returns JWT |
| POST | `/auth/login` | No | Authenticates a user and returns JWT |
| POST | `/auth/logout` | Yes | Confirms logout; frontend clears token |
| GET | `/auth/me` | Yes | Returns the current authenticated user |

## Manual Testing Checklist

1. Start PostgreSQL and create a `liftix` database.
2. Run backend migrations.
3. Start backend with `npm run dev`.
4. Start frontend with `npm run dev`.
5. Open `http://localhost:5173`.
6. Register with a valid email and strong password.
7. Confirm redirect to dashboard.
8. Confirm dashboard shows name and email.
9. Logout and confirm protected dashboard redirects to login.
10. Login again with the same credentials.
11. Try duplicate registration and confirm an error appears.
12. Try weak password and confirm validation blocks the request.
13. Call `/api/auth/me` without a token and confirm it returns `401`.

## Phase 1 Limitations

- No email verification yet.
- No password reset flow yet.
- No role system yet.
- Logout is stateless and does not blacklist JWTs.
- No profile editing or image upload yet.
- No PR upload, voting, moderation, leaderboards, badges, analytics, or notifications.

## Suggested Improvements Before Phase 2

- Add role fields before moderator/admin workflows.
- Add refresh tokens or secure HTTP-only cookie auth for stronger production sessions.
- Add rate limiting to login/register routes.
- Add automated tests for auth services and API routes.
- Add centralized frontend form validation with shared Zod schemas.
- Add CI checks for linting, type-checking, and builds.


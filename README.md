# Liftix

## 1. Project Overview

Liftix is a competitive strength platform for colleges. Users create accounts, maintain their profile, track body weight history, and will eventually upload video-based personal records for verification and leaderboard placement.

The project is built as a production-style SaaS foundation. The backend exposes REST APIs that can be consumed by both the current React web app and a future React Native mobile app.

Current scope:
- Phase 1: Authentication and project foundation.
- Phase 2: User Profile Management.

Not included yet:
- PR uploads
- Leaderboards
- Badges
- Notifications
- Admin dashboard
- Moderator dashboard
- Social features

## 2. Features Completed So Far

Authentication:
- Register with any valid email address.
- Login with email and password.
- Logout.
- JWT-protected routes.
- Password hashing with bcrypt.
- Zod request validation.

Profile management:
- View profile details.
- Edit full name, hostel, branch, year, gender, bio, and profile picture URL.
- Email is read-only.
- Upload profile picture through Cloudinary.
- Validate image type and size.
- Compress profile pictures before Cloudinary upload.
- Track current body weight.
- Prevent body weight updates more than once every 30 days.
- Store every body weight update in `WeightHistory`.
- Automatically assign weight categories.

## 3. Tech Stack

### Frontend

- **React**: Component-based UI library.
- **TypeScript**: Adds static typing for safer frontend data flow.
- **Vite**: Fast local dev server and optimized production bundler.
- **Tailwind CSS**: Utility-first styling system.
- **shadcn-style local components**: Lightweight reusable UI primitives without adding unnecessary component dependencies.
- **Framer Motion**: Used for subtle page transitions where it improves UX.
- **TanStack Query**: Handles API requests, loading states, cache invalidation, and mutations.
- **Zustand**: Stores persisted authentication state.
- **React Router**: Handles web routes and protected pages.

### Backend

- **Node.js**: JavaScript runtime for the API.
- **Express.js**: REST API routing and middleware.
- **TypeScript**: Type safety for controllers, services, validators, and utilities.
- **PostgreSQL**: Relational database for users and future competition data.
- **Prisma**: Type-safe ORM and migration tool.
- **JWT**: Stateless authentication for web and future mobile clients.
- **bcrypt**: Secure password hashing.
- **Zod**: Runtime validation for API payloads and environment variables.
- **Cloudinary**: Stores profile pictures externally.
- **multer**: Parses multipart file uploads.
- **sharp**: Compresses and converts profile images before Cloudinary upload.
- **Helmet, CORS, Morgan**: Security headers, frontend/backend access control, and request logging.

## 4. Folder Structure

```text
Liftix/
  backend/
    prisma/
      migrations/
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

  frontend/
    src/
      components/
        auth/
        layout/
        ui/
      constants/
      hooks/
      lib/
      pages/
      stores/
      styles/
      types/
      App.tsx
      main.tsx
    .env.example
    package.json

  docs/
    architecture.md

  README.md
```

Important folders:

- **backend/prisma**: Prisma schema and migrations.
- **backend/src/config**: Environment, Prisma, and Cloudinary configuration.
- **backend/src/controllers**: HTTP request and response handlers.
- **backend/src/services**: Business logic, such as auth, profile updates, uploads, and body weight rules.
- **backend/src/routes**: API route declarations.
- **backend/src/middlewares**: Authentication, validation, logging, file upload, not-found, and error handling.
- **backend/src/validators**: Zod schemas for request validation.
- **backend/src/utils**: Shared helpers such as JWT, password hashing, date helpers, Cloudinary upload, and weight category calculation.
- **frontend/src/pages**: Route screens such as landing, login, register, dashboard, profile, and 404.
- **frontend/src/hooks**: TanStack Query hooks for auth and profile API calls.
- **frontend/src/lib**: Shared frontend utilities, including the API client.
- **frontend/src/stores**: Zustand auth store.
- **frontend/src/constants**: Shared dropdown options used by registration and profile pages.
- **frontend/src/types**: TypeScript models for API data.

## 5. Prerequisites

Install these before running the project:

- **Node.js** 18 or newer.
- **npm**, included with Node.js.
- **Git**.
- **PostgreSQL**.
- **pgAdmin**, recommended for database inspection.
- **Prisma**, installed through backend npm dependencies.
- **Cloudinary account**, required for profile picture uploads.

## 6. Complete PostgreSQL Installation Guide

1. Download PostgreSQL from the official PostgreSQL website.
2. Run the installer.
3. Set a password for the default `postgres` user.
4. Keep the default port as `5432` unless you have a reason to change it.
5. Install pgAdmin when prompted.
6. Finish installation.
7. Open pgAdmin and connect to your local PostgreSQL server.

On Windows, you can verify PostgreSQL is running from the Services app by looking for a PostgreSQL service and checking that its status is running.

## 7. Creating the Liftix Database

Using pgAdmin:

1. Open pgAdmin.
2. Connect to your local PostgreSQL server.
3. Right-click **Databases**.
4. Select **Create > Database**.
5. Name it `liftix`.
6. Save.

Using SQL:

```sql
CREATE DATABASE liftix;
```

## 8. Configuring `DATABASE_URL`

Create `backend/.env`:

```bash
cd backend
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Example:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/liftix?schema=public"
```

Format:

```text
postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
```

## 9. Environment Variables

Backend `.env`:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/liftix?schema=public"
JWT_SECRET="replace-this-with-a-long-random-secret-at-least-32-characters"
JWT_EXPIRES_IN="7d"
FRONTEND_URL="http://localhost:5173"
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
CLOUDINARY_PROFILE_FOLDER="liftix/profile-pictures"
```

Backend variables:

- **PORT**: Backend server port. Default is `5000`.
- **NODE_ENV**: Runtime mode. Use `development` locally.
- **DATABASE_URL**: PostgreSQL connection string used by Prisma.
- **JWT_SECRET**: Secret used to sign and verify JWTs. Keep it private.
- **JWT_EXPIRES_IN**: JWT lifetime. Default is `7d`.
- **FRONTEND_URL**: Allowed frontend origin for CORS.
- **CLOUDINARY_CLOUD_NAME**: Cloudinary cloud name.
- **CLOUDINARY_API_KEY**: Cloudinary API key.
- **CLOUDINARY_API_SECRET**: Cloudinary API secret. Never expose this in frontend code.
- **CLOUDINARY_PROFILE_FOLDER**: Cloudinary folder for profile images.

Cloudinary variables are required for image upload. The backend can still start without them so authentication and non-upload features continue working, but profile picture upload will fail until they are configured.

Frontend `.env`:

```env
VITE_API_URL="http://localhost:5000/api"
```

Frontend variable:

- **VITE_API_URL**: Base API URL used by the frontend API client.

## 10. Prisma Commands

Run these from the `backend` folder.

### `npx prisma migrate dev`

```bash
npx prisma migrate dev
```

What it does:
- Reads `prisma/schema.prisma`.
- Creates migration SQL when the schema changes.
- Applies pending migrations to PostgreSQL.
- Regenerates Prisma Client.

Use this when setting up the database or after schema changes.

### `npx prisma generate`

```bash
npx prisma generate
```

What it does:
- Generates Prisma Client from the schema.
- Gives TypeScript access to typed database models and queries.

Run this if Prisma types are missing or after pulling schema changes.

### `npx prisma studio`

```bash
npx prisma studio
```

What it does:
- Opens a browser UI for viewing and editing database rows.
- Runs at `http://localhost:5555`.

Use this to inspect `User` and `WeightHistory` records during development.

Equivalent npm scripts:

```bash
npm run prisma:migrate
npm run prisma:generate
npm run prisma:studio
```

## 11. Running Backend

```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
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

## 12. Running Frontend

```bash
cd frontend
npm install
npm run dev
```

Expected frontend URL:

```text
http://localhost:5173
```

## 13. Running Prisma Studio

```bash
cd backend
npm run prisma:studio
```

Expected URL:

```text
http://localhost:5555
```

## 14. Database Schema

### User

Stores account and profile data.

Fields:
- **id**: Unique user id.
- **fullName**: User display name.
- **email**: Unique login email. Any valid email is accepted.
- **password**: bcrypt-hashed password.
- **profilePicture**: Cloudinary image URL or manually provided URL.
- **studentId**: Optional college student id.
- **hostel**: Hostel value from allowed dropdown options.
- **branch**: Academic branch.
- **year**: Academic year stored as `1`, `2`, `3`, or `4`.
- **gender**: `Male` or `Female`.
- **bio**: Short profile bio.
- **createdAt**: Joined date.
- **updatedAt**: Last profile update timestamp.

Passwords are hashed because storing plaintext passwords is unsafe. bcrypt stores a one-way hash, and login compares the submitted password against that hash.

### WeightHistory

Stores every body weight update. Previous weights are never overwritten.

Fields:
- **id**: Unique weight history id.
- **userId**: Links the row to a user.
- **weight**: Body weight in kilograms.
- **weightCategory**: Automatically assigned category.
- **verificationVideoUrl**: Nullable for now. Future phases may require a verification video.
- **createdAt**: When this body weight was recorded.

The latest `WeightHistory` row is treated as the user's current body weight.

## 15. Authentication Flow

Register:

1. User submits registration form.
2. Frontend validates dropdown values.
3. Backend validates request with Zod.
4. Backend checks duplicate email.
5. Backend hashes the password with bcrypt.
6. Prisma creates the user.
7. Backend returns sanitized user data and a JWT.
8. Frontend stores the JWT and user in Zustand.

Login:

1. User submits email and password.
2. Backend finds the user by email.
3. bcrypt compares the submitted password with the stored hash.
4. Backend returns sanitized user data and a JWT.
5. Frontend stores auth state.

Protected requests:

1. Frontend sends `Authorization: Bearer <token>`.
2. Backend auth middleware verifies the JWT.
3. Protected route continues if valid.
4. Backend returns `401` if missing, invalid, or expired.

Logout:

1. Frontend calls logout endpoint.
2. Backend verifies the token and returns success.
3. Frontend clears local auth state.

## 16. API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Health

`GET /health`

Checks if the API is running.

### Auth

`POST /auth/register`

Creates a user and returns a JWT.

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

`POST /auth/login`

Logs in and returns a JWT.

```json
{
  "email": "alex@example.com",
  "password": "Password123"
}
```

`POST /auth/logout`

Protected. Confirms logout.

`GET /auth/me`

Protected. Returns the current authenticated user.

### Profile

`GET /profile`

Protected. Returns profile data, current body weight, weight history, and lock status.

`PATCH /profile`

Protected. Updates editable profile fields. Email cannot be edited.

```json
{
  "fullName": "Alex Kumar",
  "hostel": "B",
  "branch": "CSE",
  "year": 2,
  "gender": "Male",
  "bio": "Powerlifting enthusiast"
}
```

`POST /profile/picture`

Protected. Uploads a profile image.

Use multipart form data:

```text
profilePicture: <image file>
```

Accepted formats:
- JPG
- PNG
- WebP

`POST /profile/body-weight`

Protected. Adds a new weight history row if the 30-day lock allows it.

```json
{
  "weight": 72.5
}
```

## 17. Manual Testing Guide

### Setup

1. Start PostgreSQL.
2. Create the `liftix` database.
3. Configure `backend/.env`.
4. Configure `frontend/.env`.
5. Run backend migrations.
6. Start backend.
7. Start frontend.
8. Open `http://localhost:5173`.

### Authentication

1. Register with any valid email address.
2. Confirm redirect to dashboard.
3. Logout.
4. Login again.
5. Visit `/dashboard` while logged out and confirm redirect to login.

### Profile display

1. Login.
2. Open `/profile`.
3. Confirm profile picture area, name, email, hostel, branch, year, gender, bio, body weight, category, and joined date are shown.
4. Confirm email is read-only.

### Profile editing

1. Change full name.
2. Change hostel.
3. Change branch.
4. Change year.
5. Change gender.
6. Change bio.
7. Save.
8. Refresh the page.
9. Confirm changes persist.

### Profile picture upload

1. Configure Cloudinary env vars.
2. Choose a JPG, PNG, or WebP image.
3. Confirm upload succeeds.
4. Confirm the profile picture displays.
5. Confirm Prisma Studio shows only the Cloudinary URL in `User.profilePicture`.
6. Try uploading an invalid file type and confirm it is rejected.
7. Try uploading a file larger than 5 MB and confirm it is rejected.

### Body weight

1. Open `/profile`.
2. Enter body weight, such as `72.5`.
3. Submit.
4. Confirm current body weight displays.
5. Confirm weight category is assigned automatically.
6. Open Prisma Studio.
7. Confirm a `WeightHistory` row exists.
8. Try updating body weight again immediately.
9. Confirm the 30-day lock message appears.

### Backend validation

Use an API client to test:

- Invalid hostel should fail.
- Invalid year should fail.
- Invalid gender should fail.
- Invalid body weight should fail.
- Missing JWT on profile endpoints should return `401`.

## 18. Troubleshooting

### Database connection failed

Cause:
- PostgreSQL is not running.
- `DATABASE_URL` is incorrect.
- Database does not exist.

Fix:
- Start PostgreSQL.
- Confirm database name is `liftix`.
- Check username, password, host, and port in `DATABASE_URL`.
- Test connection in pgAdmin.

### Prisma migration failed

Cause:
- Database is unreachable.
- Migration was run from the wrong folder.
- Existing database state conflicts with migrations.

Fix:
- Run commands from `backend`.
- Confirm PostgreSQL is running.
- Confirm `DATABASE_URL`.
- Run `npx prisma migrate dev`.

### PostgreSQL service not running

Fix on Windows:
- Open Services.
- Find PostgreSQL.
- Click Start.

Fix with pgAdmin:
- Open pgAdmin.
- Reconnect to your local server.

### JWT errors

Cause:
- Missing `JWT_SECRET`.
- Secret is shorter than 32 characters.
- Token expired.
- Frontend has an old token.

Fix:
- Set a strong `JWT_SECRET`.
- Restart backend.
- Logout and login again.

### Cloudinary configuration

Cause:
- Missing `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, or `CLOUDINARY_API_SECRET`.
- Wrong Cloudinary credentials.

Fix:
- Open Cloudinary dashboard.
- Copy the cloud name, API key, and API secret.
- Add them to `backend/.env`.
- Restart backend.
- Try uploading again.

### Port already in use

Cause:
- Another app is using `5000`, `5173`, or `5555`.

Fix:
- Stop the other process.
- Or change backend `PORT`.
- If backend port changes, update `frontend/.env` `VITE_API_URL`.

### Environment variable issues

Cause:
- `.env` file is missing.
- Variable names are misspelled.
- Backend was not restarted after editing `.env`.

Fix:
- Copy from `.env.example`.
- Check exact variable names.
- Restart the backend server.

### Frontend cannot reach backend

Cause:
- Backend is not running.
- `VITE_API_URL` is wrong.
- CORS `FRONTEND_URL` is wrong.

Fix:
- Start backend.
- Confirm frontend uses `http://localhost:5000/api`.
- Confirm backend allows `http://localhost:5173`.

## 19. Future Roadmap

Upcoming phases may include:

- Profile completion polish
- PR uploads
- Video verification
- Community voting
- Moderator dashboard
- Admin dashboard
- Leaderboards
- Badges
- Notifications
- Analytics
- Hall of Fame
- React Native mobile app

The current backend structure is intentionally modular so these future features can be added as separate route/controller/service/validator modules without rewriting authentication or profile management.

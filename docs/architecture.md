# Liftix Phase 1 Architecture

This document explains how the Phase 1 authentication foundation works.

## Backend Request Flow

Every backend request enters through `src/app.ts`.

1. Security middleware runs first through `helmet`.
2. CORS allows the configured frontend URL.
3. JSON parsing converts request bodies into JavaScript objects.
4. Morgan logs the request.
5. `/api` routes are mounted.
6. Unknown routes hit the `notFound` middleware.
7. Any thrown error reaches the `errorHandler`.

## Backend Folders

`src/config/`

Central configuration lives here. `env.ts` validates environment variables with Zod, which means the server fails early if a required variable is missing. `prisma.ts` exports a single Prisma client instance so database access is consistent.

`src/routes/`

Routes define public HTTP paths. They should stay thin. For example, `auth.routes.ts` says that `POST /register` should validate the body and then call the register controller.

`src/controllers/`

Controllers translate HTTP requests into service calls and translate service results into HTTP responses. They do not hash passwords or query the database directly.

`src/services/`

Services contain business logic. `auth.service.ts` checks duplicate emails, hashes passwords, verifies login passwords, creates JWTs, and fetches the current user.

`src/middlewares/`

Middleware is reusable request logic. Phase 1 has:
- `auth.ts`: checks the `Authorization: Bearer <token>` header.
- `validate.ts`: validates body/query/params through Zod.
- `logger.ts`: logs HTTP requests.
- `notFound.ts`: handles unknown routes.
- `error.ts`: returns consistent JSON errors.

`src/validators/`

Validators define runtime request rules. TypeScript checks code during development, but Zod checks real user input at runtime.

`src/utils/`

Utilities hold reusable helpers, including password hashing, JWT signing, async error forwarding, and user sanitization.

`prisma/`

The Prisma folder owns the database schema. Phase 1 has only the `User` model. Future models like `LiftSubmission`, `Vote`, `VerificationDecision`, and `Badge` should be added here.

## Authentication Flow

Registration:

1. Frontend submits the registration form to `POST /api/auth/register`.
2. `validate(registerSchema)` checks the request body.
3. `register` controller calls `registerUser`.
4. `registerUser` checks whether the email already exists.
5. The password is hashed with bcrypt.
6. Prisma creates the user row.
7. The user is sanitized so `password` is removed.
8. A JWT is signed with `{ userId, email }`.
9. The frontend stores the token and user in Zustand.
10. The user is redirected to `/dashboard`.

Login:

1. Frontend submits email and password to `POST /api/auth/login`.
2. Backend validates the input.
3. Service finds the user by email.
4. bcrypt compares the submitted password with the stored hash.
5. Backend returns sanitized user data and a JWT.
6. Frontend persists auth state and enters the dashboard.

Current user:

1. Frontend calls `GET /api/auth/me`.
2. API client attaches `Authorization: Bearer <token>`.
3. `authenticate` middleware verifies the JWT.
4. Controller loads the user from PostgreSQL by `userId`.
5. Backend returns the sanitized user.

Logout:

JWT auth is stateless in Phase 1. `POST /api/auth/logout` verifies that the token is valid, then returns success. The frontend clears the persisted token and user. Server-side token revocation can be added later.

## Frontend Folders

`src/pages/`

Each page maps to a route: landing, login, register, dashboard, and 404.

`src/components/`

Reusable pieces live here. `layout/` contains app shell components like `Navbar`. `auth/` contains route protection. `ui/` contains shadcn-style primitives.

`src/hooks/`

Auth hooks wrap TanStack Query mutations and queries. Components call hooks instead of calling `fetch` directly.

`src/lib/`

`api.ts` is the central API client. It knows the backend base URL and attaches JWT tokens. `utils.ts` merges Tailwind classes safely.

`src/stores/`

Zustand stores client-side auth state. The store persists to localStorage so refreshes keep the user logged in until the JWT expires.

`src/types/`

Frontend TypeScript types describe API payloads and user objects.

## Frontend to Backend Communication

Pages do not talk to the backend directly. They call hooks such as `useLogin` or `useRegister`. Those hooks call `apiRequest`, and `apiRequest` handles JSON headers, token headers, response parsing, and API errors.

This keeps forms simple and makes future API behavior easier to change from one place.


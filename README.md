# Liftix

## 1. Project Overview

Liftix is a community-driven strength and performance platform for college students. It helps users maintain their profiles, track bodyweight history, submit video-based personal records, monitor their strength progress, and showcase their achievements.

The app is currently web-based, but the backend is built as a REST API so a future React Native mobile app can use the same authentication, profile, exercise, and PR submission endpoints.

Current scope:
- Phase 1: Authentication and project foundation.
- Phase 2: User profile, profile picture upload, bodyweight history, and bodyweight lock.
- Phase 3: Exercise catalog, PR submission, video upload, video processing, and PR history.

Not implemented yet:
- Community voting
- Moderator verification
- Admin verification
- Leaderboards
- Badges
- Notifications
- Analytics

## 2. Current Features

- Register with any valid email address.
- Login and logout.
- JWT-protected routes.
- Password hashing with bcrypt.
- Profile display and editing.
- Hostel, year, and gender dropdown validation.
- Profile picture upload through Cloudinary.
- Bodyweight history.
- 30-day bodyweight update lock.
- Automatic bodyweight category calculation.
- Exercise listing from PostgreSQL.
- Exercise detail/rules data.
- PR video submission.
- FFmpeg video compression to 720p or lower.
- Cloudinary video storage.
- PR history and PR detail pages.
- New PR submissions default to `PENDING`.

## 3. Complete Tech Stack

Frontend:
- **React**: Builds the UI from reusable components.
- **TypeScript**: Keeps props, API responses, and form data typed.
- **Vite**: Fast development server and production bundler.
- **Tailwind CSS**: Utility-first styling.
- **shadcn-style local components**: Simple accessible UI primitives without a heavy UI framework.
- **Framer Motion**: Subtle page transitions.
- **TanStack Query**: API fetching, mutations, cache invalidation, and loading states.
- **Zustand**: Persisted auth state.
- **React Router**: Frontend routes and protected pages.

Backend:
- **Node.js**: Runtime for the API.
- **Express.js**: REST routing and middleware.
- **TypeScript**: Strong typing for backend code.
- **PostgreSQL**: Relational database.
- **Prisma**: ORM, migrations, generated database client, and seed support.
- **JWT**: Stateless authentication.
- **bcrypt**: Password hashing.
- **Zod**: Runtime validation.
- **Cloudinary**: Stores profile images and PR videos.
- **multer**: Handles multipart file uploads.
- **sharp**: Compresses profile images.
- **FFmpeg**: Compresses PR videos before Cloudinary upload.
- **Helmet, CORS, Morgan**: Security headers, frontend access control, and logging.

## 4. Architecture Overview

Backend follows the existing layered pattern:
- Routes define URL paths.
- Controllers handle HTTP request/response shape.
- Services contain business logic.
- Validators contain Zod schemas.
- Middleware handles auth, validation, logging, errors, and uploads.
- Prisma owns database access.

Frontend follows the existing React pattern:
- Pages render route-level screens.
- Hooks wrap TanStack Query API calls.
- The API client attaches JWT tokens and supports JSON/FormData.
- Zustand stores authenticated user state.
- UI primitives keep the design consistent.

## 5. Complete Folder Structure

```text
Liftix/
  backend/
    prisma/
      migrations/
      seed.ts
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

## 6. Prerequisites

Install before setup:
- Node.js 18 or newer.
- npm.
- Git.
- PostgreSQL.
- pgAdmin, recommended.
- Prisma, installed through backend dependencies.
- Cloudinary account.
- FFmpeg.

Verify tools:

```bash
node -v
npm -v
git --version
ffmpeg -version
```

## 7. PostgreSQL Setup

1. Install PostgreSQL.
2. Keep default port `5432` unless needed otherwise.
3. Remember the `postgres` user password.
4. Install pgAdmin.
5. Open pgAdmin and connect to your local server.
6. Create a database named `liftix`.

SQL option:

```sql
CREATE DATABASE liftix;
```

On Windows, confirm PostgreSQL is running in the Services app.

## 8. Environment Variables

Backend file: `backend/.env`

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
CLOUDINARY_PR_VIDEO_FOLDER="liftix/pr-videos"
VIDEO_TEMP_DIR="uploads/tmp"
```

Backend variables:
- `PORT`: Express API port.
- `NODE_ENV`: `development`, `test`, or `production`.
- `DATABASE_URL`: PostgreSQL connection string for Prisma.
- `JWT_SECRET`: Secret for signing/verifying JWTs.
- `JWT_EXPIRES_IN`: Token lifetime.
- `FRONTEND_URL`: Allowed CORS origin.
- `CLOUDINARY_CLOUD_NAME`: Cloudinary account cloud name.
- `CLOUDINARY_API_KEY`: Cloudinary API key.
- `CLOUDINARY_API_SECRET`: Cloudinary API secret. Keep private.
- `CLOUDINARY_PROFILE_FOLDER`: Cloudinary folder for profile images.
- `CLOUDINARY_PR_VIDEO_FOLDER`: Cloudinary folder for PR videos.
- `VIDEO_TEMP_DIR`: Local temporary folder for video processing.

Frontend file: `frontend/.env`

```env
VITE_API_URL="http://localhost:5000/api"
```

## 9. Prisma Setup

Run Prisma commands inside `backend`.

```bash
npx prisma generate
```

Generates Prisma Client from `schema.prisma`.

```bash
npx prisma migrate dev
```

Applies migrations to PostgreSQL and regenerates Prisma Client.

```bash
npx prisma migrate status
```

Shows whether your database is in sync with migration files.

```bash
npx prisma studio
```

Opens Prisma Studio at `http://localhost:5555`.

```bash
npm run prisma:seed
```

Upserts the initial exercise catalog.

## 10. Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health endpoint:

```text
http://localhost:5000/api/health
```

## 11. Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 12. Cloudinary Setup

1. Create a Cloudinary account.
2. Open the Cloudinary dashboard.
3. Copy cloud name, API key, and API secret.
4. Add them to `backend/.env`.
5. Restart the backend.

Profile images are uploaded as images and stored in `CLOUDINARY_PROFILE_FOLDER`.

PR videos are uploaded as videos and stored in `CLOUDINARY_PR_VIDEO_FOLDER`.

PostgreSQL stores the Cloudinary secure URL and public ID. PostgreSQL never stores image or video binary data.

## 13. FFmpeg Setup

FFmpeg is required for PR video compression.

Why it is needed:
- PR videos can be large.
- Liftix compresses videos before Cloudinary upload.
- The target output is MP4 video capped at 720p or lower.

Verify installation:

```bash
ffmpeg -version
```

If that command fails, install FFmpeg and add it to your system PATH.

How Liftix uses it:
- multer temporarily stores the uploaded video.
- FFmpeg creates a compressed MP4 copy.
- The compressed copy is uploaded to Cloudinary.
- Temporary files are deleted after upload or failure.

## 14. Database Schema

### User

Stores auth and profile data. A user has many weight history rows and many PR submissions.

Important fields:
- `email`: unique login email.
- `password`: bcrypt hash.
- `profilePicture`: Cloudinary URL.
- `hostel`, `branch`, `year`, `gender`, `bio`: profile data.

### WeightHistory

Stores every bodyweight update. The latest row is the current bodyweight.

Important fields:
- `weight`: decimal bodyweight in kg.
- `weightCategory`: category at the time of update.
- `createdAt`: update time.

### Exercise

Stores the exercise catalog.

Important fields:
- `name`: display name.
- `slug`: unique stable URL-friendly identifier.
- `description`: short explanation.
- `rules`: informational rule list.

Initial exercises:
- Bench Press
- Squat
- Deadlift
- Overhead Press
- Weighted Pull-Up

### PRSubmission

Stores every submitted PR. Old submissions are never deleted or overwritten.

Important fields:
- `userId`: owner.
- `exerciseId`: selected exercise.
- `weight`: lifted weight in kg, supports decimals.
- `reps`: positive integer.
- `videoUrl`: Cloudinary video URL.
- `videoPublicId`: Cloudinary public ID for future deletion.
- `status`: starts as `PENDING`.
- `bodyWeightAtSubmission`: copied from latest WeightHistory.
- `weightCategoryAtSubmission`: copied from latest WeightHistory.
- `submittedAt`: submission time.

## 15. API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Health

`GET /health`

Auth: no. Returns API health.

### Auth

`POST /auth/register`

Auth: no. Creates a user and returns JWT.

Possible errors:
- duplicate email
- invalid email
- weak password
- invalid hostel/year/gender

`POST /auth/login`

Auth: no. Logs in a user.

`POST /auth/logout`

Auth: yes. Confirms logout. Frontend clears local auth state.

`GET /auth/me`

Auth: yes. Returns current user.

### Profile

`GET /profile`

Auth: yes. Returns profile, current bodyweight, weight history, and bodyweight lock state.

`PATCH /profile`

Auth: yes. Updates editable profile fields. Email cannot be edited.

`POST /profile/picture`

Auth: yes. Multipart field: `profilePicture`.

Possible errors:
- invalid image type
- oversized image
- Cloudinary not configured

`POST /profile/body-weight`

Auth: yes.

Body:

```json
{
  "weight": 72.5
}
```

Possible errors:
- invalid weight
- update attempted before 30 days

### Exercises

`GET /exercises`

Auth: no. Returns all exercises from the database.

`GET /exercises/:id`

Auth: no. Returns one exercise with rules.

### PR Submissions

`POST /prs`

Auth: yes.

Multipart fields:
- `exerciseId`
- `weight`
- `reps`
- `video`

Creates a `PENDING` PR submission.

Possible errors:
- missing video
- unsupported video format
- oversized video
- invalid exercise
- invalid weight
- invalid reps
- incomplete profile
- missing bodyweight
- FFmpeg failure
- Cloudinary failure

`GET /prs/mine`

Auth: yes. Returns the authenticated user's PR history.

`GET /prs/mine/:id`

Auth: yes. Returns one PR submission owned by the authenticated user.

## 16. PR Upload Flow

1. Frontend fetches exercises from `GET /api/exercises`.
2. User selects an exercise.
3. Frontend displays exercise rules from the database.
4. User enters lifted weight and reps.
5. User selects a video.
6. Frontend validates basic file type and size.
7. Frontend previews the video locally.
8. User submits the form.
9. Frontend sends multipart `FormData` to `POST /api/prs`.
10. Backend authenticates the JWT.
11. multer stores the uploaded video temporarily.
12. Zod validates `exerciseId`, `weight`, and `reps`.
13. Service verifies the exercise exists.
14. Service verifies profile basics are complete.
15. Service loads latest bodyweight from `WeightHistory`.
16. FFmpeg compresses the video to MP4 at 720p or lower.
17. Backend uploads the compressed video to Cloudinary.
18. Prisma creates a `PRSubmission`.
19. Temporary local video files are deleted.
20. Frontend invalidates PR history and shows the new pending PR.

## 17. Manual Testing

Exercise listing:
- Start backend and frontend.
- Open Submit PR page.
- Confirm exercises load from the backend.
- Confirm exercise rules change when selecting a different exercise.

PR submission:
- Register or login.
- Complete profile basics.
- Add bodyweight in Profile.
- Open Submit PR.
- Select exercise.
- Enter decimal weight like `102.5`.
- Enter reps like `1`.
- Select MP4, MOV, or WebM video.
- Confirm preview displays.
- Submit.
- Confirm success message.
- Open My PRs.
- Confirm submission appears as `PENDING`.
- Open PR detail.
- Confirm video is playable.

Invalid cases:
- Submit without video.
- Submit with unsupported file type.
- Submit with file larger than 100 MB.
- Submit with `weight <= 0`.
- Submit with `reps <= 0`.
- Submit before adding bodyweight.
- Submit with an invalid exercise ID through an API client.
- Request `/api/prs/mine` without token and expect `401`.
- Request another user's PR ID and expect `404`.

Database checks:
- Open Prisma Studio.
- Confirm exercises exist.
- Confirm `pr_submissions` row exists after upload.
- Confirm `bodyWeightAtSubmission` and `weightCategoryAtSubmission` are copied.
- Change bodyweight later and confirm the old PR snapshot does not change.

Regression checks:
- Register still works.
- Login still works.
- Logout still works.
- Dashboard still works.
- Profile page still works.
- Profile editing still works.
- Profile picture upload still works.
- Hostel/year/gender dropdowns still validate.
- Any valid email address is still accepted.
- Bodyweight lock still blocks updates before 30 days.
- Weight categories still calculate correctly.

## 18. Troubleshooting

PostgreSQL not running:
- Start PostgreSQL from Services on Windows.
- Confirm connection in pgAdmin.

Prisma connection errors:
- Check `DATABASE_URL`.
- Confirm database exists.
- Run commands from `backend`.

Migration errors:
- Run `npx prisma migrate status`.
- Confirm all migration folders exist.
- Fix database connection first, then rerun `npx prisma migrate dev`.

Cloudinary errors:
- Check cloud name, API key, and API secret.
- Restart backend after editing `.env`.
- Confirm Cloudinary account allows video uploads.

FFmpeg errors:
- Run `ffmpeg -version`.
- Install FFmpeg if missing.
- Add FFmpeg to PATH.
- Restart terminal/backend after PATH changes.

Upload errors:
- Use MP4, MOV, or WebM.
- Keep PR videos at or under 100 MB.
- Keep profile images at or under 5 MB.

CORS errors:
- Confirm frontend runs at `http://localhost:5173`.
- Confirm backend `FRONTEND_URL` matches.

JWT errors:
- Confirm `JWT_SECRET` is at least 32 characters.
- Logout and login again if token is stale.

Port conflicts:
- Backend uses `5000`.
- Frontend uses `5173`.
- Prisma Studio uses `5555`.
- Stop conflicting processes or change ports carefully.

Environment variable errors:
- Copy `.env.example`.
- Check spelling.
- Restart backend after changes.

## 19. Future Roadmap

- Phase 4: Community, moderator, and admin verification.
- Phase 5: Leaderboards.
- Phase 6: Analytics.
- Phase 7: Badges.
- Phase 8: Notifications.
- Phase 9: Social/community features.
- Phase 10: Admin panel.
- Phase 11: Mobile API readiness.
- Phase 12: Deployment.
- Phase 13: Future AI-assisted lift verification.

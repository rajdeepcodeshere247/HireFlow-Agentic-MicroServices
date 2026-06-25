# Auth Service

Routes:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /auth/users`
- `GET /health`

Requirements:

- `DATABASE_URL`
- `JWT_SECRET`

Use this service behind the API gateway. Seeded demo users use password `HireFlow@123`.

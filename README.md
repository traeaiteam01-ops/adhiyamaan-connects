## Backend (Express + Prisma)

### Setup

1. Create env file:
   - Copy `.env.example` to `.env` (already created with sensible defaults during setup)
   - Variables:
     - `DATABASE_URL`: SQLite path, e.g. `file:./dev.db`
     - `PORT`: API port (default `4000`)
     - `JWT_SECRET`: secret for JWT signing

2. Install deps
```bash
cd server
npm i
```

3. DB generate and migrate
```bash
npx prisma generate
npm run prisma:migrate
```

4. Seed (optional)
```bash
npm run prisma:seed
```

5. Run
```bash
npm run dev
# Server: http://localhost:4000
```

### Endpoints

- Auth (`/api/auth`)
  - `POST /register` { name, email, password, role?('ALUMNI'|'ADMIN') }
  - `POST /login` { email, password } → { token, user }
  - `GET /me` (Bearer token)

- Events (`/api/events`)
  - `GET /` list
  - `POST /` (auth) { title, description, date, location }
  - `PUT /:id` (auth)
  - `DELETE /:id` (auth)

- Jobs (`/api/jobs`)
  - `GET /`
  - `POST /` (auth) { title, company, location, description, url? }
  - `PUT /:id` (auth)
  - `DELETE /:id` (auth)

- News (`/api/news`)
  - `GET /`

- Directory (`/api/directory`)
  - `GET /` (lists alumni `id,name,email`)

### Notes

- CORS is enabled for all origins; restrict in production.
- Default seed creates admin: `admin@example.com` / `admin123`.



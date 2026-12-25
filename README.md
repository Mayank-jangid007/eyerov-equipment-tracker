# EyeROV Equipment Tracker

Full-stack take-home: track equipment (name, type, status) with a database-backed
API and **live updates in every open browser tab** via WebSockets.

## Features
- Add, edit, delete and list equipment
- Status: Available / In Use / Maintenance / Retired
- Socket.IO broadcast after every write, so all tabs refresh instantly
- Activity history of add / update / delete
- Bonus: simple login (signed httpOnly cookie)
- Bonus: Docker + docker-compose setup

## Stack
Next.js (TypeScript) + SQLite + Socket.IO (custom server, one port).
Schema is in prisma/schema.prisma; runtime uses Node's built-in SQLite driver
so local/Docker setup stays zero-config.

## Run locally
```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:3000
```
Login: `admin@eyerov.local` / `admin123` (change via DEMO_EMAIL / DEMO_PASSWORD).

## Run with Docker
```bash
docker compose up --build   # http://localhost:3000
```

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/equipment | List |
| POST | /api/equipment | Create {name,type,status} |
| PUT | /api/equipment/:id | Update |
| DELETE | /api/equipment/:id | Delete |
| POST | /api/auth/login | Login |

## Tests
```bash
npm test
```

## How live updates work
`server.js` runs Next.js and Socket.IO together. After each create/update/delete
the API emits `equipment:changed`; every connected tab re-fetches the list, so a
status change in one tab appears in all others without a refresh.

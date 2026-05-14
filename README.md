# Aura — Intentional Dating Platform

> "You don't need hundreds of options to find one meaningful connection."

A modern, premium dating platform focused on intentional connections instead of endless swiping. Users receive a small curated set of profiles periodically, reducing decision fatigue and encouraging genuine evaluation.

## Architecture

```
dating/
├── frontend/          # React + TypeScript + Tailwind CSS (PWA)
├── backend/           # Django + DRF + PostgreSQL
├── docker-compose.yml # Full stack orchestration
└── README.md
```

## Tech Stack

### Frontend
- React 18 + TypeScript
- Tailwind CSS + Framer Motion
- Zustand (state management)
- React Router v6
- PWA (service worker, manifest)
- Capacitor-ready architecture

### Backend
- Django 5 + Django REST Framework
- PostgreSQL
- JWT Authentication (SimpleJWT)
- WebSocket-ready (Django Channels)
- Celery-ready async tasks
- Docker-ready

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL 15+
- Docker & Docker Compose (optional)

### Using Docker (Recommended)

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
docker-compose up --build
```

Frontend: http://localhost:3000
Backend API: http://localhost:8000/api/v1/
Admin: http://localhost:8000/admin/

### Manual Setup

#### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py seed_data
python manage.py runserver
```

#### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## API Documentation

Base URL: `/api/v1/`

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/register/` | POST | Create account |
| `/auth/login/` | POST | Get JWT tokens |
| `/auth/verify-email/` | POST | Verify OTP |
| `/auth/refresh/` | POST | Refresh token |
| `/users/me/` | GET/PUT | Current user profile |
| `/users/me/photos/` | GET/POST | Manage photos |
| `/matches/picks/` | GET | Get curated profiles |
| `/matches/like/` | POST | Like a profile |
| `/matches/pass/` | POST | Pass on a profile |
| `/matches/` | GET | View mutual matches |
| `/chat/conversations/` | GET | List conversations |
| `/chat/conversations/:id/messages/` | GET/POST | Messages |
| `/notifications/` | GET | Notifications |
| `/subscriptions/plans/` | GET | Available plans |

## Environment Variables

See `backend/.env.example` and `frontend/.env.example`

## License

Proprietary — All rights reserved.

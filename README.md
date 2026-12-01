# CineBook — Movie Ticket Booking System

A full-stack movie ticket booking web application built during MERN Stack training at **Sensation Software Solutions Pvt. Ltd.** The project demonstrates movie discovery, showtime selection, seat reservation, customer accounts, booking history and administrator tools.

> **Project status:** Training/demo application. It supports a pay-at-cinema demonstration flow; it does not process online card, UPI or wallet payments and is not presented as a production payment system.

## Features

### Customer
- Register and sign in using JWT-based authentication.
- Browse active movies, search by title and filter by genre.
- View movie synopsis, genre, rating, duration, language, director, cast and showtimes.
- Select seats from an interactive 8-row × 10-seat layout (80 seats per show).
- Confirm a reservation and receive a booking reference.
- View personal booking history.

### Administrator
- Access protected administrator routes and dashboard.
- Add and update movie details; hide movies from the public catalogue.
- Create showtimes and view customer booking records.

### Security and validation
- Password hashing with `bcryptjs`.
- JWT authentication and administrator authorization middleware.
- Server-side seat identifier validation and availability checks to prevent double booking.
- Environment variables for database connection and secrets.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (`jsonwebtoken`), `bcryptjs` |

## Project structure

```text
cinebook/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Request/business logic
│   ├── data/             # Seed data (if present)
│   ├── middleware/      # Authentication and admin checks
│   ├── models/          # User, Movie, Show and Booking schemas
│   ├── routes/          # API routes
│   ├── utils/           # Shared utilities
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── components/      # Reusable UI components
│   ├── context/         # Authentication context
│   ├── pages/           # Application pages
│   ├── public/          # Static assets
│   ├── services/        # API client
│   ├── src/             # App entry and styles
│   ├── package.json
│   └── vite.config.js
├── TRAINING_LOG.md
└── README.md
```

## Requirements

- Node.js (Node.js 20 LTS or later recommended)
- npm
- MongoDB Community Server or a MongoDB Atlas database

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/CineBook-Movie-Ticket-Booking-System.git
cd CineBook-Movie-Ticket-Booking-System
```

### 2. Configure the backend

Copy `backend/.env.example` to `backend/.env` and update the values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cinebook
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_NAME=CineBook Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_this_password
```

Use your own MongoDB URI, JWT secret and administrator credentials. **Never commit `backend/.env` or share its contents.**

### 3. Install dependencies

In the project root, open two terminals.

Backend terminal:

```bash
cd backend
npm install
```

Frontend terminal:

```bash
cd frontend
npm install
```

### 4. Seed demo data (if using the supplied seed script)

```bash
cd backend
npm run seed
```

Review `backend/seed.js` before running it against any database that contains data you need to keep.

### 5. Start the application

Backend terminal:

```bash
cd backend
npm run dev
```

Frontend terminal:

```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser. Keep MongoDB running while using the application.

## Main API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/movies` | List/search/filter movies |
| GET | `/api/movies/:id` | Get movie details |
| GET | `/api/shows/movie/:movieId` | Get showtimes for a movie |
| GET | `/api/shows/:id` | Get show and seat availability |
| POST | `/api/bookings` | Confirm booking (authenticated) |
| GET | `/api/bookings/mine` | Get signed-in customer's bookings |
| GET/POST | `/api/admin/movies` | List/add movies (admin) |
| PUT/DELETE | `/api/admin/movies/:id` | Update/hide movie (admin) |
| POST | `/api/admin/shows` | Create showtime (admin) |
| GET | `/api/admin/bookings` | View bookings (admin) |

## Training information

- **Project:** CineBook — Movie Ticket Booking System
- **Training organisation:** Sensation Software Solutions Pvt. Ltd.
- **Training period:** 22 June 2026 – 24 July 2026
- **Technology:** MERN Stack
- **Project type:** Individual training project

See [`TRAINING_LOG.md`](TRAINING_LOG.md) for a phase-wise summary of the project work, aligned with the schedule in the training report.

## Limitations and future improvements

- Payment is a pay-at-cinema demonstration flow; no live payment gateway is integrated.
- The supplied project is intended for learning and demonstration. Production deployment would require additional security hardening, monitoring, backups, HTTPS, rate limiting and privacy review.
- Potential extensions include a verified payment gateway, email/SMS booking notifications, downloadable tickets and deployment configuration.

## Acknowledgements

Developed as an individual MERN Stack training project with guidance during the training programme at Sensation Software Solutions Pvt. Ltd.

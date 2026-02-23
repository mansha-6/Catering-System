# Catering System

A full-stack catering management system with a modern React frontend and Express/Node.js backend. This project supports customer ordering, admin management, and integrates with cloud storage and authentication providers.

---

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Management & Admin](#management--admin)
- [Notes](#notes)

---

## Features
- Customer menu browsing and ordering
- Shopping cart with persistent state
- Order management for users and admins
- Admin dashboard for products and orders
- Authentication (user & admin)
- Cloud object storage integration
- Responsive UI with modern design

## Technologies Used
- **Frontend:** React, TypeScript, Zustand, Framer Motion, Wouter, Tailwind CSS, Radix UI, React Query
- **Backend:** Node.js, Express, Drizzle ORM, PostgreSQL, Firebase, Passport.js
- **Other:** Google Cloud Storage, Uppy, Vite, ws (WebSockets), Zod, Recharts

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL database
- Google Cloud Storage credentials (for object storage)
- Firebase project (for authentication)

### Installation
1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd Catering-System
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up environment variables:
   - Create a `.env` file in the root directory with the following:
     ```env
     DATABASE_URL=postgres://user:password@host:port/dbname
     PORT=5000
     GOOGLE_APPLICATION_CREDENTIALS=path/to/credentials.json
     FIREBASE_CONFIG=your_firebase_config_json
     NODE_ENV=development
     ```

## Running the Project

### Development
```sh
npm run dev
```
- Starts both the backend API and the frontend client (via Vite) on the same port (default: 5000).

### Production
```sh
npm run build
npm start
```
- Builds the project and serves the production build.

### Database Migrations
```sh
npm run db:push
```
- Pushes schema changes to the database using Drizzle ORM.

## Project Structure
```
client/         # React frontend
  src/
    components/ # UI components
    hooks/      # Custom React hooks
    lib/        # Client-side utilities
    pages/      # Page components
server/         # Express backend
  replit_integrations/ # Auth & storage integrations
  db.ts         # Database connection
  routes.ts     # API routes
  static.ts     # Static file serving
shared/         # Shared code (schema, models, routes)
```

## Management & Admin
- Admin features are accessible only to users with admin roles.
- Admins can manage products and orders via the dashboard.
- Role checks are enforced in both the client and API (`api.admin.check`).

## Notes
- State management uses Zustand for the cart and React Query for server state.
- Animations and transitions are handled by Framer Motion.
- Object uploads use Uppy and Google Cloud Storage.
- For more details, see `client/requirements.md` and code comments.

---

Feel free to contribute or open issues for improvements!

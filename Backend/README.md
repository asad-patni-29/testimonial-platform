# Backend API

A TypeScript Express backend for the testimonial platform. It powers authentication, testimonial submission, moderation workflows, and health checks with MongoDB persistence.

## Features

- JWT-based authentication and admin flow
- Public and protected testimonial endpoints
- Create, read, approve, reject, and delete testimonial actions
- Request validation and centralized error handling
- MongoDB access through Mongoose

## Tech stack

- Node.js and Express
- TypeScript
- MongoDB with Mongoose
- JWT and bcryptjs
- Helmet, CORS, Morgan, dotenv

## Prerequisites

- Node.js 16+ (18+ recommended)
- npm 8+
- A running MongoDB instance

## Setup

1. Change into the backend folder:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a local environment file:
   ```bash
   touch .env
   ```

   Add values such as:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/testimonial-platform
   JWT_SECRET=change-me
   JWT_EXPIRES_IN=7d
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=admin123
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The API will be available at http://localhost:5000.

## Scripts

- `npm run dev` – start the development server with hot reload
- `npm run build` – compile TypeScript to JavaScript
- `npm start` – run the built production server

## Main API routes

- `GET /api/health`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/testimonials/public`
- `GET /api/testimonials`
- `POST /api/testimonials`
- `PATCH /api/testimonials/:id/status`
- `PATCH /api/testimonials/:id/approve`
- `PATCH /api/testimonials/:id/reject`
- `DELETE /api/testimonials/:id`

## Project structure

```text
Backend/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── types/
│   └── utils/
├── package.json
└── tsconfig.json
```

## Notes

- The backend fails fast when required environment variables are missing.
- Make sure your MongoDB connection string points to a reachable database before starting the server.

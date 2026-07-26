# Client Application

A Vite + React + TypeScript frontend for the testimonial platform. It provides public browsing, testimonial submission, authentication, dashboard management, and an embeddable widget experience.

## Features

- Public wall and submission form experience
- Authentication screens and protected dashboard routes
- Redux Toolkit state management with persisted auth state
- Axios-based API middleware with JWT handling and refresh support
- Tailwind-based UI and reusable shared components
- Widget build pipeline for embeddable testimonials

## Tech stack

- React 19 and TypeScript
- Vite
- Redux Toolkit and React Router
- Axios, React Hook Form, React Toastify
- Tailwind CSS

## Prerequisites

- Node.js 16+ (18+ recommended)
- npm 8+

## Setup

1. Change into the client folder:
   ```bash
   cd Client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a local environment file:
   ```bash
   touch .env
   ```

   Add the backend URL:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at http://localhost:5173.

## Scripts

- `npm run dev` – start the Vite development server
- `npm run build` – build the main app for production
- `npm run build:widget` – build the embeddable widget bundle
- `npm run build:all` – run both production builds
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint

## Project structure

```text
Client/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── pages/
│   ├── middleware/
│   ├── router.tsx
│   └── main.tsx
├── package.json
├── vite.config.ts
└── vite.config.widget.ts
```

## Notes

- The frontend expects the backend to be running and reachable through `VITE_API_BASE_URL`.
- Widget assets are generated into the `dist-widget` and `public/widget` folders during the widget build.

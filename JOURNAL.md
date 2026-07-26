# JOURNAL.md — Decision Journal

This is being filled in while the project is still being built, not after the fact.

## 1. Prioritization

- Built the backend API and MongoDB Atlas database first so the core functionality was working.
- Added JWT authentication and the admin dashboard for managing testimonials.
- Implemented the public testimonial submission form and built the public testimonials page to display approved testimonials.
- Built the embeddable widget to display approved testimonials on external websites.
- Added pagination, improved the UI, refactored the code into reusable components, and deployed the application.

## 2. Key decisions

- **Decision:** Used MongoDB Atlas to store testimonials and company data.
- **Options:** PostgreSQL, Supabase.
- **Why:** It integrates well with the MERN stack, provides a flexible schema, and is easy to deploy and manage in the cloud.

- **Decision:** Used JWT authentication for the admin dashboard.
- **Options:** Use a simple static frontend login as allowed by the assignment.
- **Why:** I chose JWT because it provides proper backend authentication and secures admin routes and APIs.

- **Decision:** Split the code into smaller, reusable components and organized it into separate folders (pages, components).
- **Options:** Keep most of the UI and business logic in large page components.
- **Why:** Improved code readability, reduced duplication, made the codebase easier to maintain, and simplified adding new features.

- **Decision:** Split the project into a backend API and a frontend client rather than building everything in one app.
  - **Options:** Keep it monolithic, or separate the concerns.
  - **Why:** It made the API and UI easier to reason about and gave us a cleaner path for the widget integration later.

- **Decision:** Use TypeScript on both backend and frontend.
  - **Options:** JavaScript only, or TypeScript.
  - **Why:** The extra typing helped catch mistakes earlier and made refactors less painful while the app was still changing quickly.

## 3. Working with AI agents

### Tools and models used

- Used Claude for prompt creation, planning, and documentation.
- Used Kiro for code generation and implementation.

### How you split the work

- I first created the basic frontend and backend setup, initialized the projects, and installed the required npm packages and dependencies.
- I used Kiro to generate boilerplate code, API endpoints, React components, and repetitive implementation tasks.
- I integrated the generated code, customized it to fit the project requirements, fixed bugs, refactored it into reusable components, and tested the complete application manually.

### Your agent setup

- No custom instruction files, rules, or skills were used.

### My 3–5 most important prompts

1. **Project setup and backend architecture**
   - Prompt: Created the Express + TypeScript + MongoDB backend structure with configuration, middleware, environment variables, and project skeleton.
   - **Why it worked:** It generated a clean backend foundation that I could build on.

2. **Backend API implementation**
   - Prompt: Generated the Mongoose models, authentication, public testimonial APIs, moderation APIs, pagination, validation, and error handling step by step.
   - **Why it worked:** Breaking the backend into small prompts produced more accurate and maintainable code.

3. **Frontend application setup**
   - Prompt: Created the Vite + React + TypeScript application with Redux Toolkit, routing, Axios configuration, and project structure.
   - **Why it worked:** It established the core frontend architecture before implementing features.

4. **Frontend features**
   - Prompt: Generated the public submission form, login page, admin dashboard, public testimonials page, pagination, and embeddable widget one feature at a time.
   - **Why it worked:** Developing features incrementally made debugging and integration easier.

5. **UI refinement and code organization**
   - Prompt: Refactored large components into smaller reusable components and improved the UI with loading, empty, and error states.
   - **Why it worked:** The code became easier to read, maintain, and extend.

### At least one time AI was wrong

- AI generated API logic that didn't match my database schema. I updated the backend and frontend to match the actual schema and fixed the issues.

### Something you rejected

- I rejected some generated UI components because they were too large and rewrote them into smaller, reusable components for better readability and maintainability.

## 4. Verification

- Tested all backend APIs using Postman to verify requests, responses, and error handling.
- Verified JWT authentication by logging in and accessing protected admin routes.
- Checked validation on the public testimonial submission form, including required fields and invalid input.
- Manually tested the complete flow: submit a testimonial → review it in the admin dashboard → approve/reject/delete → confirm approved testimonials appear on the public page and widget.
- Verified pagination in the admin dashboard with multiple testimonials.
- Tested the application locally and after deployment to ensure the frontend and backend worked correctly.

## 5. If I had 5 more hours

- Implement photo upload for testimonials by allowing users to select an image file, uploading it to Cloudinary, and storing the returned image URL in the backend/database.
- Implement **search** functionality in the dashboard to quickly find testimonials.

- Add **advanced filters** (status, company, date, rating, etc.) for easier testimonial management.

- Implement **Change Password** functionality for admin users.

- Add a **Forgot Password** flow with secure password reset via email.

- Improve dashboard UI/UX with better loading states, pagination, and responsive refinements.

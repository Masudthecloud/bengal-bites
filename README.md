# Bengal Bites Catering - Next.js 14 Full-Stack App

This is a full-stack catering management application for Bengal Bites, built with Next.js 14, TypeScript, Tailwind CSS, Prisma ORM, and SQLite.

## Features
- Dashboard with KPIs (orders, revenue, expenses, profit)
- Order management (CRUD)
- Menu item management
- Expense tracking
- Reporting with CSV export
- Toast notifications for user feedback
- Responsive design

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM (SQLite by default, PostgreSQL optional)
- Zod for form validation

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Set up the database:**
   ```bash
   npx prisma migrate dev --name init
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Switch to PostgreSQL:**
   - Update `DATABASE_URL` in `.env`
   - Run `npx prisma migrate dev`

## Folder Structure
```
src/
  app/         # Next.js pages & API routes
  components/  # Reusable UI components
  lib/         # Utilities & db client
prisma/        # Prisma schema & migrations
```

## Environment Variables
- `.env` for database connection

## Notes
- All forms use Zod for validation
- Toast notifications for feedback
- Responsive and modern UI

---
For any issues, please contact the developer.

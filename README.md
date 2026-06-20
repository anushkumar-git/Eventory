# Eventory

Eventory is a polished event management app built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and MongoDB.

## Features

- Animated landing page with a premium editorial-style layout
- MongoDB-backed event data and RSVP storage
- API routes for creating events and RSVPs
- Responsive UI with filters, metrics, and fast interaction states

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create an environment file:

   ```bash
   copy .env.example .env.local
   ```

3. Set `MONGODB_URI` in `.env.local` with your real MongoDB Atlas connection string.

4. Run the app:

   ```bash
   npm run dev
   ```

## MongoDB

The app falls back to sample event data when `MONGODB_URI` is missing, but event creation and RSVP saving require a MongoDB connection.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production server

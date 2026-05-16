# Habit Tracker Backend

This backend is built with Node.js, Express.js, and MongoDB using Mongoose. It provides CRUD APIs for a Habit Tracker app.

## Folder structure

- `backend/package.json` - backend dependencies and scripts
- `backend/server.js` - Express server entry point
- `backend/config/db.js` - MongoDB connection logic
- `backend/models/Habit.js` - Mongoose habit model
- `backend/controllers/habitController.js` - habit request handlers
- `backend/routes/habitRoutes.js` - habit API routes
- `backend/middleware/errorMiddleware.js` - error handling middleware
- `backend/.env.example` - example environment variables

## Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your MongoDB URI:
   ```bash
   copy .env.example .env
   ```
4. Start the server in development mode:
   ```bash
   npm run dev
   ```

The server runs on port `5000` by default.

## API routes

- `GET /api/habits` - Get all habits
- `POST /api/habits` - Add a new habit
- `PUT /api/habits/:id` - Update a habit name or history
- `DELETE /api/habits/:id` - Delete a habit
- `PUT /api/habits/:id/complete` - Toggle today's completion for a habit

## Environment variables

Use the `.env.example` template to set:

- `MONGODB_URI` - MongoDB connection string
- `PORT` - server port (`5000`)
- `NODE_ENV` - environment mode

## Connect the backend with React frontend

1. Make sure the backend is running on `http://localhost:5000`.
2. In the React app, use fetch or Axios to call the API endpoints.

Example using `fetch`:

```js
// Get all habits
const response = await fetch('http://localhost:5000/api/habits');
const habits = await response.json();

// Add a habit
await fetch('http://localhost:5000/api/habits', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Read for 20 minutes' }),
});

// Mark habit completed
await fetch(`http://localhost:5000/api/habits/${habitId}/complete`, {
  method: 'PUT',
});
```

3. Update your React state when API calls succeed so the UI stays in sync.

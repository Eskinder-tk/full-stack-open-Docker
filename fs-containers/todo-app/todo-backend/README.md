# Express application

Install dependencies with `npm install`

Run with `npm start`

Or in development mode with `npm run dev`

# Visit counter

When running the server, visit http://localhost:3000 to see visit counter, or give environment variable `PORT` to change the port.

# MongoDB

The application has /todos crud which requires a MongoDB. Set `MONGO_URL` in the environment or in a local `.env` file before starting the backend. The npm start and dev scripts load `.env` automatically.

# Redis

Pass connection url with env `REDIS_URL`
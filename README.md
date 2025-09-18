# Auth-System

A minimal Node.js authentication example using Express and a lightweight file-based model layer. This project demonstrates how to structure controllers, routes and models for a simple register/login flow. It's intended for learning and local experimentation only.

## Features

- User registration (stores user data via `register-model.js`)
- User login (validates credentials via `login-model.js`)
- Simple routes and controller separation

## Project structure

- `.env` — environment variables (not committed)
- `index.js` — app entry point and server setup
- `package.json` — project manifest and dependencies
- `controllers/` — request handlers
  - `register-controller.js`
  - `login-controller.js`
- `models/` — data access and DB setup
  - `db.js`
  - `register-model.js`
  - `login-model.js`
- `routes/` — route definitions
  - `register.js`
  - `login.js`

## Requirements

- Node.js 14+ (tested on Node 16/18)
- npm (comes with Node)

## Setup

1. Install dependencies:

```powershell
cd Auth-System
npm install
```

2. Create a `.env` file at the project root and set any required environment variables. Example:

```text
# .env example
PORT=3000
JWT_SECRET=your_secret_here
```

3. Start the server:

```powershell
npm start
# or for development with nodemon (if installed): npx nodemon index.js
```

The server listens on the port configured in `.env` (default 3000). Visit `http://localhost:3000` (or the API endpoints) to interact.

## API Endpoints

- POST `/register` — Register a new user
  - Body: `{ "username": "...", "password": "..." }`
  - Response: success or error message

- POST `/login` — Authenticate a user
  - Body: `{ "username": "...", "password": "..." }`
  - Response: authentication result (optionally a token if implemented)

Open the corresponding route files under `routes/` and the controllers in `controllers/` to change request/response details.

## Security notes

- This project is an example and not production-ready. Ensure to:
  - Hash passwords (use bcrypt) before storage
  - Add input validation and sanitization
  - Use HTTPS and secure cookies/tokens in production

## Author

Author: BeterMain

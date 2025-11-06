# Evaluation App - Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

```bash
npm install
```

## Running the Application

### 1. Start the Demo Backend Server

The backend uses `json-server` to mock a REST API with `db.json`:

```bash
npm run server
```

- Backend runs on: `http://localhost:8080`
- API endpoints based on your `db.json` structure

### 2. Start the Frontend Development Server

In a new terminal window:

```bash
npm start
```

- Frontend runs on: `http://localhost:3000`
- Opens automatically in your browser
- Hot-reload enabled for development

### 3. Run the SSE (Server-Sent Events) Test Server

Create a file `server.js` in your project root:

Run the SSE server in a third terminal:

```bash
node server.js
```

- SSE server runs on: `http://localhost:3001`
- Test endpoint: `http://localhost:3001/result`

## Building for Production

```bash
npm run build
```

- Creates optimized production build in `build/` folder
- Ready to deploy to static hosting services
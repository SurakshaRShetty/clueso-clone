# Clueso.io Clone – Full Stack Assignment

## Overview

This project is a functional clone of **Clueso.io**, built as part of a technical assignment to demonstrate full-stack development skills, product understanding, and system design.
The goal of this project is **not pixel-perfect UI replication**, but to accurately reproduce Clueso's core workflows, data flow, and user experience using a clean and scalable architecture.

---

## Product Understanding

Clueso is a product that helps teams collect feedback, analyze user sentiment, and generate actionable insights.

This clone recreates the essential experience:

- User onboarding & authentication
- Secure dashboard access
- Feedback collection workflow
- AI-powered insights (mocked)
- End-to-end frontend ↔ backend communication

---

## Features Implemented

### 1. User Onboarding & Authentication

- User signup and login
- JWT-based authentication
- Session persistence using localStorage
- Protected routes via middleware
- Logout functionality

### 2. Dashboard Experience

- Dashboard accessible only after authentication
- Centralized interface for feedback and insights
- Persistent login on page refresh

### 3. Feedback Collection Flow

- Users can submit feedback from the dashboard
- Feedback sent to backend through secure APIs
- Backend validates authentication before processing

### 4. AI-Powered Insights (Mocked)

- Dashboard displays AI-style insights summarizing feedback
- Implementation is mocked to demonstrate integration points
- Easily replaceable with real AI services

### 5. Data Management

- User and feedback data handled via Prisma ORM
- SQLite database used for local development
- Clear separation of concerns between routes, middleware, and services

### 6. System Communication

- RESTful APIs for all operations
- Authorization headers used for protected endpoints
- Proper error handling for invalid requests

---

## Tech Stack

### Frontend

- React (Vite)
- JavaScript
- Fetch API
- localStorage

### Backend

- Node.js
- Express.js
- Prisma ORM
- SQLite
- JWT Authentication

---

## Project Structure

```text
clueso-clone/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── feedbackRoutes.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── dev.db
│   └── package.json
│
└── README.md
```

---

## Setup & Installation

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd clueso-clone
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs at: **http://localhost:5000**

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## Authentication Flow

1. User signs up
2. User logs in
3. Backend returns a JWT token
4. Token is stored in localStorage
5. Dashboard access is granted
6. Token persists across page refresh
7. Logout removes the token and redirects to login

This mirrors real-world SaaS authentication behavior.

---

## API Endpoints

### Authentication

```
POST /api/auth/signup
POST /api/auth/login
```

### Feedback

```
POST /api/feedback
GET  /api/feedback/secure
```

Protected routes require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## AI Insights (Mock Implementation)

AI insights are currently mocked to simulate Clueso's feedback summarization feature.

This allows easy future integration with:

- OpenAI API
- Any LLM-based summarization service

Mocking was chosen to focus on architecture and system integration, not third-party dependencies.

---

## Design Decisions & Assumptions

- Feature parity prioritized over pixel-perfect UI
- SQLite chosen for simplicity and portability
- Browser extension intentionally excluded (out of scope)
- Clean separation of concerns
- Architecture designed for future scalability

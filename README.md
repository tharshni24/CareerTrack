# CareerTrack – Job Application Management System

A MERN stack application that helps students and job seekers track job applications, interview dates, job descriptions and statuses in one place.

Developed by Devatharshni for the Frigga Cloud Labs Software Developer Intern assessment.

## Problem statement

People who apply to many companies find it hard to keep track of where they applied, when their interviews are and what the status of each application is.

## Features

- Dashboard with totals for each status and the five most recent applications
- Add, view, edit and delete applications, with confirmation before deleting
- Statuses: Applied, Assessment, Interview, Selected, Rejected
- Search by company or role, filter by status, sort by application date
- Validation in both the browser and the database model
- Loading, empty and error states, and a responsive layout

## Technologies

- Frontend: React, Vite, JavaScript, CSS, React Router, Axios
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Tools: VS Code, Postman, Git, GitHub

## Architecture

React (port 5173) → Axios → Express routes → controllers → Mongoose model → MongoDB

## Folder structure

```
backend/
  config/  controllers/  middleware/  models/  routes/  utils/  server.js
frontend/
  src/
    components/  hooks/  pages/  services/  styles/  utils/
screenshots/
```

## Installation

You need Node.js (LTS), Git and MongoDB (local server or Atlas).

```
git clone <repository-url>
cd CareerTrack
```

### Backend

```
cd backend
npm install
copy .env.example .env
npm run dev
```

The API runs at `http://localhost:5000`.

### Frontend (second terminal)

```
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`. On macOS or Linux, use `cp` instead of `copy`.

## Environment variables

| File | Variable | Example |
|---|---|---|
| `backend/.env` | `PORT` | `5000` |
| `backend/.env` | `MONGODB_URI` | `mongodb://127.0.0.1:27017/careertrack` |
| `backend/.env` | `CLIENT_URL` | `http://localhost:5173` |
| `frontend/.env` | `VITE_API_URL` | `http://localhost:5000/api` |

## API

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | `/api/applications?search=&status=&sort=` | List applications (`sort`: `newest` or `oldest`) | 200 |
| GET | `/api/applications/stats` | Dashboard statistics | 200 |
| GET | `/api/applications/:id` | One application | 200 |
| POST | `/api/applications` | Create | 201 |
| PUT | `/api/applications/:id` | Update | 200 |
| DELETE | `/api/applications/:id` | Delete | 200 |

Invalid input returns 400, a missing record returns 404 and unexpected errors return 500.

Request body for POST:

```json
{
  "companyName": "Frigga Cloud Labs",
  "jobRole": "Software Developer Intern",
  "status": "Applied",
  "recruiterEmail": "hr@example.com",
  "jobLink": "https://example.com/careers"
}
```

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.jpg)

### Applications
![Applications](screenshots/applications.jpg)

### Add application
![Add application](screenshots/addApplication.jpg)

### Validation
![Validation messages](screenshots/validation.jpg)

### Mobile view
![Mobile view](screenshots/mobile-view.jpg)

## Testing

Testing is manual.

- API (Postman): create, list, fetch, update, delete, search, filter, statistics, empty body, invalid email and invalid ID.
- Browser: form validation, search, filter, edit, delete confirmation, dashboard counts and mobile width.

## AI assistance

The project code was generated with help from Claude (an AI assistant). I set up the environment and database, ran the application and tested it.

## Known limitations

- No login, so it is meant for a single user
- No pagination
- No automated tests
- On small screens the table scrolls sideways

## Future improvements

- User accounts and authentication
- Pagination
- Interview reminders
- Automated tests
- Resume attachments

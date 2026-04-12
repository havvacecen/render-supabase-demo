# Personnel Records App (React + Express + Supabase + Render)

## Overview

This project is a lightweight full-stack web application for creating personnel records.

It includes:
- a React frontend for form-based data entry
- an Express backend API
- a Supabase database for storage
- Render deployment for hosting the backend service

The app demonstrates a complete flow from user input to API processing and database persistence.

---

## Architecture

```text
React Client
    ↓
Express API
    ↓
Supabase Database
    ↓
Render Deployment
```

---

## Tech Stack

- React
- Vite
- Express
- Supabase
- Render
- Node.js

---

## Features

- Create personnel records through a web form
- Validate required fields before insertion
- Send data from frontend to backend API
- Store personnel data in Supabase
- Deploy backend service on Render

---

## Project Structure

```text
render-supabase-demo/
├── client/
│   ├── public/
│   └── src/
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
├── .gitignore
└── package.json
```

---

## API

### Health Check
`GET /`

Response:
```json
{
  "ok": true,
  "message": "API ayakta"
}
```

### Create Personnel Record
`POST /api/personnel`

Request body:
```json
{
  "fullName": "John Smith",
  "birthDate": "1995-08-14"
}
```

Success response:
```json
{
  "ok": true,
  "message": "Kayıt oluşturuldu",
  "data": []
}
```

---

## Why This Matters

This project demonstrates practical full-stack development skills across:

- frontend form handling
- backend API development
- managed database integration
- cloud deployment

It shows how a simple business workflow can be implemented end to end using modern web tooling.

---

## Deployment Notes

- The backend service was deployed on Render
- Supabase was used as the managed database
- Environment variables were used for database connection settings

---

## Future Improvements

- Add a personnel listing page
- Add update and delete operations
- Replace local API URLs with environment-based frontend configuration
- Improve UI styling and validation feedback

---

## Author

Built as a practice project for full-stack development, API integration, and cloud deployment.

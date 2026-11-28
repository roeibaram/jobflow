# Jobflow

I built Jobflow to keep my job search details in one place.

It tracks applications, recruiter details, status, follow-up dates, and notes.

## Features

- add a job application with company, role, link, applied date, status, and notes
- save recruiter and outreach details on the same record
- edit and delete applications
- filter applications by status
- search by company, role, recruiter, or notes
- set a next step and follow-up date
- see overdue and upcoming follow-ups in a reminder panel
- view quick stats for total applications, interviews, offers, and follow-ups
- export all tracked applications, including recruiter details, to CSV

## Current state

You can add, edit, and delete applications, and the backend saves them to a local JSON file. This is still an early version: there is no login or database yet. The current tests cover CSV export.

## Stack

Frontend:
- React
- Vite
- CSS with BEM-style class naming

Backend:
- Node.js
- Express

Storage:
- JSON file

## Data model

Each application record keeps the job details and outreach details together so the dashboard matches a real job-search workflow.

Main fields:

- company name
- role title
- application link
- date applied
- status
- recruiter name and email
- outreach date and method
- response status
- next step and follow-up date
- notes

The backend stores records in a local JSON file. I kept the API and storage code separate so I can change how data is stored later.

## Running locally

From the project folder, run:

```bash
npm install
npm run dev
```

App: [http://localhost:5173](http://localhost:5173)
API: [http://localhost:5001](http://localhost:5001)

Run the client tests with:

```bash
npm run test --prefix client
```

## Deployment note

Local development works without any extra setup because Vite proxies `/api` requests to the Express server.

If you deploy the frontend and backend separately, add a `client/.env` file with:

```bash
VITE_API_URL=https://your-api-url.com
```

Copy [`client/.env.example`](client/.env.example) to `client/.env` and add your API URL.

## API routes

- `GET /api/health`
- `GET /api/applications`
- `POST /api/applications`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

## Ideas for later

- Add login so each person has their own tracker.
- Move the data from a JSON file to MongoDB.
- Add tests for the API routes.

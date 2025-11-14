# LeadBlocks Mini Dashboard (Frontend)

React + TypeScript + Tailwind + React Router frontend for the Leads mini dashboard.

## Features

- Overview table of leads (Name, Company, Email, Status)
- Filter by status (All / Active / Inactive)
- Add Lead page
- Edit Lead page
- Basic navigation with a top bar in a LeadBlocks-style theme

This expects the backend API to be available at `http://localhost:4000` with these endpoints:

- `GET /leads`
- `POST /leads`
- `PUT /leads/:id`

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

Make sure your backend is running on port 4000.
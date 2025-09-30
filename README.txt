
DERA3_BAYEZ_FinalBuild_2025 - Online-ready
Files:
- frontend/  (static Arabic UI demo: index.html, dashboard.html, style.css, app.js, firebase.js)
- backend/   (Node.js + Express demo API)
- template.sql (suggested PostgreSQL schema)
- README.txt (this file)
- .env.example (backend/.env.example)

Quick local demo:
1) Frontend: open frontend/index.html in a browser
2) Backend: cd backend && npm install && node server.js
   - API at http://localhost:3000 (GET /api/users, POST /api/users, POST /api/invoices)

Deploy to Railway:
- Create Railway account, create new project, connect to GitHub repo or upload this folder.
- Set environment variables (DATABASE_URL, JWT_SECRET)
- Railway will build and run the backend (Node.js) and give you a URL.

Notes:
- This package is a full scaffold. For production, replace in-memory demo stores with PostgreSQL and add authentication.
- firebase.js is a placeholder if you prefer Firebase auth/database.

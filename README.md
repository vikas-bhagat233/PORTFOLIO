# Vikas Bhagat — Futuristic 3D Developer Portfolio

Converted to pure **HTML, CSS, and JavaScript** (`public/`) paired with a production-ready **Node.js + Express + Mongoose (MongoDB Atlas)** backend for the contact form.

## Project Structure

```text
PORTFOLIO/
├── public/
│   ├── index.html          # Pure semantic HTML5 portfolio
│   ├── css/style.css       # Responsive CSS3 (glassmorphism, neon glow, 3D card, modals)
│   └── js/main.js          # Vanilla JS (particle canvas, scroll-spy, filters, modals, API fetch)
├── config/db.js            # MongoDB Atlas connection manager (Mongoose v8)
├── models/Message.js       # Mongoose schema for contact_messages collection
├── routes/contact.js       # POST /api/contact (rate-limited) & GET /api/messages (API key)
├── scripts/test-db.js      # MongoDB Atlas connection diagnostic script
├── server.js               # Express server serving public/ and /api/*
├── .env                    # Add your MongoDB Atlas connection string here
└── .env.example            # Template environment file
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your MongoDB Atlas connection string in `.env`:**
   ```env
   MONGODB_URI=mongodb+srv://<db_username>:<db_password>@<cluster-url>/portfolio_db?retryWrites=true&w=majority
   ```
   > **Tips for Atlas:**
   > - If your password has special characters (`@`, `#`, `:`, `/`, `%`, `?`), URL-encode them (e.g., `@` -> `%40`).
   > - In MongoDB Atlas **Network Access**, allow your IP address (or `0.0.0.0/0` for cloud deployments).
   > - In **Database Access**, ensure your DB user has `readWrite` permissions.

3. **Verify your MongoDB Atlas connection:**
   ```bash
   npm run test:db
   ```

4. **Start the portfolio server:**
   ```bash
   npm start
   ```
   Open **http://localhost:5000** in your browser.
   - Health & live Atlas status: **http://localhost:5000/api/health**
   - Contact form endpoint: `POST http://localhost:5000/api/contact`

## Production Deployment (Render + MongoDB Atlas)

The Express server hosts both the website and its API, so deploy it as one Node.js web service. Contact form messages are saved to the `contact_messages` collection in MongoDB Atlas; the app does not send email notifications.

1. Push this project to a GitHub repository. Do not commit `.env`; it is ignored by Git.
2. In MongoDB Atlas, create a database user with read/write access and allow the hosting provider to connect under **Network Access**. Atlas `0.0.0.0/0` allows connections from any IP; use it only with a strong database password and database-user permissions limited to this app's database.
3. In Render, create a **Web Service** from that repository:
   - Build command: `npm install`
   - Start command: `npm start`
   - Health check path: `/api/health`
4. Add these environment variables in Render (never put their values in source code):
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your real Atlas connection string, with the database name included
   - `ADMIN_API_KEY` = a long, unique random secret
   - Do not set `PORT`; Render supplies it. `ALLOWED_ORIGINS` can remain unset because the site and API use the same origin.
5. Deploy and wait for `/api/health` to return HTTP 200 with `database.state` set to `connected`. A missing or unreachable database now prevents a production server from starting, and the health check returns HTTP 503 when the database is disconnected.
6. Open the deployed site, submit a test message, then verify it appears in Atlas **Database → Browse Collections → `contact_messages`**. You can also read recent messages through `GET /api/messages` using the `x-admin-key` header set to your `ADMIN_API_KEY`; keep that key private.

Use a paid always-on web-service plan if you need to avoid free-tier sleep/cold starts. A custom domain and HTTPS can be configured from the hosting provider after the first deployment.

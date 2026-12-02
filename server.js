require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { connectDB, disconnectDB, getDBStatus } = require('./config/db');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 5000;

// Security headers (configured to allow portfolio Unsplash images & Google Fonts)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https://images.unsplash.com'],
        connectSrc: ["'self'", 'http://localhost:*', 'http://127.0.0.1:*']
      }
    }
  })
);

// CORS configuration (supports both Express-hosted and Live Server previews)
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin requests, curl/Postman, or local file:// previews
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS policy.`));
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'x-admin-key']
  })
);

// Parse JSON payloads with strict size limit
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true, limit: '20kb' }));

// Health check endpoint (shows live MongoDB Atlas connection state)
app.get('/api/health', (req, res) => {
  const db = getDBStatus();
  const ready = db.state === 'connected';
  res.status(ready ? 200 : 503).json({
    status: ready ? 'ok' : 'unavailable',
    uptimeSeconds: Math.floor(process.uptime()),
    database: {
      provider: 'MongoDB Atlas',
      state: db.state,
      configured: db.configured,
      dbName: db.dbName
    }
  });
});

// API routes
app.use('/api', contactRoutes);

// Serve static HTML/CSS/JS frontend from public/
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// Fallback route for frontend
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ success: false, error: 'API endpoint not found.' });
  }
  return res.sendFile(path.join(publicDir, 'index.html'), (err) => {
    if (err) next(err);
  });
});

// Centralized error handler
app.use((err, req, res, _next) => {
  console.error('[Server Error]', err.message);
  const status = err.status || (err.message.includes('CORS') ? 403 : 500);
  res.status(status).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
  });
});

// Start server and initiate MongoDB Atlas connection
async function startServer() {
  const db = await connectDB();
  if (process.env.NODE_ENV === 'production' && !db.connected) {
    throw new Error('MongoDB Atlas must be connected before starting in production.');
  }

  const server = app.listen(PORT, () => {
    console.log(`[Server] Portfolio running at http://localhost:${PORT}`);
    console.log(`[Server] Health check at http://localhost:${PORT}/api/health`);
  });

  const gracefulShutdown = async (signal) => {
    console.log(`\n[Server] Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
}

startServer().catch((error) => {
  console.error('[Server] Startup failed:', error.message);
  process.exit(1);
});

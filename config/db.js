const mongoose = require('mongoose');

mongoose.set('strictQuery', true);

const PLACEHOLDER_PATTERNS = [
  '<db_username>',
  '<db_password>',
  '<cluster-url>',
  '<username>',
  '<password>',
  '<cluster>',
  'your-mongodb-uri'
];

let listenersAttached = false;

/**
 * Checks whether a MongoDB URI is missing or still contains template placeholders.
 * @param {string | undefined} uri
 * @returns {boolean}
 */
function isPlaceholderUri(uri) {
  if (!uri || typeof uri !== 'string' || !uri.trim()) {
    return true;
  }
  const normalized = uri.trim().toLowerCase();
  return PLACEHOLDER_PATTERNS.some((pattern) => normalized.includes(pattern));
}

/**
 * Validates that a MongoDB URI starts with mongodb:// or mongodb+srv://
 * @param {string} uri
 * @returns {boolean}
 */
function isValidMongoScheme(uri) {
  return /^mongodb(\+srv)?:\/\/.+/.test(uri.trim());
}

/**
 * Maps Mongoose readyState numeric codes to human-readable status strings.
 * @returns {{ state: string, readyState: number, configured: boolean, host: string | null, dbName: string | null }}
 */
function getDBStatus() {
  const uri = process.env.MONGODB_URI;
  const configured = !isPlaceholderUri(uri) && isValidMongoScheme(uri);
  const readyState = mongoose.connection.readyState;

  const states = {
    0: configured ? 'disconnected' : 'not_configured',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };

  return {
    state: states[readyState] || 'unknown',
    readyState,
    configured,
    host: readyState === 1 ? mongoose.connection.host : null,
    dbName: readyState === 1 ? mongoose.connection.name : null
  };
}

/**
 * Connects to MongoDB Atlas using MONGODB_URI from environment variables.
 * Fails gracefully when MONGODB_URI has not been configured yet so the
 * portfolio frontend can still be previewed before adding the connection string.
 */
async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (isPlaceholderUri(uri)) {
    console.warn(
      '[MongoDB Atlas] MONGODB_URI is not configured yet. Update .env with your Atlas connection string and restart the server.'
    );
    return { connected: false, reason: 'not_configured' };
  }

  if (!isValidMongoScheme(uri)) {
    console.error(
      '[MongoDB Atlas] Invalid MONGODB_URI format. It must start with "mongodb+srv://" or "mongodb://".'
    );
    return { connected: false, reason: 'invalid_uri' };
  }

  if (!listenersAttached) {
    mongoose.connection.on('connected', () => {
      console.log(
        `[MongoDB Atlas] Connected to host "${mongoose.connection.host}" (database: "${mongoose.connection.name}")`
      );
    });

    mongoose.connection.on('error', (err) => {
      console.error('[MongoDB Atlas] Runtime connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[MongoDB Atlas] Disconnected from cluster.');
    });

    listenersAttached = true;
  }

  try {
    await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10
    });

    return { connected: true, reason: 'ok' };
  } catch (error) {
    console.error('[MongoDB Atlas] Initial connection failed:', error.message);
    console.error(
      '[MongoDB Atlas] Check your username/password (URL-encode special characters), cluster URL, and Atlas Network Access IP whitelist.'
    );
    return { connected: false, reason: 'connection_failed', error: error.message };
  }
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
}

module.exports = {
  connectDB,
  disconnectDB,
  getDBStatus,
  isPlaceholderUri,
  isValidMongoScheme
};

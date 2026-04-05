// middleware/logger.js
// Logs the HTTP method, URL, and timestamp for every incoming request

/**
 * Logger middleware — attaches to every route via app.use()
 * Example output: [2024-01-15T10:30:00.000Z] GET /api/items
 */
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

module.exports = logger;

// index.js
// Application entry point.
// Responsible only for wiring middleware, routes, and starting the server.
// No business logic lives here.

const express = require("express");
const logger = require("./middleware/logger");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
const PORT = 3180;

// ── Global Middleware ──────────────────────────────────────────────────────────
app.use(express.json());   // Parse incoming JSON request bodies
app.use(logger);           // Log every request: method + URL

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api/items", itemRoutes);

// ── Health Check ──────────────────────────────────────────────────────────────
// GET /api/health → quick liveness probe
app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Insider API is running" });
});

// ── 404 Handler ───────────────────────────────────────────────────────────────
// Catches any request that didn't match a defined route
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

// ── Global Error Handler ──────────────────────────────────────────────────────
// Catches any unhandled errors passed via next(err)
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  res.status(500).json({ success: false, message: "Internal server error", error: err.message });
});

// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Insider API running at http://localhost:${PORT}/api`);
  console.log(`📦 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;

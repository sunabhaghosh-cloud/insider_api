// routes/itemRoutes.js
// Defines all routes for the /api/items resource.
// Routes are thin — they delegate all logic to controllers.

const express = require("express");
const router = express.Router();

const {
  getAllItems,
  createItem,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");

// GET    /api/items         → Retrieve all items (supports ?title= query param)
// POST   /api/items         → Create a new item
// PUT    /api/items/:id     → Update an item by ID
// DELETE /api/items/:id     → Delete an item by ID

router.get("/", getAllItems);
router.post("/", createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

module.exports = router;

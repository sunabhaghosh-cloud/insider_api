// controllers/itemController.js
// Contains all business logic for item CRUD operations.
// Controllers are kept clean — no route definitions here.

const { readData, writeData } = require("../utils/fileHandler");

// ─────────────────────────────────────────────
// GET /api/items
// Returns all items, with optional ?title= filter
// Example: GET /api/items?title=laptop
// ─────────────────────────────────────────────
const getAllItems = async (req, res) => {
  try {
    const { items } = await readData();
    const { title } = req.query;

    if (title) {
      // Case-insensitive partial match on title
      const filtered = items.filter((item) =>
        item.title.toLowerCase().includes(title.toLowerCase())
      );
      return res.status(200).json({ success: true, count: filtered.length, data: filtered });
    }

    return res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to retrieve items", error: error.message });
  }
};

// ─────────────────────────────────────────────
// POST /api/items
// Creates a new item
// Body: { title: string, description?: string }
// Example: POST /api/items  { "title": "Node.js Book", "description": "A great read" }
// ─────────────────────────────────────────────
const createItem = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validate required field
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ success: false, message: "Validation error: 'title' is required and must be a non-empty string" });
    }

    const data = await readData();

    const newItem = {
      id: Date.now(),
      title: title.trim(),
      description: description ? description.trim() : "",
      createdAt: new Date().toISOString(),
    };

    data.items.push(newItem);
    await writeData(data);

    return res.status(201).json({ success: true, message: "Item created successfully", data: newItem });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to create item", error: error.message });
  }
};

// ─────────────────────────────────────────────
// PUT /api/items/:id
// Updates an existing item by ID (partial update)
// Body: { title?: string, description?: string }
// Example: PUT /api/items/1705312200000  { "title": "Updated Title" }
// ─────────────────────────────────────────────
const updateItem = async (req, res) => {
  try {
    const itemId = Number(req.params.id);
    const { title, description } = req.body;

    const data = await readData();
    const itemIndex = data.items.findIndex((item) => item.id === itemId);

    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: `Item with id ${itemId} not found` });
    }

    // Only update fields that were provided
    if (title !== undefined) {
      if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({ success: false, message: "Validation error: 'title' must be a non-empty string" });
      }
      data.items[itemIndex].title = title.trim();
    }

    if (description !== undefined) {
      data.items[itemIndex].description = description.trim();
    }

    await writeData(data);

    return res.status(200).json({ success: true, message: "Item updated successfully", data: data.items[itemIndex] });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to update item", error: error.message });
  }
};

// ─────────────────────────────────────────────
// DELETE /api/items/:id
// Deletes an item by ID
// Example: DELETE /api/items/1705312200000
// ─────────────────────────────────────────────
const deleteItem = async (req, res) => {
  try {
    const itemId = Number(req.params.id);

    const data = await readData();
    const itemIndex = data.items.findIndex((item) => item.id === itemId);

    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: `Item with id ${itemId} not found` });
    }

    // Remove the item from the array
    data.items.splice(itemIndex, 1);
    await writeData(data);

    return res.status(200).json({ success: true, message: `Item with id ${itemId} deleted successfully` });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete item", error: error.message });
  }
};

module.exports = { getAllItems, createItem, updateItem, deleteItem };

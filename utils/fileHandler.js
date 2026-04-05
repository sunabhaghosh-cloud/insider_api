// utils/fileHandler.js
// Utility functions for reading and writing to data.json
// All operations are async to avoid blocking the event loop

const fs = require("fs").promises;
const path = require("path");

const DATA_FILE_PATH = path.join(__dirname, "../data.json");

/**
 * Reads and parses the data.json file.
 * @returns {Promise<Object>} Parsed JSON data object
 */
const readData = async () => {
  try {
    const rawData = await fs.readFile(DATA_FILE_PATH, "utf-8");
    return JSON.parse(rawData);
  } catch (error) {
    // If file is missing or corrupt, return a fresh structure
    if (error.code === "ENOENT" || error instanceof SyntaxError) {
      return { items: [] };
    }
    throw error;
  }
};

/**
 * Serializes and writes data to the data.json file.
 * @param {Object} data - The full data object to persist
 * @returns {Promise<void>}
 */
const writeData = async (data) => {
  try {
    const serialized = JSON.stringify(data, null, 2);
    await fs.writeFile(DATA_FILE_PATH, serialized, "utf-8");
  } catch (error) {
    throw new Error(`Failed to write data: ${error.message}`);
  }
};

module.exports = { readData, writeData };

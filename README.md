<img width="286" height="57" alt="Logo_Original" src="https://github.com/user-attachments/assets/d3a9191b-dd58-4b60-84a7-d7784848a2d0" />

# 🚀 Insider API — Backend Project

A clean and modular REST API built using **Node.js** and **Express.js**, designed to demonstrate strong backend fundamentals, structured architecture, and efficient data handling.

---

## 📌 Overview

This project implements a fully functional REST API for managing items, with support for CRUD operations, filtering, middleware usage, and modular folder structure.

> ⚡ Built as part of backend fundamentals practice with focus on clean code and scalability.

---

## 🛠️ Tech Stack

* **Node.js**
* **Express.js**
* **JSON File Storage (data.json)**

---

## 📁 Project Structure

```
insider_api/
│
├── controllers/       # Business logic
├── routes/            # API route definitions
├── middleware/        # Custom middleware (logger, validation)
├── utils/             # Utility functions (file handling)
│
├── data.json          # Local data storage
├── index.js           # Entry point
├── package.json
```

---

## ⚙️ Features Implemented

### ✅ Core Features

* Create an Express server
* REST API endpoints:

  * `GET /api/items` — Fetch all items
  * `POST /api/items` — Add new item
  * `DELETE /api/items/:id` — Delete item by ID

---

### 🌟 Bonus Features

* `PUT /api/items/:id` — Update item
* 🔍 Filtering by title:

  * `GET /api/items?title=keyword`
* 🧠 Middleware usage (logger & validation)
* 🧱 Clean modular architecture

---

## 📦 API Endpoints

### 🔹 Get All Items

```
GET /api/items
```

### 🔹 Filter Items

```
GET /api/items?title=test
```

### 🔹 Create Item

```
POST /api/items
```

**Body:**

```json
{
  "title": "Sample Item",
  "description": "This is a test item"
}
```

---

### 🔹 Update Item

```
PUT /api/items/:id
```

---

### 🔹 Delete Item

```
DELETE /api/items/:id
```

---

## 🧪 Testing

All endpoints were tested using:

* Postman / Thunder Client

---

## ▶️ How to Run Locally

```bash
# Install dependencies
npm install

# Start server
npm start
```

Server will run at:

```
http://localhost:3180
```

---

## ⚠️ Notes

* Data is stored in a local JSON file (`data.json`)
* Since no database is used, data persistence is limited to file storage

---

## 📈 Future Improvements

* Integrate MongoDB for persistent storage
* Add authentication (JWT)
* Implement pagination & sorting
* Deploy on cloud (Vercel / Render)

---

## 👨‍💻 Author

Developed by **Sunabha Ghosh**

---

## ⭐ Acknowledgement

This project was built to strengthen backend fundamentals and demonstrate clean API design.

---

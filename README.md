# Pasovit Clothing E-Commerce (MERN)

This is a ready-to-run MERN stack project for the **Clothing Brand E-Commerce Web App** task. fileciteturn0file0

## Features

- User registration & login with **bcrypt** and **JWT**
- Product catalog with:
  - Search by name/description
  - Filter by category, size, price range
  - Pagination (`?page=1&limit=10`)
- Shopping cart:
  - Per-user cart stored in MongoDB
  - Add/update/remove items with selected size
- Checkout & Orders:
  - Mock checkout (no real payments)
  - Orders saved in MongoDB with user reference, items, total price, and date
- Order confirmation email via **Nodemailer**

## How to Run (Backend + Frontend)

### 1. Backend

```bash
cd backend
cp .env.example .env   # update values as needed
npm install
npm run seed           # seed demo products (min 20)
npm run dev            # or: npm start
```

The backend will start on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` (Vite default).

Make sure `CLIENT_URL` in your backend `.env` matches the frontend URL.

## API Base URL

Update the frontend API base URL in `frontend/src/config.js` if you change ports/hosts.

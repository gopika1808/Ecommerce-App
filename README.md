# ShopEase — Full-Stack E-Commerce Web App

A complete MERN-stack (MongoDB, Express, React, Node.js) online store with a product
catalog, cart, checkout, JWT authentication, and role-based access (Admin / User).
Built as a learning project — feel free to fork, extend, and push to your own GitHub repo.

## Features

- **Product catalog** — browse, search by keyword, filter by category
- **Cart & checkout** — add to cart, adjust quantities, place orders with a shipping address
- **Authentication** — JWT-based register/login, passwords hashed with bcrypt
- **Role-based access** — `user` can shop and view their own orders; `admin` can manage
  products and all orders
- **REST API** — Express routes for auth, products, and orders, with protected/admin-only
  endpoints
- **MongoDB + Mongoose** — schemas for User, Product, and Order with stock validation on
  checkout (server re-checks price & stock — never trusts the client)
- **Seed script** — one command to populate demo products and an admin/user account

## Project Structure

```
ecommerce-app/
├── backend/                  # Express + MongoDB API
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # User, Product, Order (Mongoose schemas)
│   ├── middleware/             # JWT auth + admin-only guard
│   ├── controllers/            # Route logic (auth, products, orders)
│   ├── routes/                 # Express routers
│   ├── utils/generateToken.js
│   ├── seed/seedData.js       # Demo data seeder
│   ├── server.js              # App entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/                  # React (Vite) client
│   └── src/
│       ├── api/axios.js       # Axios instance with JWT interceptor
│       ├── context/           # AuthContext, CartContext (global state)
│       ├── components/        # Navbar, ProductCard, route guards
│       ├── pages/             # Home, ProductDetail, Cart, Checkout, Login, Register, Orders
│       └── pages/admin/       # AdminDashboard, ProductManage, OrderManage
│
└── README.md
```

## Tech Stack

| Layer       | Technology                                  |
|-------------|----------------------------------------------|
| Frontend    | React 18, React Router, Vite, Axios          |
| Backend     | Node.js, Express                             |
| Database    | MongoDB + Mongoose                           |
| Auth        | JSON Web Tokens (JWT), bcrypt password hashing |

> Want PostgreSQL or MySQL instead? The backend is structured so you'd only need to swap
> out the `models/` (rewrite as Sequelize or Prisma models) and `config/db.js` — the
> controllers/routes/middleware stay the same since they only call model methods.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A MongoDB database — either a [local install](https://www.mongodb.com/try/download/community)
  or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Clone & install

```bash
git clone <your-repo-url>
cd ecommerce-app

# Backend
cd backend
npm install

# Frontend (in a separate terminal)
cd ../frontend
npm install
```

### 2. Configure environment variables

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and set your `MONGO_URI` and a `JWT_SECRET` (any long random string).

### 3. Seed demo data (optional but recommended)

```bash
cd backend
npm run seed
```

This creates 6 demo products plus two accounts:

| Role  | Email             | Password |
|-------|-------------------|----------|
| Admin | admin@example.com | admin123 |
| User  | user@example.com  | user123  |

### 4. Run the app

In one terminal:
```bash
cd backend
npm run dev      # starts API on http://localhost:5000
```

In another terminal:
```bash
cd frontend
npm run dev      # starts React app on http://localhost:5173
```

Vite is pre-configured to proxy `/api` requests to `http://localhost:5000`, so the
frontend and backend just work together out of the box in development.

Visit **http://localhost:5173** in your browser.

## API Reference

| Method | Endpoint                  | Access        | Description                     |
|--------|----------------------------|---------------|----------------------------------|
| POST   | `/api/auth/register`       | Public        | Register a new user             |
| POST   | `/api/auth/login`          | Public        | Login, returns JWT              |
| GET    | `/api/auth/me`              | Private       | Get current logged-in user      |
| GET    | `/api/products`            | Public        | List products (`?keyword=&category=`) |
| GET    | `/api/products/:id`        | Public        | Get single product              |
| POST   | `/api/products`            | Admin         | Create product                  |
| PUT    | `/api/products/:id`        | Admin         | Update product                  |
| DELETE | `/api/products/:id`        | Admin         | Delete product                  |
| POST   | `/api/orders`               | Private       | Place an order (checkout)       |
| GET    | `/api/orders/myorders`     | Private       | Get logged-in user's orders     |
| GET    | `/api/orders/:id`           | Private       | Get a single order (owner/admin)|
| GET    | `/api/orders`               | Admin         | List all orders                 |
| PUT    | `/api/orders/:id/status`   | Admin         | Update order status             |

All private routes require an `Authorization: Bearer <token>` header.

## Pushing to GitHub

```bash
cd ecommerce-app
git init
git add .
git commit -m "Initial commit: full-stack e-commerce app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

The included `.gitignore` already excludes `node_modules/`, `.env`, and build output, so
your repo stays clean.

## Suggested Next Steps

- Add product image upload (e.g. Cloudinary or local multer storage) instead of URL-only images
- Add real payment integration (Stripe/PayPal) in place of the demo payment method field
- Add pagination to the product catalog
- Add unit/integration tests (Jest + Supertest for backend, React Testing Library for frontend)
- Deploy backend (Render/Railway) + frontend (Vercel/Netlify) + database (MongoDB Atlas)

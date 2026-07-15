# ShopMart - Amazon-like E-Commerce (MERN Stack)

**TCS Fullstack/MERN Development Task**

## Tech Stack
- **MongoDB** - Database
- **Express.js** - Backend framework
- **React.js** (Vite + Tailwind CSS) - Frontend
- **Node.js** - Runtime
- **Stripe** - Payment gateway

## Features
- ✅ User Authentication & Authorization (JWT)
- ✅ Product Listings with search, filtering (category/price/rating), and sorting
- ✅ Shopping Cart (add, update qty, remove)
- ✅ Wishlist functionality
- ✅ Order Management & Order Tracking
- ✅ Stripe Payment Integration (test mode)
- ✅ Admin Panel (products, orders, users, dashboard)
- ✅ Responsive design (mobile + desktop)
- ✅ Product Reviews & Ratings
- ✅ Animated hero banner with rotating slides

---

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas)
- Stripe account (for payments)

### 1. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your values:
#   MONGO_URI=mongodb://localhost:27017/amazonmern
#   JWT_SECRET=your_secret_key
#   STRIPE_SECRET_KEY=sk_test_xxxx
#   STRIPE_PUBLISHABLE_KEY=pk_test_xxxx

npm install
npm run seed      # Load sample products & users
npm run dev       # Start backend on port 5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev       # Start frontend on port 5173
```

Open http://localhost:5173

---

## Sample Login Credentials (after seeding)
| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin@example.com | admin123 |
| User  | john@example.com | john123 |

## Stripe Test Card
- Number: **4242 4242 4242 4242**
- Expiry: Any future date (e.g., 12/26)
- CVC: Any 3 digits (e.g., 123)

---

## Project Structure
```
amazon-mern/
├── backend/
│   ├── config/db.js
│   ├── controllers/      # Auth, Products, Cart, Orders, Wishlist, Payment
│   ├── middleware/        # JWT Auth, Error Handler
│   ├── models/            # User, Product, Order, Cart, Wishlist
│   ├── routes/            # API routes
│   ├── utils/seeder.js    # Sample data loader
│   └── server.js
└── frontend/
    └── src/
        ├── components/    # Navbar, Footer, ProductCard, StarRating
        ├── context/       # AuthContext, CartContext
        ├── pages/         # Home, Products, Detail, Cart, Checkout, Orders, Admin
        └── services/api.js
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/products | Get products (search/filter/sort) |
| GET | /api/products/:id | Get product |
| POST | /api/cart | Add to cart |
| GET | /api/orders/myorders | Get my orders |
| POST | /api/payment/create-payment-intent | Stripe payment |


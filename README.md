# eCommerce Backend Design

Full-stack eCommerce app — React (Vite + Tailwind) frontend with Express + MongoDB backend.

---

## Project Structure

```
ecommerce-backend-design/
├── client/              ← React frontend (Vite + Tailwind)
│   └── src/
│       ├── api/         ← Axios API calls
│       ├── components/  ← All React components
│       └── context/     ← AuthContext + CartContext
├── server/              ← Express backend
│   ├── config/db.js     ← MongoDB connection
│   ├── middleware/      ← JWT auth middleware
│   ├── models/          ← Mongoose models
│   ├── routes/          ← API routes
│   ├── seed.js          ← Sample data seeder
│   └── index.js         ← Server entry point
└── package.json         ← Root scripts (run both together)
```

---

## Setup

### 1. Clone and install dependencies

```bash
git clone <your-repo-url> ecommerce-backend-design
cd ecommerce-backend-design
npm run install:all
```

### 2. Configure the server environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and replace with your MongoDB Atlas URI:
```
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/ecommerce
JWT_SECRET=your_super_secret_key_here
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 3. Seed the database

```bash
npm run seed
```

This creates:
- **17 sample products** across all categories
- **Admin account:** admin@ecommerce.com / admin123
- **Test user:** user@ecommerce.com / user123

### 4. Configure the client environment

```bash
cd client
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 5. Run both servers

```bash
# From the root directory
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:5000

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/signup | Public | Register |
| POST | /api/auth/login | Public | Login → JWT |
| GET | /api/auth/me | Private | Get current user |
| PUT | /api/auth/profile | Private | Update profile |
| GET | /api/products | Public | List + search + filter + paginate |
| GET | /api/products/featured | Public | Featured products |
| GET | /api/products/:id | Public | Single product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Delete product |
| GET | /api/cart | Private | Get cart |
| POST | /api/cart | Private | Add to cart |
| PUT | /api/cart/:productId | Private | Update qty |
| DELETE | /api/cart/:productId | Private | Remove item |
| DELETE | /api/cart | Private | Clear cart |

### Query Parameters for GET /api/products

| Param | Example | Description |
|-------|---------|-------------|
| search | ?search=camera | Full-text search |
| category | ?category=electronics | Filter by category |
| page | ?page=2 | Pagination page |
| limit | ?limit=8 | Items per page |
| minPrice | ?minPrice=50 | Min price filter |
| maxPrice | ?maxPrice=500 | Max price filter |
| sortBy | ?sortBy=price_asc | Sort: createdAt, price_asc, price_desc, rating |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Tailwind CSS, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Dev | Vite, Nodemon, Concurrently |

---

## Deployment

### Backend → Render
1. Create a new Web Service on render.com
2. Connect GitHub repo, set root to `server/`
3. Build command: `npm install`
4. Start command: `node index.js`
5. Add environment variables from `.env`

### Frontend → Vercel
1. Import repo on vercel.com, set root to `client/`
2. Add environment variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
3. Deploy

### Database → MongoDB Atlas (Free Tier)
1. Create account at mongodb.com/atlas
2. Create a free M0 cluster
3. Add your IP to the allowlist (or 0.0.0.0/0 for all)
4. Get connection string → paste into `server/.env`

# AgriBrain

AgriBrain is a full-stack agriculture commerce platform that connects farmers and buyers in one modern workspace. Farmers can manage farms, publish crop products, and track orders. Buyers can browse fresh produce, compare listings, and manage purchases.

The project is built with a React + Vite frontend and a Node.js + Express + MongoDB backend.

## Features

- Farmer and buyer authentication
- Role-based dashboard experience
- Farmer farm portfolio management
- Product listing management
- Marketplace for buyers
- Order tracking
- Professional farmer-themed and buyer-themed UI
- Product image support
- AI-ready backend structure for crop advice, product descriptions, buyer assistance, and dashboard insights

## Tech Stack

**Frontend**

- React
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- Multer for uploads
- OpenAI SDK for AI features

## Project Structure

```txt
AgriBrain/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    uploads/
    server.js
    package.json

  frontend/
    src/
      assets/
      components/
      context/
      layouts/
      pages/
      routes/
      services/
    index.html
    package.json
    README.md

  docs/
    api-design.md
    architecture.md
    database-design.md
```

## Getting Started

### 1. Clone The Repository

```bash
git clone <your-github-repo-url>
cd AgriBrain
```

If your local project has the app inside a nested `AgriBrain` folder, move into that folder before running the commands:

```bash
cd AgriBrain
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Environment Variables

### Backend `.env`

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
```

`OPENAI_API_KEY` is required only for real AI responses. Without it, AI routes should be handled with fallback logic or disabled in production.

### Frontend `.env`

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Run The Project

### Start Backend

```bash
cd backend
npm run dev
```

The backend runs on:

```txt
http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

The frontend usually runs on:

```txt
http://localhost:5173
```

## Build Frontend

```bash
cd frontend
npm run build
```

## Main Pages

- `/` - Home page
- `/login` - Login page
- `/register` - Register page
- `/dashboard` - Role-based dashboard
- `/farms` - Farmer farm management
- `/products` - Farmer product management
- `/marketplace` - Buyer marketplace
- `/orders` - Order tracking

## Backend API Overview

### Authentication

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Farms

```txt
POST   /api/farms
GET    /api/farms/mine
PUT    /api/farms/:id
DELETE /api/farms/:id
```

### Products

```txt
GET    /api/products
GET    /api/products/mine
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

### Orders

```txt
POST /api/orders
GET  /api/orders/mine
GET  /api/orders/farmer
PUT  /api/orders/:id
```

### AI

```txt
POST /api/ai/crop-advice
POST /api/ai/product-description
POST /api/ai/buyer-assistant
GET  /api/ai/dashboard-insights
```

## AI Feature Ideas

AgriBrain can use AI to make the platform more intelligent:

- Crop Advisor: suggests crops based on soil, season, budget, irrigation, and farm size.
- Product Description Generator: writes professional marketplace descriptions.
- Buyer Assistant: helps buyers find products based on needs and budget.
- Smart Dashboard Insights: shows useful alerts and recommendations.

## Recommended Next Improvements

- Complete buyer order placement flow from marketplace cards.
- Add product image preview before upload.
- Add order status controls for farmers.
- Add admin panel for user, product, and order management.
- Add payment gateway integration.
- Add location-based filtering for buyers.
- Add weather API integration for farm planning.
- Add tests for auth, farms, products, orders, and AI routes.
- Deploy backend and frontend separately.

## Deployment Notes

For production:

- Use MongoDB Atlas for the database.
- Store secrets in the hosting provider environment settings.
- Do not commit `.env` files.
- Configure CORS to allow only your deployed frontend domain.
- Serve uploaded images from cloud storage such as Cloudinary, S3, or similar.
- Use HTTPS for both frontend and backend.

## Useful Commands

### Backend

```bash
npm run dev
npm start
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Author

AgriBrain is designed as a modern agriculture platform for farmers, buyers, and agri-commerce workflows.

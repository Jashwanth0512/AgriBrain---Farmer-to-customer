# AgriBrain Architecture

AgriBrain is a MERN-style full-stack application for agriculture commerce. The system separates the buyer and farmer experience while sharing one backend API and database.

## High-Level Overview

```txt
Browser
  |
  | React + Vite frontend
  v
Frontend UI
  |
  | Axios HTTP requests
  v
Express REST API
  |
  | Mongoose models
  v
MongoDB Database
```

## Main Application Layers

### Frontend

Location:

```txt
frontend/
```

The frontend is responsible for:

- Routing between pages
- Rendering farmer and buyer interfaces
- Managing authentication state
- Calling backend APIs with Axios
- Showing farm, product, marketplace, and order data
- Providing professional farmer-themed and buyer-themed UI

Important folders:

```txt
frontend/src/components  Shared UI components
frontend/src/context     Authentication context
frontend/src/layouts     Page layout wrappers
frontend/src/pages       Route-level screens
frontend/src/routes      React Router setup
frontend/src/services    API helper services
frontend/src/assets      Images and static assets
```

### Backend

Location:

```txt
backend/
```

The backend is responsible for:

- User authentication
- JWT token verification
- Farm CRUD operations
- Product listing CRUD operations
- Marketplace product retrieval
- Buyer order creation
- Farmer order management
- AI routes for crop advice and smart suggestions
- Product image upload support

Important folders:

```txt
backend/config       Database connection
backend/controllers  Request handling logic
backend/middleware   Auth and upload middleware
backend/models       Mongoose schemas
backend/routes       REST route definitions
backend/services     Shared service helpers
backend/uploads      Uploaded product images
```

## Authentication Flow

1. A user registers or logs in from the frontend.
2. Backend validates credentials.
3. Backend returns a JWT token and user profile.
4. Frontend stores the token in local storage.
5. Protected API requests include the token in the `Authorization` header.
6. Backend middleware verifies the token and attaches the user to `req.user`.

Authorization header format:

```txt
Authorization: Bearer <token>
```

## User Roles

AgriBrain supports three roles:

```txt
farmer
buyer
admin
```

### Farmer

Farmers can:

- Create and manage farm records
- Add and manage products
- Upload product images
- View orders for their products
- Update order status
- Use AI crop and product tools

### Buyer

Buyers can:

- Browse marketplace listings
- Search products
- Place orders
- View purchase history
- Use buyer assistant features

### Admin

Admins are intended to have broader access for future moderation and management features.

## Data Flow Examples

### Farmer Creates A Product

```txt
Farmer UI
  -> POST /api/products
  -> auth middleware validates token
  -> controller validates farm ownership
  -> image upload middleware stores image files
  -> product saved in MongoDB
  -> frontend refreshes product list
```

### Buyer Places An Order

```txt
Buyer marketplace
  -> selects product and quantity
  -> POST /api/orders
  -> backend checks product availability
  -> backend calculates total amount
  -> order saved in MongoDB
  -> product stock is reduced
  -> buyer sees order in Orders page
```

### AI Crop Advice

```txt
Farmer farm form
  -> POST /api/ai/crop-advice
  -> backend sends farm details to AI service
  -> AI returns crop recommendations
  -> frontend displays advice cards
```

## External Services

### MongoDB

MongoDB stores users, farms, products, and orders.

### OpenAI

OpenAI can be used for:

- Crop advice
- Product description generation
- Buyer assistant
- Smart dashboard insights

The OpenAI API key must stay in the backend `.env` file. It should never be exposed in the frontend.

## Security Notes

- Passwords are hashed with bcrypt.
- JWT tokens expire after 7 days.
- Protected routes require valid bearer tokens.
- Role checks should be used for farmer-only and buyer-only actions.
- `.env` files should not be committed to GitHub.
- Product uploads should be moved to cloud storage before production deployment.

## Recommended Production Architecture

For production, use:

- Vercel or Netlify for frontend deployment
- Render, Railway, Fly.io, or AWS for backend deployment
- MongoDB Atlas for database hosting
- Cloudinary or S3 for product images
- Environment variables configured in the hosting dashboard
- HTTPS for all public URLs

# AgriBrain API Design

This document describes the REST API used by the AgriBrain frontend.

Base URL for local development:

```txt
http://localhost:5000/api
```

## Response Format

Most API responses follow this shape:

```json
{
  "success": true,
  "data": {}
}
```

Error responses usually follow this shape:

```json
{
  "success": false,
  "message": "Error message"
}
```

Authentication routes may return direct `user` and `token` fields.

## Authentication

Protected routes require a JWT token:

```txt
Authorization: Bearer <token>
```

### Register

```txt
POST /api/auth/register
```

Request body:

```json
{
  "name": "Farmer Name",
  "email": "farmer@example.com",
  "password": "password123",
  "role": "farmer"
}
```

Response:

```json
{
  "user": {
    "id": "user_id",
    "name": "Farmer Name",
    "email": "farmer@example.com",
    "role": "farmer"
  },
  "token": "jwt_token"
}
```

### Login

```txt
POST /api/auth/login
```

Request body:

```json
{
  "email": "farmer@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "user": {
    "id": "user_id",
    "name": "Farmer Name",
    "email": "farmer@example.com",
    "role": "farmer"
  },
  "token": "jwt_token"
}
```

### Profile

```txt
GET /api/auth/profile
```

Access:

```txt
Authenticated users
```

## Farms

Farm routes are used by farmers to manage farm records.

### Create Farm

```txt
POST /api/farms
```

Access:

```txt
farmer, admin
```

Request body:

```json
{
  "farmName": "Green Valley Farm",
  "location": "Pune, Maharashtra",
  "farmSize": 10,
  "unit": "Acres",
  "soilType": "Black soil",
  "irrigationType": "Drip irrigation",
  "budget": 50000,
  "cropSeason": "Kharif"
}
```

### Get My Farms

```txt
GET /api/farms/mine
```

Access:

```txt
farmer, admin
```

### Update Farm

```txt
PUT /api/farms/:id
```

Access:

```txt
farmer, admin
```

### Delete Farm

```txt
DELETE /api/farms/:id
```

Access:

```txt
farmer, admin
```

## Products

Product routes support farmer listing management and buyer marketplace browsing.

### Get Marketplace Products

```txt
GET /api/products
```

Access:

```txt
Public
```

Query parameters:

```txt
search
category
```

Example:

```txt
GET /api/products?search=tomato&category=Vegetables
```

### Get My Products

```txt
GET /api/products/mine
```

Access:

```txt
farmer, admin
```

### Get Product By ID

```txt
GET /api/products/:id
```

Access:

```txt
Public
```

### Create Product

```txt
POST /api/products
```

Access:

```txt
farmer, admin
```

Content type:

```txt
multipart/form-data
```

Fields:

```txt
name
description
price
quantity
unit
category
farmId
images
```

### Update Product

```txt
PUT /api/products/:id
```

Access:

```txt
farmer, admin
```

### Delete Product

```txt
DELETE /api/products/:id
```

Access:

```txt
farmer, admin
```

## Orders

Orders connect buyers with farmer product listings.

### Create Order

```txt
POST /api/orders
```

Access:

```txt
buyer, admin
```

Request body:

```json
{
  "items": [
    {
      "productId": "product_id",
      "quantity": 5
    }
  ],
  "shippingAddress": "Buyer address",
  "paymentMethod": "Cash on Delivery"
}
```

The backend calculates total amount from the current product prices.

### Get My Orders

```txt
GET /api/orders/mine
```

Access:

```txt
Authenticated users
```

For buyers, this returns orders they placed.

### Get Farmer Orders

```txt
GET /api/orders/farmer
```

Access:

```txt
farmer, admin
```

Returns orders containing products owned by the logged-in farmer.

### Update Order Status

```txt
PUT /api/orders/:id
```

Access:

```txt
farmer, admin
```

Request body:

```json
{
  "status": "Accepted"
}
```

Allowed status values:

```txt
Pending
Accepted
Rejected
Delivered
```

## AI Routes

AI routes are protected and should call OpenAI from the backend only.

### Crop Advice

```txt
POST /api/ai/crop-advice
```

Access:

```txt
farmer, admin
```

Request body:

```json
{
  "location": "Pune",
  "farmSize": 10,
  "unit": "Acres",
  "soilType": "Black soil",
  "irrigationType": "Drip irrigation",
  "budget": 50000,
  "cropSeason": "Kharif"
}
```

Expected response data:

```json
{
  "recommendedCrops": [],
  "risks": [],
  "fertilizerTips": [],
  "waterNeeds": [],
  "budgetPlan": []
}
```

### Product Description

```txt
POST /api/ai/product-description
```

Access:

```txt
farmer, admin
```

Request body:

```json
{
  "name": "Tomatoes",
  "category": "Vegetables",
  "price": 40,
  "quantity": 100,
  "unit": "kg"
}
```

Expected response data:

```json
{
  "description": "Professional product description",
  "highlights": []
}
```

### Buyer Assistant

```txt
POST /api/ai/buyer-assistant
```

Access:

```txt
buyer, admin
```

Request body:

```json
{
  "question": "Find fresh tomatoes under 50 per kg"
}
```

Expected response data:

```json
{
  "answer": "Assistant response",
  "suggestedProductIds": []
}
```

### Dashboard Insights

```txt
GET /api/ai/dashboard-insights
```

Access:

```txt
Authenticated users
```

Expected response data:

```json
{
  "insights": [
    {
      "title": "Improve listing quality",
      "detail": "Add images and better descriptions.",
      "priority": "High"
    }
  ]
}
```

## Status Codes

```txt
200 OK
201 Created
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
409 Conflict
500 Server Error
```

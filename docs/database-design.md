# AgriBrain Database Design

AgriBrain uses MongoDB with Mongoose models. The database stores users, farms, products, and orders.

## Collections

```txt
users
farms
products
orders
```

## User Model

Collection:

```txt
users
```

Purpose:

Stores account information for farmers, buyers, and admins.

Schema:

```txt
name       String, required
email      String, required, unique
password   String, required, hashed
role       String, enum: farmer, buyer, admin
createdAt  Date
updatedAt  Date
```

Example:

```json
{
  "_id": "user_id",
  "name": "Ravi Farmer",
  "email": "ravi@example.com",
  "password": "hashed_password",
  "role": "farmer",
  "createdAt": "2026-06-30T00:00:00.000Z",
  "updatedAt": "2026-06-30T00:00:00.000Z"
}
```

Relationships:

- One farmer can own many farms.
- One farmer can own many products.
- One buyer can place many orders.

## Farm Model

Collection:

```txt
farms
```

Purpose:

Stores farm profile and planning information for farmers.

Schema:

```txt
farmerId        ObjectId, ref User, required
farmName        String, required
location        String, required
farmSize        Number, required
unit            String, enum: Acres, Hectares
soilType        String, required
irrigationType  String, required
budget          Number, required
cropSeason      String
createdAt       Date
updatedAt       Date
```

Example:

```json
{
  "_id": "farm_id",
  "farmerId": "user_id",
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

Relationships:

- A farm belongs to one farmer.
- A farm can have many products.

## Product Model

Collection:

```txt
products
```

Purpose:

Stores marketplace listings created by farmers.

Schema:

```txt
farmerId     ObjectId, ref User, required
farmId       ObjectId, ref Farm, required
name         String, required
description  String
price        Number, required
quantity     Number, required
unit         String, default kg
category     String
images       Array<String>
isActive     Boolean, default true
createdAt    Date
updatedAt    Date
```

Example:

```json
{
  "_id": "product_id",
  "farmerId": "user_id",
  "farmId": "farm_id",
  "name": "Fresh Tomatoes",
  "description": "Freshly harvested tomatoes suitable for retail and restaurant use.",
  "price": 40,
  "quantity": 100,
  "unit": "kg",
  "category": "Vegetables",
  "images": ["/uploads/tomatoes.jpg"],
  "isActive": true
}
```

Relationships:

- A product belongs to one farmer.
- A product belongs to one farm.
- A product can appear in many orders.

## Order Model

Collection:

```txt
orders
```

Purpose:

Stores buyer purchases and order status.

Schema:

```txt
buyerId          ObjectId, ref User, required
items            Array<OrderItem>
status           String, enum: Pending, Accepted, Rejected, Delivered
totalAmount      Number, required
shippingAddress  String, required
paymentMethod    String, default Cash on Delivery
createdAt        Date
updatedAt        Date
```

Order item schema:

```txt
productId  ObjectId, ref Product, required
quantity   Number, required
price      Number, required
```

Example:

```json
{
  "_id": "order_id",
  "buyerId": "buyer_user_id",
  "items": [
    {
      "productId": "product_id",
      "quantity": 5,
      "price": 40
    }
  ],
  "status": "Pending",
  "totalAmount": 200,
  "shippingAddress": "Buyer delivery address",
  "paymentMethod": "Cash on Delivery"
}
```

Relationships:

- An order belongs to one buyer.
- An order contains one or more products.
- Farmers can view orders that contain their products.

## Entity Relationship Summary

```txt
User (farmer) 1 -> many Farm
User (farmer) 1 -> many Product
Farm 1 -> many Product
User (buyer) 1 -> many Order
Order many -> many Product through items
```

## Suggested Indexes

Recommended indexes for better performance:

```txt
users.email unique
farms.farmerId
products.farmerId
products.farmId
products.category
products.name text/search
orders.buyerId
orders.items.productId
```

## Data Validation Rules

- User email must be unique.
- User role must be `farmer`, `buyer`, or `admin`.
- Farm unit must be `Acres` or `Hectares`.
- Product quantity cannot be negative.
- Order item quantity must be at least 1.
- Order status must be `Pending`, `Accepted`, `Rejected`, or `Delivered`.

## Production Notes

- Store uploaded images in cloud storage instead of local `uploads`.
- Add soft delete fields for farms and products if historical records are needed.
- Add payment transaction records when payment gateway integration is added.
- Add audit fields for admin actions in future versions.
- Add geolocation fields for better buyer search by distance.

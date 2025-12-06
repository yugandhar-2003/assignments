# Product Showcase Application

A full-stack web application for showcasing products with an admin panel to manage customer enquiries. Built with React, Express, PostgreSQL, and Tailwind CSS.

## Features

- **Product Showcase**: Display products with search, filtering, and pagination
- **Product Details**: View detailed information about individual products
- **Customer Enquiries**: Submit enquiries about products
- **Admin Dashboard**: Manage and view all customer enquiries
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Real-time Data**: Connected to Neon PostgreSQL database

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL (or Neon account for cloud database)

## Installation & Setup

### 1. Clone/Setup the Project

```bash
cd /Desktop/assignment
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file with database credentials
# Already configured with Neon PostgreSQL URL

# Start the backend server
npm start
# Server runs on http://localhost:3000
```

**Backend .env Configuration:**
```

PORT=3000
DATABASE_URL=postgresql://neondb_owner:npg_9e3ITbyhvZlY@ep-billowing-hat-ahcsn1dm-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173

```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
# App runs on http://localhost:5173
```

**Frontend .env Configuration:**
```
VITE_API_URL=http://localhost:3000/api
```

## Running the Application

### Start Backend
```bash
cd backend
npm start
```
Backend API available at: `http://localhost:3000/api`

### Start Frontend
```bash
cd frontend
npm run dev
```
Frontend accessible at: `http://localhost:5173/`

### Both Servers Running
- **Frontend**: http://localhost:5173/
- **Backend API**: http://localhost:3000/api

## API Endpoints
### Products
- `GET /api/products` - Get all products with pagination and filters
  - Query params: `search`, `category`, `page`, `limit`
- `GET /api/products/:id` - Get single product details
- `GET /api/products/categories` - Get all product categories

### Enquiries
- `POST /api/enquiries` - Submit a new enquiry
- `GET /api/enquiries` - Get all enquiries (Admin)
- `GET /api/enquiries/:id` - Get single enquiry details

## Frontend Components

- **ProductCard**: Displays individual product in grid
- **ProductList**: Grid layout for multiple products
- **ProductDetails**: Modal with full product information
- **EnquiryForm**: Form to submit product enquiries
- **SearchFilter**: Search and category filtering
- **Pagination**: Navigate through product pages
- **AdminEnquiries**: Admin dashboard for managing enquiries

## Database

### Tables
- `products` - Product information
- `enquiries` - Customer enquiries

### Initialize Database
The database is configured with Neon PostgreSQL. Schema and seed data are in:
- `backend/database/schema.sql` - Table definitions
- `backend/database/seed.sql` - Sample data

### Test Database Connection
```bash
cd backend
node test-db.js
```

## Technologies Used

- **PostgreSQL** - Database (Neon cloud)
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling


### Test API Endpoints
```bash
# Get all products
curl http://localhost:3000/api/products

# Get product categories
curl http://localhost:3000/api/products/categories

# Health check
curl http://localhost:3000/health
```
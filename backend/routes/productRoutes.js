// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const { getProducts, getProductById, getCategories } = require('../controllers/productController');

// GET /api/products/categories - Get all categories (MUST BE BEFORE /:id)
router.get('/categories', getCategories);

// GET /api/products - List all products with filters and pagination
router.get('/', getProducts);

// GET /api/products/:id - Get single product
router.get('/:id', getProductById);

module.exports = router;

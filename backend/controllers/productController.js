// controllers/productController.js
const db = require('../config/database');

// Get all products with search, filter, and pagination
const getProducts = async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const category = (req.query.category || '').trim();
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 6;
    const offset = (page - 1) * limit;

    let baseQuery = `
      FROM products
      WHERE 1=1
    `;
    const params = [];
    let idx = 1;

    if (search) {
      baseQuery += ` AND LOWER(name) LIKE LOWER($${idx})`;
      params.push(`%${search}%`);
      idx++;
    }

    if (category) {
      baseQuery += ` AND category = $${idx}`;
      params.push(category);
      idx++;
    }

    // Count total
    const countQuery = `SELECT COUNT(*) ${baseQuery}`;
    const countResult = await db.query(countQuery, params);
    const totalProducts = parseInt(countResult.rows[0].count, 10);

    // Fetch page
    const dataQuery = `
      SELECT id, name, category, short_desc, price, image_url, created_at
      ${baseQuery}
      ORDER BY created_at DESC
      LIMIT $${idx} OFFSET $${idx + 1}
    `;
    params.push(limit, offset);

    const result = await db.query(dataQuery, params);

    res.json({
      success: true,
      data: result.rows,
      pagination: {
        page,
        limit,
        total: totalProducts,
        totalPages: Math.ceil(totalProducts / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const query = `
      SELECT id, name, category, short_desc, long_desc, price, image_url, created_at
      FROM products
      WHERE id = $1
    `;
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching product details',
      error: error.message
    });
  }
};

const getCategories = async (req, res) => {
  try {
    const query = `SELECT DISTINCT category FROM products ORDER BY category`;
    const result = await db.query(query);
    res.json({ success: true, data: result.rows.map(r => r.category) });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getCategories
};

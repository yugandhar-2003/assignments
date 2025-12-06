// controllers/enquiryController.js
const db = require('../config/database');

// Create new enquiry
const createEnquiry = async (req, res) => {
  try {
    const { product_id, name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    if (product_id) {
      const productCheck = await db.query('SELECT id FROM products WHERE id = $1', [product_id]);
      if (productCheck.rows.length === 0) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
    }

    const query = `
      INSERT INTO enquiries (product_id, name, email, phone, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [product_id || null, name, email, phone || null, message];
    const result = await db.query(query, values);

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error creating enquiry:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting enquiry',
      error: error.message
    });
  }
};

const getEnquiries = async (req, res) => {
  try {
    const query = `
      SELECT 
        e.id,
        e.product_id,
        e.name,
        e.email,
        e.phone,
        e.message,
        e.created_at,
        p.name as product_name,
        p.category as product_category
      FROM enquiries e
      LEFT JOIN products p ON e.product_id = p.id
      ORDER BY e.created_at DESC
    `;
    const result = await db.query(query);
    res.json({ success: true, data: result.rows, total: result.rows.length });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    res.status(500).json({ success: false, message: 'Error fetching enquiries', error: error.message });
  }
};

const getEnquiryById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT 
        e.*,
        p.name as product_name,
        p.category as product_category
      FROM enquiries e
      LEFT JOIN products p ON e.product_id = p.id
      WHERE e.id = $1
    `;
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Enquiry not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching enquiry:', error);
    res.status(500).json({ success: false, message: 'Error fetching enquiry', error: error.message });
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
  getEnquiryById
};

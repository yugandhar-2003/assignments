// routes/enquiryRoutes.js
const express = require('express');
const router = express.Router();
const { createEnquiry, getEnquiries, getEnquiryById } = require('../controllers/enquiryController');

router.post('/', createEnquiry);
router.get('/', getEnquiries);
router.get('/:id', getEnquiryById);

module.exports = router;

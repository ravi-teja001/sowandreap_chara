const express = require('express');
const router = express.Router();

// API Routes
router.get('/', (req, res) => {
  res.json({
    message: 'Sow and Reap Chara API Routes',
    version: '1.0.0',
    endpoints: [
      'GET /api/health',
      'GET /api/crops',
      'POST /api/crops',
      'GET /api/harvests',
      'POST /api/harvests'
    ]
  });
});

module.exports = router;

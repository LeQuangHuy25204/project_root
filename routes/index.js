const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const Supplier = require('../models/Supplier');
  Supplier.find().then(suppliers => {
    res.render('index', { suppliers });
  });
});

module.exports = router;

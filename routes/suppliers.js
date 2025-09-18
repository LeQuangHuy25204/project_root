const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { ensureAuth } = require('../middleware/auth');

router.get('/', supplierController.list);
router.get('/create', ensureAuth, supplierController.create);
router.post('/create', ensureAuth, supplierController.create);
router.get('/edit/:id', ensureAuth, supplierController.edit);
router.post('/edit/:id', ensureAuth, supplierController.edit);
router.get('/delete/:id', ensureAuth, supplierController.delete);

module.exports = router;
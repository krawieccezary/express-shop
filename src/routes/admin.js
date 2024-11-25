const express = require('express');

const productsController = require('../controllers/products');

const router = express.Router();

router.get('/create-product', productsController.getCreateProduct);

router.post('/create-product', productsController.postCreateProduct);

module.exports = router;
const express = require('express');

const shopController = require('../controllers/shop');

const router = express.Router();

router.get('/', shopController.getProducts);
router.get('/product/:id', shopController.getProductDetails);
router.get('/cart', shopController.getCart);
router.get('/profile', shopController.getProfile)

router.post('/cart', shopController.addToCart);

module.exports = router;
const express = require('express');

const shopController = require('../../controllers/api/shop');

const router = express.Router();

router.get('/cart', shopController.getCart);

router.post('/cart', shopController.changeCartItemQuantity);

module.exports = router;
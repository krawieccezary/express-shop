const express = require('express');

const adminController = require('../controllers/admin');

const router = express.Router();

router.get('/', adminController.getDashboard);
router.get('/products', adminController.getProducts);
router.get('/products/add', adminController.getAddProduct);
router.get('/products/:productId/edit', adminController.getEditProduct);

router.post('/products/:productId/edit', adminController.postEditProduct);
router.post('/products/:id/delete', adminController.deleteProduct);
router.post('/products/add', adminController.postAddProduct);


module.exports = router;
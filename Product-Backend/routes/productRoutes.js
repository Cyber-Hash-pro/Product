const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const productController = require('../controllers/productController');

// Protect all product routes
router.use(auth);

router.post('/', productController.addProduct);
router.get('/', productController.getAllProducts);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);
router.get('/featured', productController.getFeaturedProducts);
router.get('/price/:value', productController.getProductsByPrice);
router.get('/rating/:value', productController.getProductsByRating);

module.exports = router;

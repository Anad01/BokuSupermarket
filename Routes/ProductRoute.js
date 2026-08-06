const express = require('express');
const router = express.Router();

const productController = require('../Controllers/ProductController');

// standard create, update, and delete routes
router.post('/', productController.createProduct);
router.post('/createproducts', productController.createProduct);

router.put('/:id', productController.updateProduct);
router.put('/updateproduct/:id', productController.updateProduct);

router.delete('/:id', productController.deleteProduct);
router.delete('/deleteproduct/:id', productController.deleteProduct);

module.exports = router;

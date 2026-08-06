const express = require('express');
const router = express.Router();

//import controller
const productController = require('../Controllers/ProductController');


//define the routes
router.post('/', productController.createProduct);
router.post('/createproducts', productController.createProduct);

router.put('/:id', productController.updateProduct);
router.put('/updateproduct/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);
router.delete('/deleteproduct/:id', productController.deleteProduct);

//export the router to be used in other files
module.exports = router;

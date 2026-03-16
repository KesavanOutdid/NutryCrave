const express = require('express');
const router = express.Router();
// Import the controller function
const Controller = require('../controllers/WebsiteControllers');

// Router sendMessage
router.post('/sendMessage', Controller.sendMessage);

// Router register
router.post('/register', Controller.register);

// Router login
router.post('/login', Controller.login);

// Router Fetch all product
router.post('/fetchAllProducts', Controller.fetchAllProducts);

// Router Add to cart
router.post('/cartAdd', Controller.cartAdd);

// Router cart product
router.post('/fetchCartProducts', Controller.fetchCartProducts);

// Router Add to cart page
router.post('/cartPageAdd', Controller.cartPageAdd);

// Router remove cart product
router.post('/removeCartProduct', Controller.removeCartProduct);

// Place order
router.post('/order', Controller.order);

// orderverify
router.post('/orderVerify', Controller.orderVerify);

// product orders list
router.post('/orderProductList', Controller.orderProductList);

// cartTotalCount
router.post('/cartTotalCount', Controller.cartTotalCount);


router.post('/wa/menu', Controller.sendProductMenu);

  
module.exports = router;

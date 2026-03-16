const express = require('express');
const router = express.Router();
const { upload } = require('../middlewares/imgMiddleware');
// Import the controller function
const Controller = require('../controllers/DashboardControllers');

// POST /nutryCraveWebsite/login
router.post('/login', Controller.login);

// Route to CreateProducts
router.post('/CreateProducts',
    upload.fields([
        { name: 'main_img', maxCount: 1 },
        { name: 'sub_img_1', maxCount: 1 },
        { name: 'sub_img_2', maxCount: 1 },
        { name: 'sub_img_3', maxCount: 1 },
        { name: 'sub_img_4', maxCount: 1 },
        { name: 'product_specifications', maxCount: 1 }  // PDF field
    ]), Controller.CreateProducts);

// Route to FetchProducts
router.post('/FetchProducts', Controller.FetchProducts);

// Route to UpdateProduct
router.post('/UpdateProduct',
    upload.fields([
        { name: 'main_img', maxCount: 1 },
        { name: 'sub_img_1', maxCount: 1 },
        { name: 'sub_img_2', maxCount: 1 },
        { name: 'sub_img_3', maxCount: 1 },
        { name: 'sub_img_4', maxCount: 1 },
        { name: 'product_specifications', maxCount: 1 }  // PDF field
    ]), Controller.UpdateProduct);

// Route to FetchUserMessage
router.post('/FetchUserMessage', Controller.FetchUserMessage);

// Route to FetchProfile
router.post('/FetchProfile', Controller.FetchProfile);

// Route to UpdateProfile
router.post('/UpdateProfile', Controller.UpdateProfile);

// Route to FetchManageOrders
router.post('/FetchManageOrders', Controller.FetchManageOrders);

// Route to updateOrderStatus
router.post('/updateOrderStatus', Controller.updateOrderStatus);

// Route to updateOrderTracking
router.post('/updateOrderTracking', Controller.updateOrderTracking);

module.exports = router;

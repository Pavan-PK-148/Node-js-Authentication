const express = require('express');
const authmiddleware = require('../middleware/auth-middleware');
const adminMiddleWare = require('../middleware/admin-middleware');
const uploadMiddleware = require('../middleware/upload-middleware');
const {uploadImageController, fetchImagesController, deleteImageController} = require('../controllers/image-controller')
const router = express.Router();

// upload image
router.post('/uplaod', authmiddleware, adminMiddleWare, uploadMiddleware.single('image'), uploadImageController);

//to get all images
router.get('/get',authmiddleware, fetchImagesController);

//delete image route
router.delete('/:id', authmiddleware, adminMiddleWare, deleteImageController);

module.exports = router;
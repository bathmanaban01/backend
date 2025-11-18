const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const upload = require('../middlewares/upload');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', serviceController.getServices);
router.post('/', protect, upload.single('image'), serviceController.createService);
router.put('/:id', protect, upload.single('image'), serviceController.updateService);
router.delete('/:id', protect, serviceController.deleteService);

module.exports = router;

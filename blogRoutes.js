const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const upload = require('../middlewares/upload');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', blogController.getBlogs);
router.get('/:id', blogController.getBlog);
router.post('/', protect, upload.single('image'), blogController.createBlog);
router.put('/:id', protect, upload.single('image'), blogController.updateBlog);
router.delete('/:id', protect, blogController.deleteBlog);

module.exports = router;

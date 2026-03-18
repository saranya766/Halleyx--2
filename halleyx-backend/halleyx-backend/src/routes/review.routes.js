const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
  addComment,
  deleteComment
} = require('../controllers/review.controller');

router.get('/',                           protect, getAllReviews);
router.get('/:id',                        protect, getReviewById);
router.post('/',                          protect, createReview);
router.put('/:id',                        protect, updateReview);
router.delete('/:id',                     protect, deleteReview);
router.post('/:id/comments',              protect, addComment);
router.delete('/:id/comments/:commentId', protect, deleteComment);

module.exports = router;
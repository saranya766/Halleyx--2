const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  getNotifications,
  getUnreadCount,
  markAllRead,
  markOneRead,
  deleteNotification
} = require('../controllers/notification.controller');

router.get('/',           protect, getNotifications);   // GET    /api/notifications
router.get('/unread',     protect, getUnreadCount);      // GET    /api/notifications/unread
router.put('/read-all',   protect, markAllRead);         // PUT    /api/notifications/read-all
router.put('/:id/read',   protect, markOneRead);         // PUT    /api/notifications/:id/read
router.delete('/:id',     protect, deleteNotification);  // DELETE /api/notifications/:id

module.exports = router;
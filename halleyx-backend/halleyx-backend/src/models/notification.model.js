const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  message:  { type: String, required: true },
  type:     { type: String, enum: ['order_created', 'order_updated', 'order_deleted', 'user_registered'], required: true },
  isRead:   { type: Boolean, default: false },
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
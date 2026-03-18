const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  rating:   { type: Number, required: true, min: 1, max: 5 },
  title:    { type: String, required: true },
  feedback: { type: String, required: true },
  comments: [
    {
      userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      userName:  { type: String },
      comment:   { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
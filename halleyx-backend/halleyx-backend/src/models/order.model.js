const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // Auto generated IDs
  customerId: { type: String },
  orderId:    { type: String },

  // User reference
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  // Customer Information
  firstName:     { type: String, required: true },
  lastName:      { type: String, required: true },
  email:         { type: String, required: true },
  phone:         { type: String, required: true },
  streetAddress: { type: String, required: true },
  city:          { type: String, required: true },
  state:         { type: String, required: true },
  postalCode:    { type: String, required: true },
  country:       { type: String, required: true },

  // Order Information
  product:     { type: String, required: true },
  quantity:    { type: Number, required: true, default: 1, min: 1 },
  unitPrice:   { type: Number, required: true },
  totalAmount: { type: Number },
  status:      { type: String, required: true, default: 'Pending' },
  createdBy:   { type: String, required: true },

}, { timestamps: true });

// Auto generate customerId and orderId
orderSchema.pre('save', function (next) {
  if (!this.customerId) {
    this.customerId = 'CUS-' + Date.now().toString().slice(-6);
  }
  if (!this.orderId) {
    this.orderId = 'ORD-' + Date.now().toString().slice(-6);
  }
  this.totalAmount = this.quantity * this.unitPrice;
  next();
});

module.exports = mongoose.model('Order', orderSchema);
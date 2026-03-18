const mongoose = require('mongoose');
const widgetSchema = new mongoose.Schema({
  widgetId: { type: String, required: true },
  type: { type: String, required: true },
  title: { type: String, default: 'Untitled' },
  description: { type: String },
  width: { type: Number, default: 4 },
  height: { type: Number, default: 4 },
  position: { x: Number, y: Number },
  config: { type: Object, default: {} },
});
const dashboardSchema = new mongoose.Schema({
  name: { type: String, default: 'My Dashboard' },
  dateFilter: { type: String, default: 'All time' },
  widgets: [widgetSchema],
}, { timestamps: true });
module.exports = mongoose.model('Dashboard', dashboardSchema);

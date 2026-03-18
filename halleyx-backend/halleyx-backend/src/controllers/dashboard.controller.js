const Dashboard = require('../models/dashboard.model');

exports.getDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findOne().sort({ createdAt: -1 });
    res.json({ success: true, data: dashboard || null });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.saveDashboard = async (req, res) => {
  try {
    const existing = await Dashboard.findOne();
    if (existing) {
      existing.name = req.body.name || existing.name;
      existing.widgets = req.body.widgets || existing.widgets;
      existing.dateFilter = req.body.dateFilter || existing.dateFilter;
      await existing.save();
      return res.json({ success: true, data: existing });
    }
    const dashboard = new Dashboard(req.body);
    await dashboard.save();
    res.status(201).json({ success: true, data: dashboard });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteDashboard = async (req, res) => {
  try {
    await Dashboard.findOneAndDelete();
    res.json({ success: true, message: 'Dashboard deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
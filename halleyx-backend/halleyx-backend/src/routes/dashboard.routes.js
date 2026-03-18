const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/',     protect, dashboardController.getDashboard);
router.post('/',    protect, dashboardController.saveDashboard);
router.delete('/',  protect, dashboardController.deleteDashboard);

module.exports = router;
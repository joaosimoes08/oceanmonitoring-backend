const express = require('express');
const router = express.Router();
const alertsController = require('../../controllers/alerts.controller');

router.get('/', alertsController.getAlerts);
router.post('/', alertsController.createOrUpdateAlert);

module.exports = router;

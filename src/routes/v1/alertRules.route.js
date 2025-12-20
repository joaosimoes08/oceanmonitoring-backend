const express = require('express');
const router = express.Router();
const alertRulesController = require('../../controllers/alertRules.controller');

router.get('/', alertRulesController.getAlertRules);
router.post('/', alertRulesController.createOrUpdateAlertRule);
router.delete('/', alertRulesController.deleteAlertRule);

module.exports = router;

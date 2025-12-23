const express = require('express');
const router = express.Router();
const energyReadingsController = require('../../controllers/energyReadings.controller');

router.get('/', energyReadingsController.getEnergyReadings);
router.post('/', energyReadingsController.createEnergyReading);

module.exports = router;

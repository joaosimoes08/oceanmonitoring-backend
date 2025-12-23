const express = require('express');
const router = express.Router();
const waveDataController = require('../../controllers/waveData.controller');

router.get('/', waveDataController.getWaveData);
router.post('/', waveDataController.createWaveData);

module.exports = router;

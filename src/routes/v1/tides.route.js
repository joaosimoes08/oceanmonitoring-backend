const express = require('express');
const router = express.Router();
const tidesController = require('../../controllers/tides.controller');

router.get('/', tidesController.getTides);
router.post('/', tidesController.createTide);

module.exports = router;

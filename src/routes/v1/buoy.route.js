const express = require('express');
const router = express.Router();
const buoyController = require('../../controllers/buoy.controller');

router.get('/', buoyController.getBuoys);
router.post('/', buoyController.updateBuoy);
router.delete('/', buoyController.deleteBuoy);

module.exports = router;

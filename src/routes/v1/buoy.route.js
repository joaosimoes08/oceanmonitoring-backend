const express = require('express');
const router = express.Router();
const buoyController = require('../../controllers/buoy.controller');

const validate = require('../../middleware/validate');
const { updateBuoy, deleteBuoy: deleteBuoyValidation } = require('../../validations/buoy.validation');

router.get('/', buoyController.getBuoys);
router.post('/', validate(updateBuoy), buoyController.updateBuoy);
router.delete('/', validate(deleteBuoyValidation), buoyController.deleteBuoy);

module.exports = router;

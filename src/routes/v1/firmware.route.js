const express = require('express');
const multer = require('multer');
const router = express.Router();
const firmwareController = require('../../controllers/firmware.controller');

const validate = require('../../middleware/validate');
const { createFirmware } = require('../../validations/firmware.validation');

const upload = multer({ dest: 'src/data/uploads/' });

router.get('/', firmwareController.getFirmware);
router.post('/', upload.single('file'), validate(createFirmware), firmwareController.createFirmware);

module.exports = router;

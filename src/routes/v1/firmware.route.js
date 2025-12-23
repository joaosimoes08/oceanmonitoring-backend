const express = require('express');
const multer = require('multer');
const router = express.Router();
const firmwareController = require('../../controllers/firmware.controller');

const upload = multer({ dest: 'src/data/uploads/' });

router.get('/', firmwareController.getFirmware);
router.post('/', upload.single('file'), firmwareController.createFirmware);

module.exports = router;

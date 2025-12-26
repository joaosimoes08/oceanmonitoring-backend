const express = require('express');
const router = express.Router();
const userController = require('../../controllers/user.controller');

const validate = require('../../middleware/validate');
const { updateUserRole } = require('../../validations/user.validation');

router.get('/', userController.getUsers);
router.post('/', validate(updateUserRole), userController.updateUserRole);

module.exports = router;

const { body } = require('express-validator');

const createFirmware = [
    body('version').notEmpty().withMessage('Version is required').matches(/^\d+\.\d+\.\d+$/).withMessage('Version must be semver (x.y.z)'),
    body('buoy_id').optional().isUUID().withMessage('Invalid Buoy ID format'),
];

module.exports = {
    createFirmware,
};

const { body } = require('express-validator');

const updateBuoy = [
    body('id').optional().isUUID().withMessage('Invalid UUID format'),
    body('name').optional().isString().trim().notEmpty().withMessage('Name cannot be empty'),
    body('ref_latitude').optional().isFloat({ min: -90, max: 90 }).withMessage('Latitude must be between -90 and 90'),
    body('ref_longitude').optional().isFloat({ min: -180, max: 180 }).withMessage('Longitude must be between -180 and 180'),
    body('max_drift').optional().isFloat({ min: 0 }).withMessage('Max drift must be a positive number'),
    body('is_active').optional().isBoolean().withMessage('is_active must be a boolean'),
    body('status').optional().isIn(['active', 'maintenance', 'inactive']).withMessage('Invalid status'),
    body('Battery_Life').optional().isInt({ min: 0, max: 100 }).withMessage('Battery life must be between 0 and 100'),
    body('last_latitude').optional().isFloat({ min: -90, max: 90 }),
    body('last_longitude').optional().isFloat({ min: -180, max: 180 }),
    body('firmware_version').optional().isString(),
];

const deleteBuoy = [
    body('id').notEmpty().withMessage('ID is required').isUUID().withMessage('Invalid UUID format'),
];

module.exports = {
    updateBuoy,
    deleteBuoy,
};

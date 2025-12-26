const { body } = require('express-validator');

const createAlert = [
    body('buoy_id').optional().isUUID().withMessage('Invalid UUID'),
    body('severity').isIn(['info', 'warning', 'critical']).withMessage('Invalid severity'),
    body('message').notEmpty().isString(),
    body('source').notEmpty().isString(),
    body('status').optional().isIn(['active', 'ignored', 'resolved']),
];

module.exports = {
    createAlert
};

const { body } = require('express-validator');

const createAlertRule = [
    body('name').notEmpty().isString(),
    body('target').notEmpty().isString(),
    body('threshold_value').notEmpty().isString(),
    body('threshold_unit').notEmpty().isString(),
    body('category').notEmpty().isString(),
    body('severity').isIn(['info', 'warning', 'critical']),
];

module.exports = {
    createAlertRule
};

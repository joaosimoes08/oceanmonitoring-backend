const { body } = require('express-validator');

const updateUserRole = [
    body('userId').notEmpty().withMessage('User ID is required').isString().withMessage('Invalid ID format'),
    body('newRole').notEmpty().withMessage('New role is required').isString().isIn(['not_allowed', 'operator']).withMessage('Invalid role'),
];

module.exports = {
    updateUserRole,
};

const { body } = require('express-validator');

const updateUserRole = [
    body('userId').notEmpty().withMessage('User ID is required').isUUID().withMessage('Invalid UUID format'),
    body('newRole').notEmpty().withMessage('New role is required').isString().isIn(['admin', 'user', 'moderator']).withMessage('Invalid role'), // Assuming these roles, can be adjusted
];

module.exports = {
    updateUserRole,
};

const db = require('../lib/db');

const getAlertRules = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM alert_rules ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching alert rules:', error.message);
        res.status(500).json({
            message: 'Failed to fetch alert rules',
            error: error.message,
        });
    }
};

const createOrUpdateAlertRule = async (req, res) => {
    const { id, created_at, ...payload } = req.body || {};

    const requiredFields = ['name', 'target', 'threshold_value', 'threshold_unit', 'category', 'severity'];
    const missingFields = requiredFields.filter(field => !payload[field] && !id); 
    
    if (!id) {
        // Validation for creation
        const missing = requiredFields.filter(field => !payload[field]);
        if (missing.length > 0) {
            return res.status(400).json({ message: `Missing required fields: ${missing.join(', ')}` });
        }
    }

    // Verify severity if provided
    if (payload.severity && !['info', 'warning', 'critical'].includes(payload.severity)) {
        return res.status(400).json({ message: 'Invalid severity. Must be info, warning, or critical' });
    }

    // If ID is provided, it's an update
    if (id) {
        if (Object.keys(payload).length === 0) {
            return res.status(400).json({ message: 'No updates provided' });
        }

        try {
            const { text, values } = db.updateQuery('alert_rules', payload, 'id', id);
            const result = await db.query(text, values);

            if (result.rowCount === 0) {
                return res.status(404).json({ message: 'Alert rule not found' });
            }

            return res.json({
                message: 'Alert rule updated successfully',
                data: result.rows[0]
            });
        } catch (error) {
            console.error('Error updating alert rule:', error.message);
            return res.status(500).json({
                message: 'Failed to update alert rule',
                error: error.message,
            });
        }
    }

    // If no ID, it's a creation
    try {
        const { text, values } = db.insertQuery('alert_rules', payload);
        const result = await db.query(text, values);

        res.status(201).json({
            message: 'Alert rule created successfully',
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error creating alert rule:', error.message);
        res.status(500).json({
            message: 'Failed to create alert rule',
            error: error.message,
        });
    }
};

const deleteAlertRule = async (req, res) => {
    const { id } = req.body || {};

    if (!id) {
        return res.status(400).json({ message: 'Alert rule ID is required' });
    }

    try {
        await db.query('DELETE FROM alert_rules WHERE id = $1', [id]);

        res.json({ message: 'Alert rule deleted successfully' });
    } catch (error) {
        console.error('Error deleting alert rule:', error.message);
        res.status(500).json({
            message: 'Failed to delete alert rule',
            error: error.message,
        });
    }
};

module.exports = {
    getAlertRules,
    createOrUpdateAlertRule,
    deleteAlertRule
};

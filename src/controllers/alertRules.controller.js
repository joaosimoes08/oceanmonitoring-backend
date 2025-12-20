const supabase = require('../lib/supabase');

const getAlertRules = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('alert_rules')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        res.json(data);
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
    const missingFields = requiredFields.filter(field => !payload[field] && !id); // Allow partial updates if ID exists, or strictly require for create? usually upsert replaces.
    // Actually payload might be partial if it's an update, but for upsert logic often we want full payload or at least key fields.
    // Let's stick to the prompt's schema requirements. It says "not null" for everything.
    // But if we are updating, we might only send changed fields.
    // However, the prompt says "post should update them", implying a full object or partial.
    // For simplicity and safety given "not null" constraints, let's assume we validate existence on create.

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
            const { data, error } = await supabase
                .from('alert_rules')
                .update(payload)
                .eq('id', id)
                .select();

            if (error) throw error;

            if (!data || data.length === 0) {
                return res.status(404).json({ message: 'Alert rule not found' });
            }

            return res.json({
                message: 'Alert rule updated successfully',
                data: data[0]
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
        const { data, error } = await supabase
            .from('alert_rules')
            .insert([payload])
            .select();

        if (error) throw error;

        res.status(201).json({
            message: 'Alert rule created successfully',
            data: data[0]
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
        const { error } = await supabase
            .from('alert_rules')
            .delete()
            .eq('id', id);

        if (error) throw error;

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

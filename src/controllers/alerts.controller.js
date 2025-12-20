const supabase = require('../lib/supabase');

const getAlerts = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('alerts')
            .select('*')
            .order('timestamp', { ascending: false });

        if (error) throw error;

        res.json(data);
    } catch (error) {
        console.error('Error fetching alerts:', error.message);
        res.status(500).json({
            message: 'Failed to fetch alerts',
            error: error.message,
        });
    }
};

const createOrUpdateAlert = async (req, res) => {
    const { id, created_at, ...payload } = req.body || {};

    const requiredCreateFields = ['severity', 'message', 'source'];
    const validSeverities = ['info', 'warning', 'critical'];
    const validStatuses = ['active', 'ignored', 'resolved'];

    // Validate severity if present
    if (payload.severity && !validSeverities.includes(payload.severity)) {
        return res.status(400).json({ message: 'Invalid severity. Must be info, warning, or critical' });
    }

    // Validate status if present
    if (payload.status && !validStatuses.includes(payload.status)) {
        return res.status(400).json({ message: 'Invalid status. Must be active, ignored, or resolved' });
    }

    // Case 1: Creation (No ID)
    if (!id) {
        const missing = requiredCreateFields.filter(field => !payload[field]);
        if (missing.length > 0) {
            return res.status(400).json({ message: `Missing required fields for creation: ${missing.join(', ')}` });
        }

        try {
            const { data, error } = await supabase
                .from('alerts')
                .insert([payload])
                .select();

            if (error) throw error;

            res.status(201).json({
                message: 'Alert created successfully',
                data: data[0]
            });
        } catch (error) {
            console.error('Error creating alert:', error.message);
            res.status(500).json({
                message: 'Failed to create alert',
                error: error.message,
            });
        }
    }
    // Case 2: Update (With ID)
    else {
        if (Object.keys(payload).length === 0) {
            return res.status(400).json({ message: 'No updates provided' });
        }

        try {
            const { data, error } = await supabase
                .from('alerts')
                .update(payload)
                .eq('id', id)
                .select();

            if (error) throw error;

            if (!data || data.length === 0) {
                return res.status(404).json({ message: 'Alert not found' });
            }

            res.json({
                message: 'Alert updated successfully',
                data: data[0]
            });
        } catch (error) {
            console.error('Error updating alert:', error.message);
            res.status(500).json({
                message: 'Failed to update alert',
                error: error.message,
            });
        }
    }
};

module.exports = {
    getAlerts,
    createOrUpdateAlert
};

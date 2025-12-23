const supabase = require('../lib/supabase');

const getTides = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('tides')
            .select('*')
            .order('timestamp', { ascending: false });

        if (error) throw error;

        res.json(data);
    } catch (error) {
        console.error('Error fetching tides:', error.message);
        res.status(500).json({
            message: 'Failed to fetch tides',
            error: error.message,
        });
    }
};

const createTide = async (req, res) => {
    const payload = req.body || {};

    if (!payload.buoy_id || payload.height === undefined) {
        return res.status(400).json({ message: 'buoy_id and height are required' });
    }

    if (payload.type && !['high', 'low', 'normal'].includes(payload.type)) {
        return res.status(400).json({ message: 'Invalid type. Must be high, low, or normal' });
    }

    try {
        const { data, error } = await supabase
            .from('tides')
            .insert([payload])
            .select();

        if (error) throw error;

        res.status(201).json({
            message: 'Tide data created successfully',
            data: data[0]
        });
    } catch (error) {
        console.error('Error creating tide data:', error.message);
        res.status(500).json({
            message: 'Failed to create tide data',
            error: error.message,
        });
    }
};

module.exports = {
    getTides,
    createTide
};

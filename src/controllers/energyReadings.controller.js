const supabase = require('../lib/supabase');

const getEnergyReadings = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('energy_readings')
            .select('*')
            .order('recorded_at', { ascending: false });

        if (error) throw error;

        res.json(data);
    } catch (error) {
        console.error('Error fetching energy readings:', error.message);
        res.status(500).json({
            message: 'Failed to fetch energy readings',
            error: error.message,
        });
    }
};

const createEnergyReading = async (req, res) => {
    const payload = req.body || {};

    if (!payload.buoy_id) {
        return res.status(400).json({ message: 'buoy_id is required' });
    }

    try {
        const { data, error } = await supabase
            .from('energy_readings')
            .insert([payload])
            .select();

        if (error) throw error;

        res.status(201).json({
            message: 'Energy reading created successfully',
            data: data[0]
        });
    } catch (error) {
        console.error('Error creating energy reading:', error.message);
        res.status(500).json({
            message: 'Failed to create energy reading',
            error: error.message,
        });
    }
};

module.exports = {
    getEnergyReadings,
    createEnergyReading
};

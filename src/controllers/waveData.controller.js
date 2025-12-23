const supabase = require('../lib/supabase');

const getWaveData = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('wave_data')
            .select('*')
            .order('measured_at', { ascending: false });

        if (error) throw error;

        res.json(data);
    } catch (error) {
        console.error('Error fetching wave data:', error.message);
        res.status(500).json({
            message: 'Failed to fetch wave data',
            error: error.message,
        });
    }
};

const createWaveData = async (req, res) => {
    const payload = req.body || {};

    if (!payload.buoy_id) {
        return res.status(400).json({ message: 'buoy_id is required' });
    }

    try {
        const { data, error } = await supabase
            .from('wave_data')
            .insert([payload])
            .select();

        if (error) throw error;

        res.status(201).json({
            message: 'Wave data created successfully',
            data: data[0]
        });
    } catch (error) {
        console.error('Error creating wave data:', error.message);
        res.status(500).json({
            message: 'Failed to create wave data',
            error: error.message,
        });
    }
};

module.exports = {
    getWaveData,
    createWaveData
};

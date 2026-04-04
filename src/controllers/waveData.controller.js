const db = require('../lib/db');

const getWaveData = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM wave_data ORDER BY measured_at DESC');
        res.json(result.rows);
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
        const { text, values } = db.insertQuery('wave_data', payload);
        const result = await db.query(text, values);

        res.status(201).json({
            message: 'Wave data created successfully',
            data: result.rows[0]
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
